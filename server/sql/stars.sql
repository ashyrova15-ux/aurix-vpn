-- AURIX: оплата Telegram Stars и бесплатный пробный период. Пока pay_on = 0, никто ничего купить не может.
insert into public.settings values ('pay_on','0') on conflict (key) do nothing;

-- Подарок за друга: только за подписку от 30 дней (день за 10 ₽ не считается)
create or replace function public.app_mark_paid(p_payment bigint, p_external text) returns boolean language plpgsql set search_path = '' as $$
declare p public.payments; inviter bigint; bonus int;
begin
  update public.payments set status='paid',paid_at=now(),external_id=p_external
   where id=p_payment and status='pending' returning * into p;
  if not found then return false; end if;
  perform public.app_add_days(p.user_id,p.days);
  select value::int into bonus from public.settings where key='ref_days';
  if p.kind='plan' and p.days>=30 and coalesce(bonus,0)>0 then
    update public.referrals set rewarded_at=now(),reward_days=bonus
     where friend_id=p.user_id and rewarded_at is null returning inviter_id into inviter;
    if found then
      perform public.app_add_days(inviter,bonus);
      perform public.app_add_days(p.user_id,bonus);
    end if;
  end if;
  return true;
end $$;

-- Пробный период бесплатно, один раз на человека
create function public.app_trial(p_id bigint, p_days int) returns json language plpgsql set search_path = '' as $$
begin
  if not exists(select 1 from public.settings where key='pay_on' and value='1')
     or not exists(select 1 from public.users where id=p_id)
     or exists(select 1 from public.payments where user_id=p_id and status in ('paid','refunded')) then return null; end if;
  begin
    insert into public.payments(user_id,days,amount,currency,method,kind,status,paid_at) values (p_id,p_days,0,'RUB','free','trial','paid',now());
  exception when unique_violation then return null; end;
  perform public.app_add_days(p_id,p_days);
  return public.app_me(p_id);
end $$;

-- Счёт: одна незакрытая строка на человека и срок
create function public.app_pay_new(p_id bigint, p_days int, p_stars int) returns bigint language plpgsql set search_path = '' as $$
declare i bigint;
begin
  if not exists(select 1 from public.settings where key='pay_on' and value='1')
     or not exists(select 1 from public.users where id=p_id) then return null; end if;
  select id into i from public.payments where user_id=p_id and days=p_days and amount=p_stars and currency='XTR' and status='pending' order by id desc limit 1;
  if i is null then
    insert into public.payments(user_id,days,amount,currency,method) values (p_id,p_days,p_stars,'XTR','stars') returning id into i;
  end if;
  return i;
end $$;

-- Последняя проверка перед списанием
create function public.app_pay_check(p_payment bigint, p_stars int) returns boolean language sql stable set search_path = '' as $$
  select exists(select 1 from public.settings where key='pay_on' and value='1')
     and exists(select 1 from public.payments where id=p_payment and status='pending' and currency='XTR' and amount=p_stars) $$;

-- Звёзды пришли. Telegram может повторить сообщение: дни добавятся один раз.
create function public.app_stars_paid(p_payment bigint, p_charge text, p_stars int) returns json language plpgsql set search_path = '' as $$
declare p public.payments; i bigint; b timestamptz;
begin
  select * into p from public.payments where id=p_payment and currency='XTR' for update;
  if not found then return null; end if;
  if exists(select 1 from public.payments where method='stars' and external_id=p_charge) then return json_build_object('dup',true); end if;
  i := p.id;
  if p.status<>'pending' then   -- один счёт оплатили дважды: деньги пришли, значит, и дни добавляем
    insert into public.payments(user_id,days,amount,currency,method) values (p.user_id,p.days,p_stars,'XTR','stars') returning id into i;
  end if;
  perform public.app_mark_paid(i,p_charge);
  select until into b from public.subscriptions where user_id=p.user_id;
  return json_build_object('dup',false,'user',p.user_id,'days',p.days,'until',(extract(epoch from b)*1000)::bigint);
end $$;

-- Возврат: последняя оплата звёздами этого человека
create function public.app_refund_find(p_id bigint) returns json language sql stable set search_path = '' as $$
  select json_build_object('id',id,'charge',external_id,'stars',amount::int,'days',days) from public.payments
   where user_id=p_id and method='stars' and status='paid' order by paid_at desc,id desc limit 1 $$;
create function public.app_refund_get(p_payment bigint) returns json language sql stable set search_path = '' as $$
  select json_build_object('user',user_id,'charge',external_id,'stars',amount::int) from public.payments
   where id=p_payment and method='stars' and status='paid' $$;
create function public.app_refund_done(p_payment bigint) returns boolean language plpgsql set search_path = '' as $$
declare p public.payments;
begin
  update public.payments set status='refunded' where id=p_payment and method='stars' and status='paid' returning * into p;
  if not found then return false; end if;
  update public.subscriptions set until=greatest(until-make_interval(days=>p.days),least(until,now())),updated_at=now() where user_id=p.user_id;
  return true;
end $$;

create or replace function public.app_stats() returns json language sql stable set search_path = '' as $$
  select json_build_object('users',(select count(*) from public.users),
   'today',(select count(*) from public.users where created_at>now()-interval '1 day'),
   'active',(select count(*) from public.subscriptions where until>now()),
   'joined',(select count(*) from public.referrals),
   'paid',(select count(*) from public.payments where status='paid' and kind='plan'),
   'trials',(select count(*) from public.payments where status='paid' and kind='trial'),
   'stars',(select coalesce(sum(amount),0)::int from public.payments where status='paid' and currency='XTR')) $$;

create or replace function public.app_owner_view(p_q text default '') returns json language sql stable set search_path = '' as $$
  with t as (select (now() at time zone 'Europe/Samara')::date d),
  l as (
    select u.id,u.first_name,u.username,u.lang,u.created_at,u.seen_at,s.until,
      (select coalesce(sum(g.opens),0) from public.usage_daily g where g.user_id=u.id) opens,
      (select count(*) from public.usage_daily g where g.user_id=u.id) days,
      (select coalesce(sum(g.vpn_seconds),0) from public.usage_daily g where g.user_id=u.id) vpn,
      (select coalesce(sum(g.traffic_bytes),0) from public.usage_daily g where g.user_id=u.id) traffic,
      (select count(*) from public.referrals r where r.inviter_id=u.id) joined,
      (select coalesce(i.first_name,'') from public.referrals r join public.users i on i.id=r.inviter_id where r.friend_id=u.id) inviter,
      (select count(*) from public.payments p where p.user_id=u.id and p.status='paid' and p.kind='plan') pays,
      (select coalesce(sum(p.amount),0) from public.payments p where p.user_id=u.id and p.status='paid' and p.currency='RUB') rub,
      (select coalesce(sum(p.amount),0)::int from public.payments p where p.user_id=u.id and p.status='paid' and p.currency='XTR') stars
    from public.users u left join public.subscriptions s on s.user_id=u.id
    where coalesce(p_q,'')='' or strpos(lower(u.first_name),lower(p_q))>0 or strpos(lower(coalesce(u.username,'')),lower(ltrim(p_q,'@')))>0 or u.id::text=p_q
    order by u.seen_at desc limit 200)
  select json_build_object(
    'users',(select count(*) from public.users),
    'today',(select count(*) from public.usage_daily,t where day=t.d),
    'active',(select count(*) from public.subscriptions where until>now()),
    'rub',(select coalesce(sum(amount),0) from public.payments where status='paid' and currency='RUB'),
    'stars',(select coalesce(sum(amount),0)::int from public.payments where status='paid' and currency='XTR'),
    'chart',(select json_agg(json_build_object('d',x::date,'n',(select count(*) from public.usage_daily g where g.day=x::date)) order by x) from t, generate_series(t.d-13,t.d,interval '1 day') x),
    'list',(select coalesce(json_agg(json_build_object('id',id,'name',first_name,'username',username,'lang',lang,
       'created',(extract(epoch from created_at)*1000)::bigint,'seen',(extract(epoch from seen_at)*1000)::bigint,
       'until',coalesce((extract(epoch from until)*1000)::bigint,0),'opens',opens,'days',days,'vpn',vpn,'traffic',traffic,
       'joined',joined,'inviter',inviter,'pays',pays,'rub',rub,'stars',stars) order by seen_at desc),'[]'::json) from l)) $$;

revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on all functions in schema public to service_role;

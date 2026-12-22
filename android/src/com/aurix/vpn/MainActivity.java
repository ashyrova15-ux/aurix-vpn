package com.aurix.vpn;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import android.widget.Toast;

/** Окно AURIX. Открывает только свой сайт, остальные ссылки отдаёт телефону. */
public class MainActivity extends Activity {
    static final String HOST = "aurixvpn.aurixvpnsupport.workers.dev";
    static final String HOME = "https://" + HOST + "/";
    WebView web;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(0xFF020617);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setTextZoom(100);
        s.setUserAgentString(s.getUserAgentString() + " AurixApp/1.0");
        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @SuppressWarnings("deprecation")
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return route(url); }
            @SuppressWarnings("deprecation")
            @Override public void onReceivedError(WebView v, int code, String text, String url) { if (url != null && url.startsWith(HOME)) offline(); }
        });
        setContentView(web);
        if (state == null || web.restoreState(state) == null) web.loadUrl(HOME);
    }

    boolean route(String url) {
        Uri u = Uri.parse(url);
        String scheme = u.getScheme() == null ? "" : u.getScheme().toLowerCase();
        if (scheme.equals("https") && HOST.equals(u.getHost())) return false;
        if (scheme.equals("https") || scheme.equals("incy") || scheme.equals("tg") || scheme.equals("mailto")) {
            try {
                Intent i = new Intent(Intent.ACTION_VIEW, u);
                i.addCategory(Intent.CATEGORY_BROWSABLE);
                startActivity(i);
            } catch (Exception e) {
                Toast.makeText(this, scheme.equals("incy") ? "Сначала установите INCY: Профиль, Подключить устройство" : "Не нашлось приложения для этой ссылки", Toast.LENGTH_LONG).show();
            }
        }
        return true;
    }

    void offline() {
        web.loadDataWithBaseURL(null, "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'><body style='margin:0;height:100vh;display:grid;place-items:center;background:#020617;color:#F3F6FC;font:500 18px sans-serif;text-align:center'><div><p>Нет интернета</p><a href='" + HOME + "' style='display:inline-block;padding:16px 30px;border-radius:30px;background:#087CFF;color:#fff;font-weight:700;text-decoration:none'>Повторить</a></div>", "text/html", "utf-8", null);
    }

    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}

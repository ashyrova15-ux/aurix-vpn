set -e
cd /home/claude/aurix/android; rm -rf out; mkdir -p out/c
aapt package -f -m -J out -M AndroidManifest.xml -S res -I /usr/share/java/com.android.android-23.jar -F out/a.apk
unset JAVA_TOOL_OPTIONS
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath /usr/share/java/com.android.android-23.jar -d out/c $(find src -name '*.java') 2>&1 | grep -v warning || true
dalvik-exchange --dex --min-sdk-version=23 --output=out/classes.dex out/c
(cd out && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 out/a.apk out/b.apk
apksigner sign --ks key/aurix.jks --ks-pass file:key/pass.txt --ks-key-alias aurix --out AURIX.apk out/b.apk
apksigner verify --verbose --print-certs AURIX.apk | head -8
aapt dump badging AURIX.apk | head -5; ls -la AURIX.apk

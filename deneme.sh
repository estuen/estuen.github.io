set -x
O=/tmp/d; mkdir -p $O
adb shell 'echo "chrome --disable-fre --no-default-browser-check --no-first-run --disable-notification-permission-prompt" > /data/local/tmp/chrome-command-line'
adb shell am set-debug-app --persistent com.android.chrome
adb install kulube.apk > $O/kur.txt 2>&1
sleep 10; adb shell pm verify-app-links --re-verify io.github.estuen.kulube; sleep 12
adb shell pm get-app-links io.github.estuen.kulube > $O/baglanti.txt
r(){ adb exec-out screencap -p > $O/$1.png; adb shell dumpsys activity activities | grep -m1 topResumed >> $O/ust.txt; }
ac(){ adb shell monkey -p io.github.estuen.kulube -c android.intent.category.LAUNCHER 1; }
ac; sleep 35; r 1-ilk
adb shell input tap 540 2236; sleep 6; r 2-kariyer
adb shell input keyevent HOME; sleep 4; ac; sleep 8; r 3-geri-gelis
adb shell settings put system accelerometer_rotation 0; adb shell settings put system user_rotation 1; sleep 7; r 4-yan; adb shell settings put system user_rotation 0; sleep 4
adb shell svc wifi disable; adb shell svc data disable; sleep 4
adb shell input keyevent HOME; sleep 3; adb shell am force-stop com.android.chrome; adb shell am force-stop io.github.estuen.kulube; sleep 5; ac; sleep 20; r 5-internetsiz
adb shell am start -a android.intent.action.VIEW -d https://estuen.github.io/ ; sleep 10; r 6-linkten
true

# Kulübe Android uygulaması
Oyunu https://estuen.github.io adresinden tam ekran açan küçük kabuk (Trusted Web Activity). Oyun güncellenince uygulama da güncellenir.
- `android` dalına gönderilince GitHub imzasız APK'yı derler ve `android-cikti` dalına koyar.
- `python imzala.py` onu bilgisayardaki `anahtar/` ile imzalar. Anahtar depoya girmez; kaybolursa eski kurulumların üstüne güncelleme kurulamaz.
- İmzalı dosya oyunun deposunda `android/kulube.apk` olarak durur, `araclar/yayin.sh` siteye koyar.

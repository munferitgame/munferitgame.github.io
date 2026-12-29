# Munferit Game — GitHub Pages Merkezi Gizlilik & `app-ads.txt`

Bu repo, **Munferit Game** (`https://munferitgame.github.io/`) için bilgisayarınızda klasör oluşturmadan doğrudan **GitHub üzerinden** yönetilen statik web sitesi yapısıdır.

- **Tek ortak `app-ads.txt`:** Aynı AdMob hesabına bağlı tüm uygulamalar için kök dizinde tek dosya yeterlidir (`build.mjs` mevcut `app-ads.txt` dosyasının üzerine yazmaz).
- **Uygulama bazlı statik gizlilik sayfaları:** `apps.json` içindeki her uygulama için ayrı bir `privacy/<slug>.html` sayfası otomatik üretilir.
- **Geriye dönük uyumluluk:** Eski `https://munferitgame.github.io/#privacy` bağlantısı da `index.html` üzerindeki genel gizlilik politikası bölümüne gitmeye devam eder.

## Repo Yapısı

```text
munferitgame.github.io/
├── .github/workflows/
│   └── deploy-pages.yml     # apps.json güncellendiğinde siteyi otomatik derleyip yayınlar
├── app-ads.txt              # Tüm uygulamalar için tek ortak reklam doğrulama dosyası
├── apps.json                # Stüdyo ve tüm uygulamaların tek veri kaynağı
├── package.json             # Build script tanımı (sıfır bağımlılık)
├── scripts/
│   └── build.mjs            # Statik HTML sayfalarını üreten Node.js scripti (--out destekli)
├── index.html               # Geliştirici ana sayfası + genel gizlilik politikası (#privacy)
└── privacy/
    ├── index.html           # Tüm uygulamaların listelendiği genel gizlilik dizini
    ├── vialix.html          # Vialix özel sayfası & gizlilik politikası
    └── lexva.html           # Lexva özel sayfası & gizlilik politikası
```

## Google Play Console'da Kullanılacak URL'ler

| Alan | URL |
| :--- | :--- |
| **Geliştirici Web Sitesi** | `https://munferitgame.github.io/` |
| **`app-ads.txt` (Otomatik)** | `https://munferitgame.github.io/app-ads.txt` |
| **Vialix Gizlilik Politikası** | `https://munferitgame.github.io/privacy/vialix.html` *(eski `https://munferitgame.github.io/#privacy` de çalışmaya devam eder)* |
| **Lexva Gizlilik Politikası** | `https://munferitgame.github.io/privacy/lexva.html` |
| **Genel Gizlilik Politikası** | `https://munferitgame.github.io/privacy/` |

> **Not:** İngilizce doğrudan link için sayfa sonuna `?lang=en` ekleyebilirsiniz (ör. `https://munferitgame.github.io/privacy/lexva.html?lang=en`).

## Bilgisayarda Klasör Olmadan Yeni Uygulama Ekleme (Sadece GitHub)

1. GitHub'da `munferitgame/munferitgame.github.io` reposunda **`apps.json`** dosyasını açıp kalem ikonuna (**Edit this file**) tıklayın.
2. `apps` dizisine yeni uygulamanızı ekleyin (`slug`, `name`, `packageId`, `tagline`, `shortDescription`, `features`, `privacy` alanlarıyla).
   - `art` alanına `"default"` yazabilir veya boş bırakabilirsiniz; otomatik oyun ikonu kullanılır.
   - Uygulamada gerçekten bir UMP gizlilik ayarları butonu varsa `privacy.hasUmpButton` değerini `true`, yoksa `false` yapın.
3. **Commit changes** butonuna basın.
4. **GitHub Actions** otomatik olarak `index.html`, `privacy/index.html` ve `privacy/<slug>.html` sayfalarını kök `app-ads.txt` ile birlikte derleyip yayınlar.

### GitHub Pages Ayarı (Otomatik Yayın İçin)

Otomatik derleme ve yayınlamanın aktif olması için:
- Repo → **Settings** → **Pages** → **Build and deployment** → **Source**: **`GitHub Actions`** seçin.

*(Hazır derlenmiş `index.html` ve `privacy/*.html` dosyaları da repoda bulunduğu için eski branch tabanlı yayın ayarında da site hemen çalışır.)*

## `app-ads.txt` Notu

- `app-ads.txt` dosyası mutlaka reponun **kök dizininde** kalmalıdır (`https://munferitgame.github.io/app-ads.txt`).
- Yeni bir reklam ağı eklerseniz `app-ads.txt` dosyasını GitHub üzerinden düzenleyip yeni satırı ekleyebilirsiniz; workflow otomatik olarak güncel dosyayı yayınlar.

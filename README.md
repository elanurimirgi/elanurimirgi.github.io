# Elanur İmirgi - Kişisel Web Sitesi

HTML, CSS ve JavaScript ile yazılmış, derleme gerektirmeyen statik bir web sitesidir.

## Klasör yapısı

```
elanurimirgi.github.io/
├── index.html        Ana sayfa (tanıtım, deneyim, projeler, yetkinlikler, eğitim)
├── iletisim.html     İletişim sayfası ve mesaj formu
├── css/style.css     Tüm stiller (renkler en üstteki :root bölümünde)
├── js/main.js        Form davranışı ve yıl bilgisi
├── assets/           favicon.svg ve fotoğraf (foto.jpg)
└── README.md
```

## Bilgisayarda görüntüleme

`index.html` dosyasına çift tıklamanız yeterli. İletişim formu sadece yayındaki sitede çalışır.

## GitHub Pages ile ücretsiz yayına alma

1. github.com’da oturum açın (kullanıcı adınız: `elanurimirgi`).
2. Sağ üstte **+ → New repository** seçin.
3. Repository adı olarak tam olarak `elanurimirgi.github.io` yazın. **Public** seçin ve **Create repository** deyin.
4. Açılan sayfada **uploading an existing file** bağlantısına tıklayın. Bu klasörün **içindekileri** (index.html, iletisim.html, css, js, assets, README.md) sürükleyip bırakın. Klasörün kendisini değil, içeriğini yükleyin.
5. **Commit changes** düğmesine basın.
6. **Settings → Pages** bölümüne gidin. **Source** için **Deploy from a branch**, branch için **main**, klasör için **/ (root)** seçip **Save** deyin.
7. 1–3 dakika sonra siteniz `https://elanurimirgi.github.io` adresinde yayında olur.

### Git komutlarıyla (isteğe bağlı)

```bash
cd elanurimirgi.github.io
git init
git add .
git commit -m "İlk sürüm"
git branch -M main
git remote add origin https://github.com/elanurimirgi/elanurimirgi.github.io.git
git push -u origin main
```

## İletişim formunu etkinleştirme (bir kez)

Form, ücretsiz FormSubmit.co servisi ile mesajları `elanurimirgi@gmail.com` adresine e-posta olarak iletir.

1. Site yayına girdikten sonra iletişim sayfasından kendiniz bir deneme mesajı gönderin.
2. Gmail’inize FormSubmit’ten bir onay e-postası gelir (spam klasörüne de bakın). İçindeki bağlantıya tıklayın.
3. Bundan sonra tüm mesajlar gelen kutunuza düşer. Dosya ekleri e-postaya ek olarak gelir (en fazla 10 MB, tek dosya).

## Fotoğraf eklemek

Kare bir fotoğrafı `assets/foto.jpg` adıyla kaydedin. Ana sayfada otomatik görünür.

## Metinleri güncellemek

Deneyim, proje ve yetkinlikler `index.html` içinde düz metin olarak durur. GitHub’da dosyayı açıp kalem simgesine basarak düzenleyebilir, **Commit changes** ile kaydedebilirsiniz. Site birkaç dakika içinde güncellenir.

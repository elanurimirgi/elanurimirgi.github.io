// Elanur İmirgi kişisel web sitesi - betik dosyası
document.getElementById('yil').textContent = new Date().getFullYear();

// İletişim formu: mesaj FormSubmit üzerinden e-posta olarak iletilir.
var form = document.getElementById('iletisim-formu');
if (form) {
  var durum = document.getElementById('durum');
  var dosya = document.getElementById('dosya');
  var btn = document.getElementById('gonder-btn');
  var cerceve = document.getElementById('gonder-cerceve');
  var gonderildi = false;

  form.addEventListener('submit', function (e) {
    var toplam = 0;
    for (var i = 0; i < dosya.files.length; i++) toplam += dosya.files[i].size;
    if (toplam > 10 * 1024 * 1024) {
      e.preventDefault();
      durum.className = 'durum hata';
      durum.textContent = 'Dosya boyutu en fazla 10 MB olabilir. Daha büyük dosyalar için lütfen e-posta ile yazın.';
      return;
    }
    gonderildi = true;
    btn.disabled = true;
    durum.className = 'durum';
    durum.textContent = 'Gönderiliyor…';
  });

  // Form gizli çerçeveye gönderilir; yanıt gelince sayfadan ayrılmadan teşekkür mesajı gösterilir.
  cerceve.addEventListener('load', function () {
    if (!gonderildi) return;
    gonderildi = false;
    btn.disabled = false;
    durum.className = 'durum ok';
    durum.textContent = 'Mesajınız iletilmiştir. Teşekkürler!';
    form.reset();
  });
}

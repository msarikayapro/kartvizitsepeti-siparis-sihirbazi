# Kartvizit Sepeti Sipariş Sihirbazı

[Ekonomik Kartvizitler](https://www.kartvizitsepeti.com.tr/ekonomik-kartvizitler) sayfasının sipariş sihirbazı. Bağımlılığı yoktur.

## Kullanım

Sayfa gövdesine işaret öğesi konur; betik onun yerine sayfayı basar:

```html
<p class="stil-ks-sihirbaz-yer">Betik yüklenmezse görünecek kısa metin</p>
<script src="https://cdn.jsdelivr.net/gh/msarikayapro/kartvizitsepeti-siparis-sihirbazi@1.1.0/dist/kss.min.js"></script>
```

İsteğe bağlı içerik (yine sayfa gövdesinde):

- Müşteri videoları (en az 3 olunca bölüm görünür):
  `<ul class="stil-ks-sihirbaz-video"><li><a href="https://youtu.be/KIMLIK">İşletme · Şehir</a></li></ul>`
- 350/700/800 gr kenar fotoğrafı: `<p class="stil-ks-sihirbaz-kenar"><img src="..."></p>`

- Galeri fotoğrafları: `<p class="stil-ks-sihirbaz-foto"><img src="..."><img src="..."></p>`

Yorumlar sitedeki Google yorumları modülünden okunur.

## Derleme

`node build.js` (terser ve csso gerekir) → `dist/kss.min.js`

MIT lisanslıdır.

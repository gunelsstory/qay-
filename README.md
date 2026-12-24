# QAYƏ — Mən kiməm? | Lumina Group

GitHub Pages üçün hazırlanmış statik landing page. Əlavə kitabxana, server, npm və ya ödənişli proqram tələb olunmur. HTML, CSS və JavaScript istifadə olunur.

## 1. Şəkilləri əlavə et

- `assets/logo.png` — şəffaf fonlu Lumina Group loqosu.
- `assets/poster.jpg` — tədbirin şaquli afişası.

Şəkillər əlavə olunana qədər səhifədə müvəqqəti tipoqrafik görünüş var. Başqa format və ya ad istifadə edirsənsə, `script.js` daxilindəki `logo` və `poster` yollarını dəyiş. Şəkil adlarında böyük/kiçik hərflərə diqqət et. Afişa kəsilmədən göstərilir.

## 2. Tədbir məlumatlarını yenilə

`script.js` faylının əvvəlindəki `EVENT` obyektində tarix, saat, qiymət, il və Google Forms linki var.

```js
const EVENT = {
  date: "Tarix açıqlanacaq",
  time: "11:00",
  price: 13,
  year: 2027,
  formUrl: "", // iştirakçılar üçün açıq https://forms.gle/... və ya Google Forms linki
  logo: "./assets/logo.png",
  poster: "./assets/poster.jpg"
};
```

Google Forms linkini əlavə etdikdə BİLET AL düyməsi qeydiyyat formasını yeni vərəqdə açacaq. Link olmadıqda səhifədə qeydiyyatın hələ açılmadığı göstərilir. Forma açıq olmalıdır və məhdudlaşdırılmış təşkilat hesabı tələb etməməlidir (əgər xüsusi auditoriya istəmirsənsə).

Google Forms özü ödəniş sistemi deyil; bilet ödənişi varsa, bunun ayrıca qaydasını müəyyənləşdir.

Seminar haqqında mətni və qaydaları `index.html` faylında, dizaynı və rəngləri isə `style.css` faylında redaktə edə bilərsən.

## 3. GitHub Pages-də dərc et

1. ZIP arxivini aç. `qaye-landing` qovluğunun içərisindəki faylları (index.html, style.css, script.js və assets qovluğu) öz repository-nin kök qovluğuna yüklə. ZIP-i bütöv halda deyil, içindəki faylları yüklə.
2. Repository-nin Settings → Pages hissəsində Source üçün Deploy from a branch, branch üçün main, qovluq üçün /(root) seç və yadda saxla.
3. GitHub Pages ünvanı hazır olanda açıb mobil və masaüstü yoxla.
4. Subdomain üçün həmin Pages bölməsində Custom domain olaraq öz tam subdomainini yaz. Domain provayderinin DNS panelində subdomainə CNAME əlavə et; dəyər GitHub istifadəçi adın və ya təşkilatının adından yaranan `username.github.io` ünvanı olmalıdır (repo yolunu yazma). Domainin real məlumatlarını öz hesabına uyğun istifadə et.
5. DNS yoxlaması bitdikdən sonra HTTPS-i aktivləşdir. Domain və hesab təhlükəsizliyi üçün GitHub domain verification təlimatlarına uyğun domeni təsdiq et.

GitHub-un canlı interfeysi burada yoxlanmayıb; seçimlərin adları zamanla dəyişə bilər. Bu paket dərc edilməyib və DNS dəyişiklikləri edilməyib.

## Yerli yoxlama

`index.html` faylını brauzerdə açmaq kifayətdir. Daha sonra real loqo, afişa, tarix və qeydiyyat linki ilə yenidən sınaqdan keçir.

Qeyd: əvvəlki eskizdən 13 AZN qiymət, 11:00 saatı, onlayn Google Meet formatı və 2027 ili saxlanılıb. Dəqiq tarix və Google Forms linki açıqlanmayıb.

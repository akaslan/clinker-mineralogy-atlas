# Klinker & Çimento Mineraloji Atlası (`clinker-mineralogy-atlas`)

**Canlı demo: https://akaslan.github.io/clinker-mineralogy-atlas/**

**3D WebGL Parçacık Morfolojisi · 2D Ono Yansıtmalı Mikroskopi · Proses & Kalite Simülatörü · Vaka Akademisi**

*An interactive 3D Clinker & Cement Mineralogy, Ono Optical Microscopy, Hydration Evolution & Microstructure-Quality Simulator built with Three.js and custom dual-pass GLSL shaders.*

---

## Özellikler / Key Features

1. **5 Endüstriyel Mikro Yapı Numunesi (108.000 Parçacık GPU Morphing)**
   - **01 · İdeal Portland Klinkeri (CEM I 42.5 R):** 24 µm keskin psödo-hekzagonal Alit (`C₃S`), ikiz lamelli β-Belit (`C₂S`), ince dağılımlı `C₃A / C₄AF` ara fazı, `<%0.9` dağınık `f-CaO`.
   - **02 · Aşırı Pişmiş & Yavaş Soğumuş Klinker:** 58 µm dev Alit, kenarları bozunmuş/saçaklı Belit, iri prizmatik `C₃A` çıtaları, düşük porozite (`+9 kWh/t` öğütme cezası).
   - **03 · Homojen Olmayan Farin / Düşük Pişmiş Klinker:** İri kuvars kaynaklı Belit kümeleri (*nests*), iri kalsit kaynaklı serbest kireç adacıkları (`Le Chatelier > 10 mm` uyarısı), Periklaz (`MgO`) oktahedralleri.
   - **04 · Hidratasyon Evrimi:** Küçülen klinker çekirdekleri, lifli **C-S-H** jeli ağı, ışınsal **Etrenjit (AFt)** iğneleri, altıgen **Portlandit `Ca(OH)₂`** plakaları ve kapiler iyon akışı.
   - **05 · Düşük Karbonlu Puzolanik / LC³ Matris:** Kalsine kil, cüruf ve uçucu küllü `%40` SCM ikamesi, Portlandit tüketimi, ikincil `C-(A)-S-H` & karboalüminat ağları (model çıktısı yaklaşık `-%35 CO₂`; literatürde LC³-50 için çimento düzeyinde ~%30, en iyi durumda ~%40 bildirilir, `%40` ikame için birincil bir değer doğrulanmadı).

2. **2D Ono Reflekte Işık Mikroskopu Kesit Modu (`M`)**
   - Tek tuşla 3D hacimsel görünümden **HF Buharı / Nital dağlanmış kesit düzlemi**ne geçiş, canlı **Z-kesit derinliği kaydırıcısı**, `50 µm` ölçek çubuğu ve optik renk anahtarı.

3. **Faz Açılımı (`E`) & Tek-Faz İzolasyonu**
   - Klinker veya hidratasyon matrisini faz katmanlarına ayırma ve tek tıkla `C₃S`, `C₂S`, `C₃A`, `C₄AF`, `f-CaO` veya gözenek ağını izole etme.

4. **Mikroyapı Simülatörü (Klinker Kimyası → Mikroyapı & Kalite Tahmini)**
   - **Modüller (`LSF, SM, AM`) ⇄ XRF Oksitleri (`CaO, SiO₂, Al₂O₃, Fe₂O₃`)** çift yönlü senkronizasyon (`Free CaO` çift sayımı olmadan gerçekçi Bogue hesaplaması).
   - Fırın (ısıtma hızı, sinter sıcaklığı, soğutma hızı, indirgeyici `CO`, farin elek kalıntısı) ve hidratasyon/mineral katkı (SCM) parametreleriyle anlık `Alit µm`, `1450 °C Sıvı Faz %`, `2/28 günlük dayanım (MPa)`, `Öğütme kWh/t`, `Le Chatelier mm`, `Priz Riski` ve `kg CO₂/t` tahmini; tek tuşla kendi özel klinkerinizi **3D olarak üretip morph etme**.

5. **Vaka Akademisi (TR / EN)**
   - Laboratuvar/proses verisi içeren 13 interaktif vaka (pişirme, soğutma, priz, sülfat dayanımı, hidratasyon ısısı, LC³, Bogue–XRD yorumu, çelik cürufu genleşmesi, bakır cürufu/fayalit akısı, kalsine kil seçimi). Vakalar tek bir "kesin kök neden" yerine bulguyla **en tutarlı açıklamayı** seçtirir; her vakada diğer olası katkılar ve hipotezi ayırmak için istenecek ölçümler belirtilir. Seçilen vakanın numunesi simülatör verisinden 3D olarak üretilir.

6. **Hammadde & Mineral Katkı Kütüphanesi (16 malzeme)**
   - Alçıtaşı, kalker, tras, YFC, uçucu kül, silis dumanı, demir cevheri, çelik cürufu, kil, marn, boksit, silis kumu ve diğerleri için 3D parçacık numunesi, kristal morfolojisi, SEM-BSE notları, proses riski ve ilgili literatür bağlantıları.

7. **Görüntü İndirme (PNG)**
   - Sağ araç çubuğundaki indirme düğmesiyle mevcut 3D veya Ono kesit görünümü yüksek çözünürlükte (1920 px, 3840 px veya A4 300 dpi) indirilir. **Ekran** (koyu zemin) veya **Baskı** (açık zemin, mürekkep dostu) renkleri seçilebilir. İsteğe bağlı alt yazı bandı numune adını, faz renk anahtarını, Bogue değerlerini ve "model görüntü" notunu taşır. Her şey tarayıcıda üretilir; veri sunucuya gönderilmez. PNG sRGB'dir, CMYK dönüşümü harici araç gerektirir.

8. **Ses ve Görünüm**
   - İsteğe bağlı, varsayılan olarak kapalı ses: parçacıkların saçılıp toplanması sesle eşlik edilir (Web Audio ile üretilir, harici ses dosyası yoktur). Parlaklık ayarı ve simülatör panelini gizleyip 3D'yi inceleme modu.

---

## Bilimsel Metodoloji & Referanslar / Scientific Basis

Standartlar (güncel baskılar):
- **ASTM C150/C150M:** Annex A1 potansiyel faz (Bogue) hesabı ve Tablo 1–2 kimyasal sınırlar (Tip I–V).
- **TS EN 197-1:** Madde 5.2.1 klinker şartları ve SR sınıfları. **TS EN 196-2:** çimentonun kimyasal analizi.
- **ASTM C1356 / C1365:** mikroskobik nokta sayımı ve XRD ile faz tayini.

Literatür:
- **Stutzman, Heckert, Tebbe, Leigh (2014):** Uncertainty in Bogue-calculated phase composition of hydraulic cements, *Cement and Concrete Research* 61–62, 40–48.
- **Scrivener, Martirena, Bishnoi, Maity (2018):** Calcined clay limestone cements (LC³), *Cement and Concrete Research* 114, 49–56.
- **Hewlett & Liska (Ed.) (2019):** *Lea's Chemistry of Cement and Concrete* (5th Ed.), Elsevier. **H.F.W. Taylor (1997):** *Cement Chemistry* (2nd Ed.), Thomas Telford.
- **GCCA:** Cement CO₂ and Energy Protocol.
- Ono mikroskopisi yönteminin özgün kaynakları: **Y. Ono (1981)**, ICMA; **D.H. Campbell (1999)**, PCA.

> Kaynak doğrulama durumu: formüller iki bağımsız yapay zekâ taramasıyla çapraz kontrol edildi; resmî standart metinleriyle son doğrulama yapılmalıdır.

> *Sonuçların yorumu:* Simülatör çıktıları yarı-ampirik tahmindir ve yaklaşık bant olarak gösterilir. Gerçek proses sorunlarında birden fazla neden birlikte etkili olabilir; sonuçlar kesin hüküm değil, hipotez üretmek için kullanılmalıdır.

> *Not / Disclaimer:* Bu uygulama proses, kalite ve eğitim amaçlı yarı-ampirik bir görselleştirme aracıdır; laboratuvar XRD ve fiziksel EN 196 deneylerinin yerine geçmez, kök-neden yorumlamasına destek olur.

---

## Yerelde Çalıştırma / Running Locally

Kurulum veya derleme adımı gerektirmez (saf ES Modules + Three.js ImportMap):

```bash
python3 -m http.server 8123
# Tarayıcıda aç: http://localhost:8123
```

Birim ve bütünlük testleri için (Node.js 18+):

```bash
node tests/verify-all.mjs
```

---

## Lisans ve Teşekkür / License & Attribution

Bu proje **MIT Lisansı** (`LICENSE`) altındadır.
* Orijinal 3D WebGL parçacık ve morphing motoru: [iamtechartist/human-cell-visualizer](https://github.com/iamtechartist/human-cell-visualizer) (Copyright © 2026 Techartist).
* Çimento mineralojisi, Ono mikroskopisi ve mikroyapı simülatörü uyarlaması: **akaslan/clinker-mineralogy-atlas**.

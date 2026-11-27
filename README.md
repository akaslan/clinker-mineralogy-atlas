# Klinker & Çimento Mineraloji Atlası (`clinker-mineralogy-atlas`)

**3D WebGL Parçacık Morfolojisi · 2D Parlatılmış Kesit & Ono Mikroskopisi · Proses & Kalite Simülatörü · Fabrika Arıza Teşhis Akademisi**

*An interactive 3D Clinker & Cement Mineralogy, Campbell/Ono Optical Microscopy, Hydration Evolution & Process-Quality Cockpit built with Three.js and custom dual-pass GLSL shaders.*

🔗 **Canlı Uygulama / Live Demo:** [https://akaslan.github.io/clinker-mineralogy-atlas/](https://akaslan.github.io/clinker-mineralogy-atlas/)

---

## Özellikler / Key Features

1. **5 Endüstriyel Mikro Yapı Numunesi (108.000 Parçacık GPU Morphing)**
   - **01 · İdeal Portland Klinkeri (CEM I 42.5 R):** 24 µm keskin psödo-hekzagonal Alit (`C₃S`), ikiz lamelli β-Belit (`C₂S`), ince dağılımlı `C₃A` ve Alüminoferrit (`C₄AF`) ara fazı, `<%0.9` dağınık Serbest Kireç (`S.CaO`).
   - **02 · Aşırı Pişmiş & Yavaş Soğumuş Klinker:** 58 µm dev Alit, kenarları bozunmuş/saçaklı Belit, iri prizmatik `C₃A` çıtaları, düşük porozite (`%11`, yüksek Bond İş İndeksi `BWi`).
   - **03 · Homojensiz Farin / Düşük Pişmiş Klinker:** İri kuvars kaynaklı Belit kümeleri (*nests*), iri kalsit kaynaklı Serbest Kireç adacıkları (`Le Chatelier > 10 mm` uyarısı), Periklaz (`MgO`) oktahedralleri.
   - **04 · Hidratasyon Evrimi:** Küçülen klinker çekirdekleri, lifli **C-S-H** jeli ağı, ışınsal **Etrenjit (AFt)** iğneleri, altıgen **Portlandit `Ca(OH)₂`** plakaları ve kapiler iyon akışı.
   - **05 · Düşük Karbonlu Puzolanik / LC³ Matris (`TS EN 197-5:2021`):** `CEM II/C-M (Q-LL)` kapsamında kalsine kil, cüruf ve uçucu küllü `%40` SCM ikamesi, Portlandit tüketimi, ikincil `C-(A)-S-H` & karboalüminat ağları (`-%35 CO₂`).

2. **2D Parlatılmış Kesit Mikroskop Modu (`M` — Campbell / Hofmänner Reflekte Işık)**
   - Tek tuşla 3D hacimsel görünümden **HF Buharı / %1 Nital dağlanmış parlatılmış kesit düzlemi**ne geçiş, canlı **Z-kesit derinliği kaydırıcısı**, `50 µm` ölçek çubuğu ve optik renk anahtarı. *(Ono'nun geçirimli ışık Alit/Belit çift kırılım Δn ve renk ölçüm prensipleriyle birlikte sunulur.)*

3. **Faz Ayrıştırma (`E` — Explode) & Tek-Faz İzolasyonu**
   - Klinker veya hidratasyon matrisini faz katmanlarına ayırma ve tek tıkla `C₃S`, `C₂S`, `C₃A`, `C₄AF`, `S.CaO` veya gözenek ağını izole etme.

4. **Canlı Proses, Kimya & Kalite Simülatörü**
   - **Modüller (`LSF: Kireç Doygunluk Faktörü`, `SM: Silikat Modülü`, `ALM/AM: Alüminyum Modülü`) ⇄ XRF Oksitleri (`CaO, SiO₂, Al₂O₃, Fe₂O₃`)** çift yönlü senkronizasyon (`S.CaO` çift sayımı olmadan Bogue + Taylor `%2.0 MgO` çözünürlük sınırıyla Lea-Parker `1450 °C` sıvı fazı ve fırın kabuğu / anzast değerlendirmesi).
   - Fırın (ısıtma hızı, sinter sıcaklığı, ani soğutma / quench hızı, indirgeyici `CO`, farin elek bakiyesi) ve Hidratasyon/SCM parametreleriyle anlık `Alit µm`, `1450 °C Sıvı Faz %`, `2g/28g MPa`, `Bond İş İndeksi (BWi / kWh/t)`, `Le Chatelier mm`, `Priz Riski` ve `kg CO₂/t` tahmini; tek tuşla kendi özel klinkerinizi **3D olarak üretip morph etme**.

5. **Fabrika Arıza Teşhis Akademisi (TR / EN)**
   - Gerçek vardiya laboratuvar/proses verileriyle 4 interaktif kök-neden teşhis vakası.

---

## Bilimsel Metodoloji & Referanslar / Scientific Basis

- **Türkçimento (TÇMB) & ÇEİS:** Klinker mineralojisi, farin, fırın kabuğu (anzast) ve kalite kontrol terminolojisi.
- **Standartlar:** **TS EN 197-1**, **TS EN 197-5:2021** (`CEM II/C-M` & `CEM VI`), **TS EN 196-1 / 196-3 / 196-6**, **ASTM C150** ve **GCCA GNR**.
- **Y. Ono (1981):** *Microscopical Estimation of Burning Condition and Quality of Clinker*, ICMA *(Geçirimli Polarize Işık Metodu)*.
- **D.H. Campbell (1999):** *Microscopical Examination and Interpretation of Portland Cement and Clinker*, PCA *(Parlatılmış Kesit Reflekte Işık & HF/Nital Dağlama)*.
- **H.F.W. Taylor (1997):** *Cement Chemistry* (2nd Ed.), Thomas Telford & **Bogue (1929)** / **Lea & Parker (1935)**.

> *Not / Disclaimer:* Bu uygulama proses, kalite ve eğitim amaçlı yarı-ampirik bir görselleştirme aracıdır; laboratuvar XRD ve fiziksel TS EN 196 deneylerinin yerine geçmez, kök-neden yorumlamasına destek olur.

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
* Çimento mineralojisi, parlatılmış kesit / Ono mikroskopisi ve proses kokpiti uyarlaması: **akaslan/clinker-mineralogy-atlas**.

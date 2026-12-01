/**
 * Bilingual (TR default + EN) Cement Mineralogy, Ono Petrography,
 * Process Telemetry, and Plant Troubleshooting Dictionary.
 * Maintains 100% key parity between `tr` and `en`.
 */

export const I18N = {
  tr: {
    brand: {
      name: "Klinker & Çimento Mineraloji Atlası",
      edition: "Mikroyapı · Faz · Ono Mikroskopisi",
      centerTag: "Mikroyapı ⇄ Pişirme Koşulları ⇄ Çimento Performansı",
      loaderTitle: "Mineraloji Atlası Hazırlanıyor",
      loaderSub: "108.000 kristal parçacığı ve faz ağı kuruluyor"
    },
    status: {
      live: "Simülasyon canlı",
      paused: "Hareket duraklatıldı",
      anatomy: "Mikroyapı etiketleri aktif",
      ono: "2D Ono Kesit Görünümü",
      morphing: "Faz dönüşümü sürüyor",
      activeMotion: "Kristal alan hareketi aktif",
      suspendedMotion: "Kristal hareketi duraklatıldı",
      customSpecimen: "Özel Simülasyon Klinkeri"
    },
    controls: {
      view3D: "3D Parçacık",
      viewOno: "2D Ono Kesit",
      explode: "Faz Açılımı",
      materials: "Hammadde & Katkılar",
      simulator: "Mikroyapı Simülatörü",
      academy: "Vaka Akademisi",
      methodology: "Metodoloji & Kaynaklar",
      brightnessTip: "Parlaklık & parıltı",
      brightnessLabel: "Parlaklık",
      brightnessReset: "Sıfırla",
      soundOnTip: "Ses efektlerini kapat",
      soundOffTip: "Mikro ses efektleri (kapalı)",
      exportTip: "Görüntüyü indir",
      exportHead: "Görüntü indir",
      exportSizeLabel: "Boyut",
      exportSizes: { standard: "Standart · 1920 px", high: "Yüksek · 3840 px", print: "Baskı · A4 300 dpi" },
      exportModeLabel: "Renkler",
      exportModes: { screen: "Ekran (koyu zemin)", print: "Baskı (açık zemin)" },
      exportCaptionLabel: "Alt yazı bandı",
      exportRun: "PNG indir",
      exportBusy: "Hazırlanıyor…",
      exportDone: "İndirildi",
      exportWait: "Geçiş bitince tekrar dene.",
      exportFail: "Bu cihazda bu boyut üretilemedi; daha küçük bir boyut dene.",
      exportKicker: "Klinker & Çimento Mineraloji Atlası",
      exportDisclaimer: "Model görüntü; gerçek numune değildir. Yarı-ampirik eğitim aracı.",
      driftTip: "Otomatik dönüş",
      pauseTip: "Hareketi duraklat",
      resumeTip: "Hareketi sürdür",
      anatomyPauseTip: "İncelemede duraklatıldı",
      resetTip: "Kamerayı sıfırla",
      anatomyTip: "Mikroyapı etiketleri",
      anatomyCloseTip: "Etiketleri kapat",
      infoExpand: "Detaylı mikroyapı bilgisini aç",
      infoCollapse: "Bilgi panelini daralt",
      prevTip: "Önceki numune",
      nextTip: "Sonraki numune",
      selectedLabel: "Seçili Numune",
      hint: "Sürükle: döndür · Tekerlek: yakınlaş<br />← →: numune · M: Ono · E: faz ayır · Boşluk: duraklat"
    },
    info: {
      phaseFilterTitle: "Faz İzolasyonu (Tıkla)",
      morphologyLabel: "Ono Morfoloji",
      processLabel: "Proses İzi",
      qualityLabel: "Kalite Etkisi",
      phaseShareLabel: "Faz Dağılımı",
      allPhases: "Tümü"
    },
    ono: {
      sliceLabel: "Kesit Derinliği (Z)",
      scaleText: "50 µm (HF Buharı / Nital Dağlama)",
      legendTitle: "Reflekte Işık Renk Anahtarı",
      legendItemsHydrated: [
        { name: "Klinker çekirdeği", color: "#b8a385", note: "Açık kahve-bej susuz taneler" },
        { name: "C-S-H jeli", color: "#668a9e", note: "Mavi-gri ince matris" },
        { name: "Etrenjit (AFt)", color: "#c7e6f5", note: "Soluk mavi iğneler" },
        { name: "Portlandit", color: "#dbcc99", note: "Bej altıgen plakalar" },
        { name: "Sülfat / Mineral katkı", color: "#c27a47", note: "Turuncu-kahve taneler" },
        { name: "Kapiler gözenek", color: "#12151d", note: "Koyu reçine boşluklar" }
      ],
      legendItems: [
        { name: "Alit (C₃S)", color: "#7690a8", note: "Mavi-kahve köşeli altıgenler" },
        { name: "Belit (C₂S)", color: "#a37038", note: "İkiz lamelli amber yuvarlaklar" },
        { name: "Alüminat (C₃A)", color: "#524d57", note: "Koyu gri ara matris / çıtalar" },
        { name: "Ferrit (C₄AF)", color: "#e0e5f0", note: "Yüksek yansımalı parlak beyaz" },
        { name: "Serbest Kireç (f-CaO)", color: "#d98547", note: "Yanardöner amber kürecikler" },
        { name: "Periklaz (MgO)", color: "#c2adb8", note: "Soluk pembe-gri kabartma" },
        { name: "Gözenek", color: "#12151d", note: "Koyu reçine boşluklar" }
      ]
    },
    SPECIMENS: [
      {
        tag: "Model Numune • 01 / Referans",
        title: "İdeal Portland Klinkeri",
        subtitle: "CEM I 42.5 R · Optimize Fırın & Hızlı Soğutma",
        copy: "LSF 96, SM 2.45 ve AM 1.55 hedefleriyle 1450 °C'de tam pişirilip ızgara soğutucuda hızlı soğutulmuş referans klinker. 24 µm boyutunda keskin psödo-hekzagonal Alit (C₃S) kristalleri erken dayanımı taşırken, ince dağılımlı ara faz (C₃A + C₄AF) dengeli priz ve düşük değirmen enerjisi sağlar.",
        morphology: "24 µm keskin kenarlı Alit, ince lamelli izole β-Belit, mikro-kristalin C₃A/C₄AF matrisi, < %0.9 dağınık f-CaO",
        process: "Yüksek ısıtma hızı (>30 °C/dk), dengeli sıvı faz (~%25.2), oksitleyici yanma (>%2 O₂), ızgaralı soğutucuda hızlı soğutma",
        quality: "2 gün 27–30 MPa, 28 gün >56 MPa, düşük öğütme enerjisi (~32 kWh/t), Le Chatelier < 1.5 mm",
        accent: "rgba(56, 189, 248, 0.96)",
        accentSoft: "rgba(56, 189, 248, 0.16)"
      },
      {
        tag: "Model Numune • 02 / Proses Sapması",
        title: "Aşırı Pişmiş & Yavaş Soğumuş",
        subtitle: "1505 °C Uzun Bölge · Zor Öğütülebilirlik & Çökme (Slump) Kaybı",
        copy: "Yüksek alev sıcaklığı ve yavaş ısıtmada Alit kristalleri birleşerek 55–65 µm dev boyutlara büyür. Soğutucu girişindeki yavaş soğuma ise C₃S kenarlarını kemirerek ikincil Belit + Serbest Kirece geri bozundurur ve iri prizmatik C₃A çıtaları oluşturur.",
        morphology: "58 µm dev Alit (kemirilmiş kenarlar), kenarları saçaklı Belit, iri iğnemsi/çıtamsı C₃A matrisi, düşük açık porozite (%11)",
        process: "Uzun yüksek sıcaklık bölgesi (1505 °C), yavaş ön ısıtma ve yavaş birincil soğutma (<15 °C/dk)",
        quality: "+8–11 kWh/t değirmen enerjisi artışı, 2 günlük dayanımda -4 MPa kayıp, beton santralinde ani slump kaybı",
        accent: "rgba(251, 146, 60, 0.96)",
        accentSoft: "rgba(251, 146, 60, 0.16)"
      },
      {
        tag: "Model Numune • 03 / Hammadde & Pişme",
        title: "Homojen Olmayan Farin / Düşük Pişme",
        subtitle: "90 µm Elek Üstü Yüksek · Belit & Serbest Kireç Kümeleri",
        copy: "Farindeki iri kuvars (>45 µm) ve iri kalsit (>125 µm) taneleri sinterleme bölgesinde tamamen çözünemez. Yerinde üzüm salkımı gibi Belit yuvaları ve sıkı serbest kireç adacıkları kalır; serbest kireç yüksek çıkarken Le Chatelier genleşme testi bozulur.",
        morphology: "Sıkı kümelenmiş (nested) Belit yuvaları, yoğun f-CaO kümeleri (%3.1), az ve küçük gelişmiş Alit, yüksek porozite (%24)",
        process: "Yüksek 90/200 µm farin bakiyesi, yetersiz fırın bölgesi sıcaklığı (1395 °C) veya düşük LSF homojenitesi",
        quality: "Le Chatelier > 10 mm genleşme tehlikesi (EN 197-1 ret), yüksek erken porozite, düşük 2 ve 28 günlük dayanım",
        accent: "rgba(244, 63, 94, 0.96)",
        accentSoft: "rgba(244, 63, 94, 0.16)"
      },
      {
        tag: "Model Numune • 04 / Hidratasyon",
        title: "Hidratasyon Evrimi",
        subtitle: "C-S-H Jeli · Etrenjit (AFt) · Portlandit Plakaları",
        copy: "Su eklendiği andan itibaren C₃A alçıtaşı/sülfat iyonlarıyla tepkimeye girerek koruyucu Etrenjit (AFt) iğneleri örer. Ardından Alit hızla hidrate olur; taneler arası boşluğu dolduran lifli C-S-H jeli ağı ve altıgen Portlandit Ca(OH)₂ plakaları dayanım iskeletini kurar.",
        morphology: "Küçülen C₃S/C₂S çekirdekleri, dış/iç lifli C-S-H jeli, ışınsal Etrenjit iğneleri, kapiler boşlukta altıgen Ca(OH)₂ plakaları",
        process: "Alçı/SO₃ optimizasyonu: Yetersiz sülfat ani prize (flash set), aşırı öğütme sıcaklığı (>115 °C) yalancı prize (false set) yol açar",
        quality: "Etrenjit priz kontrolünü, C-S-H jel yoğunluğu nihai basınç dayanımını ve geçirimsizliği belirler",
        accent: "rgba(45, 212, 191, 0.96)",
        accentSoft: "rgba(45, 212, 191, 0.16)"
      },
      {
        tag: "Model Numune • 05 / Düşük Karbonlu Çimento",
        title: "Düşük Karbonlu Puzolanik / LC³",
        subtitle: "%40 Mineral Katkılı (Kalsine Kil · Cüruf · Uçucu Kül) Matris",
        copy: "Klinker oranını %55–60 bandına düşüren kalsine kil (metakaolin), granüle yüksek fırın cürufu ve uçucu kül katkılı yeni nesil matris. Zayıf Portlandit Ca(OH)₂ plakaları puzolanik tepkimeyle tüketilerek ikincil C-(A)-S-H ve karboalüminatlara dönüşür.",
        morphology: "İçi boş küresel uçucu kül, köşeli cüruf, katmanlı kalsine kil plakaları, aşınmış küçük Ca(OH)₂, sıkılaşmış ikincil C-A-S-H ağı",
        process: "Dolgu (filler) ve çekirdeklenme etkisi + geç puzolanik silika/alümina tepkimesi ile kapiler gözeneklerin tıkanması",
        quality: "OPC'ye göre yaklaşık %30–40 daha düşük CO₂ salımı (LC³ literatürü), üstün klorür ve sülfat dayanıklılığı, yüksek 28–90 gün dayanımı",
        accent: "rgba(52, 211, 153, 0.96)",
        accentSoft: "rgba(52, 211, 153, 0.16)"
      }
    ],
    ANNOTATIONS: [
      [
        {
          region: 0, hint: [4.2, 6.4, 3.8], side: "right", lane: 0,
          title: "Alit (C₃S) Kristali", badge: "24 µm · Psödo-Hekzagonal",
          copy: "Keskin yüzlü altıgen prizmatik Alit kristalleri hızlı ısıtma ve ideal pişme sıcaklığını gösterir.",
          processLink: "Fırın kalsinasyonu & hızlı sinterleme bölgesi yükselişi"
        },
        {
          region: 1, hint: [-5.8, 3.2, 4.0], side: "left", lane: 0,
          title: "İkiz Lamelli β-Belit", badge: "Yuvarlak · Çoklu Çizgili",
          copy: "Kesişen paralel ikiz lamelleri içeren yuvarlak Belit taneleri; düşük kümelenme iyi öğütülmüş homojen farini kanıtlar.",
          processLink: "28+ gün geç dayanım katkısı & düşük hidratasyon ısısı"
        },
        {
          region: 2, hint: [7.6, -1.8, -2.6], side: "right", lane: 1,
          title: "İnce Ara Faz C₃A", badge: "Mikro-Kristalin Matris",
          copy: "Hızlı soğutma sayesinde iri prizmatik çıtalara dönüşemeden ince dağılmış kübik/ortorombik C₃A fazı.",
          processLink: "Alçı ile dengeli Etrenjit oluşumu · kontrollü priz"
        },
        {
          region: 3, hint: [-7.4, -4.5, 2.5], side: "left", lane: 1,
          title: "Ferrit Fazı (C₄AF)", badge: "Yüksek Yansıma · 1450 °C Akışkan",
          copy: "Döner fırında 1450 °C sıvı fazını (%23–27) oluşturarak sinterlemeyi ve kararlı fırın kaplamasını (coating) sağlayan demir-alüminat matrisi.",
          processLink: "Alümin modülü (AM) ile fırın kaplaması ve pişme kontrolü"
        },
        {
          region: 4, hint: [3.2, -9.2, 4.1], side: "right", lane: 2,
          title: "Dağınık Serbest Kireç", badge: "< %0.9 Güvenli Sınır",
          copy: "İzole, küçük kürecikler halinde kalan eser serbest kireç; aşırı yanma olmadan tam reaksiyon sağlandığını gösterir.",
          processLink: "Le Chatelier hacim sabitliği (< 1.5 mm) güvencesi"
        },
        {
          region: 5, hint: [-4.1, -9.8, -3.5], side: "left", lane: 2,
          title: "İdeal Açık Porozite", badge: "%16–18 Öğütülebilir Gözenek",
          copy: "Kristaller arası dengeli mikro gözenek ağı, çimento değirmeninde klinker kırılganlığını koruyarak enerji tasarrufu sağlar.",
          processLink: "Değirmen özgül enerjisi (~32 kWh/t)"
        }
      ],
      [
        {
          region: 0, hint: [5.5, 5.8, 3.0], side: "right", lane: 0,
          title: "Dev / Birleşmiş Alit", badge: "58 µm · Aşırı Pişme İzi",
          copy: "Yüksek sıcaklıkta uzun bekleme sonucu küçük kristalleri yutarak büyüyen dev Alit taneleri erken reaktiviteyi ve kırılganlığı düşürür.",
          processLink: "Bilyalı/düşey değirmen enerji tüketimi (kWh/t) artışının birincil nedeni"
        },
        {
          region: 0, hint: [-4.8, 7.2, 2.8], side: "left", lane: 0,
          title: "Bozunmuş Alit Kenarı", badge: "C₃S → İkincil C₂S + f-CaO",
          copy: "1250 °C altında yavaş soğutma sırasında Alit kenarlarının kemirilip ikincil Belit ve serbest kirece dönüşüm zonu.",
          processLink: "2 günlük erken dayanımda -4 MPa kayıp"
        },
        {
          region: 1, hint: [-7.2, -1.6, 3.5], side: "left", lane: 1,
          title: "Saçaklı Belit (Ragged)", badge: "Yavaş Soğuma İmza Morfolojisi",
          copy: "Düzgün yuvarlak sınırı bozularak dişli/saçaklı hale gelmiş Belit taneleri, soğutucu ilk ızgaralarında yetersiz soğutma havasını ele verir.",
          processLink: "Soğutucu 1. bölme fan debisi / yatak kalınlığı kontrolü"
        },
        {
          region: 2, hint: [7.8, -2.5, -2.2], side: "right", lane: 1,
          title: "Prizmatik C₃A Çıtaları", badge: "Ani Priz & Su İhtiyacı Riski",
          copy: "Yavaş soğumada sıvı fazdan büyüyen iri çubuksu/prizmatik C₃A kristalleri alçıya doymadan ani hidratasyon başlatabilir.",
          processLink: "Beton santralinde hızlı slump kaybı"
        },
        {
          region: 3, hint: [2.8, -8.8, 3.6], side: "right", lane: 2,
          title: "Yoğunlaşmış Ferrit", badge: "Düşük Gözenekli Sert Matris",
          copy: "Aşırı akışkanlık ile gözenekleri doldurup soğuyarak klinkerin sertliğini artıran yoğun ara faz.",
          processLink: "Değirmen veriminde düşüş"
        },
        {
          region: 5, hint: [-4.2, -9.2, -3.2], side: "left", lane: 2,
          title: "Daralmış Porozite (%11)", badge: "Aşırı Sinterlenmiş Nodül",
          copy: "Yüksek sıcaklık nedeniyle kapanmış gözenekler çatlak ilerlemesini engeller ve öğütme enerjisini tırmandırır.",
          processLink: "Yakıt tasarrufu ve alev boyu kısaltma gerekir"
        }
      ],
      [
        {
          region: 1, hint: [-9.0, 4.5, 2.5], side: "left", lane: 0,
          title: "Belit Kümesi (Nest)", badge: "İri Kuvars (>45 µm) İzi",
          copy: "Üzüm salkımı gibi birbirine yapışık Belit kümeleri, farindeki öğütülememiş iri kuvars tanelerinin reaksiyon yeridir.",
          processLink: "Farin değirmeni separatör ayarı · 90 µm elek düşürülmeli"
        },
        {
          region: 4, hint: [9.2, 5.0, -3.5], side: "right", lane: 0,
          title: "Serbest Kireç Adacığı", badge: "%3.1 Kümelenmiş Kireç",
          copy: "İri kalsit tanelerinden geriye kalan sıkı kümelenmiş sönmemiş CaO yuvaları, sonradan suyla hacimce 2 kat genleşir.",
          processLink: "Kritik Le Chatelier > 10 mm genleşme uyarısı"
        },
        {
          region: 0, hint: [2.5, 6.8, 4.2], side: "right", lane: 1,
          title: "Zayıf Gelişmiş Alit", badge: "Düşük Sinterleme / Küçük Kristal",
          copy: "1395 °C yetersiz yanma sıcaklığında C₂S + f-CaO reaksiyonu tamamlanamadığı için Alit oranı düşük ve boyutları küçüktür.",
          processLink: "Kalsinatör / ana brülör yakıt beslemesi artırılmalı"
        },
        {
          region: 2, hint: [-5.5, -5.2, 3.8], side: "left", lane: 1,
          title: "Dağınık Ara Faz", badge: "Yetersiz Sıvı Faz Islatması",
          copy: "Yüksek silis modülü (SM) ve düşük sıcaklık nedeniyle kristal sınırlarını tam ıslatamayan ara faz kanalları.",
          processLink: "Silis modülü (SM) veya demir cevheri dozajı gözden geçirilmeli"
        },
        {
          region: 4, hint: [-10.5, -3.0, 4.0], side: "left", lane: 2,
          title: "Periklaz (MgO) Kristalleri", badge: "Oktahedral Geç Genleşme",
          copy: "Klinkerde çözünmeyen serbest MgO oktahedralleri aylar süren yavaş Mg(OH)₂ genleşmesine yol açabilir.",
          processLink: "EN 197-1 %5.0 MgO sınırı & hızlı soğutma ile MgO'yu küçük tutma"
        },
        {
          region: 5, hint: [4.0, -9.2, -2.5], side: "right", lane: 2,
          title: "Yüksek Açık Porozite (%24)", badge: "Tozlu Klinker",
          copy: "Tam sinterlenememiş klinker kolay öğütülse de fırında aşırı tozuma ve düşük dayanım üretir.",
          processLink: "Fırın içi yanma ve harman homojenizasyonu iyileştirilmeli"
        }
      ],
      [
        {
          region: 0, hint: [-4.5, 4.2, 2.0], side: "left", lane: 0,
          title: "Hidrate Olmamış Çekirdek", badge: "Kalan C₃S / C₂S Rezervi",
          copy: "İç ürün C-S-H kabuğu içinde hapsolmuş hidrate olmamış (susuz) klinker çekirdeği; aylar boyunca yavaş difüzyonla dayanım vermeye devam eder.",
          processLink: "Blaine inceliği (cm²/g) çekirdek tüketim hızını belirler"
        },
        {
          region: 1, hint: [5.5, 5.0, 3.0], side: "right", lane: 0,
          title: "Lifli C-S-H Jeli Ağı", badge: "Dayanımın Ana Taşıyıcısı",
          copy: "Alit ve Belit hidratasyonuyla büyüyen amorf/fibriler kalsiyum silikat hidrat ağı komşu taneleri birbirine köprüler.",
          processLink: "Su/Çimento oranı düştükçe C-S-H ağı sıkılaşır"
        },
        {
          region: 2, hint: [7.2, -1.5, -2.5], side: "right", lane: 1,
          title: "Etrenjit (AFt) İğneleri", badge: "C₃A + Alçıtaşı Kalkanı",
          copy: "C₃A yüzeyinde oluşan ışınsal AFt iğneleri ani prizi (flash set) engelleyerek betonun işlenebilirlik süresini korur.",
          processLink: "Optimum çimento SO₃ & hemihidrat/dihidrat dengesi"
        },
        {
          region: 3, hint: [-6.8, -3.5, 3.5], side: "left", lane: 1,
          title: "Portlandit Ca(OH)₂ Plakaları", badge: "Altıgen Boşluk Kristalleri",
          copy: "Klinker hidratasyonunun yan ürünü olarak kapiler boşluklarda büyüyen ve pH ~12.5 donatı korumasını sağlayan altıgen plakalar.",
          processLink: "Asit/sülfat saldırısına açık faz · mineral katkı (SCM) ile tüketilebilir"
        },
        {
          region: 4, hint: [3.2, -8.5, 2.8], side: "right", lane: 2,
          title: "Sülfat / Alçı Rezervi", badge: "Çözünen SO₄²⁻ Kaynağı",
          copy: "Değirmen sıcaklığı >115 °C'ye çıkarsa alçıtaşı hemihidrata dönüşüp erken su tutarak yalancı priz (false set) oluşturabilir.",
          processLink: "Değirmen çıkış sıcaklığı & su soğutma kontrolü"
        },
        {
          region: 5, hint: [-3.8, -9.0, -3.0], side: "left", lane: 2,
          title: "Kapiler İyon Akışı", badge: "Ca²⁺ · OH⁻ · SO₄²⁻ Difüzyonu",
          copy: "Hala su dolu kapiler kanallar boyunca iyon taşınımı devam eder; boşluklar C-S-H ile doldukça geçirimsizlik artar.",
          processLink: "28 gün geçirimsizlik & donma-çözülme performansı"
        }
      ],
      [
        {
          region: 4, hint: [6.8, 5.2, 3.0], side: "right", lane: 0,
          title: "Mineral Katkı (SCM) Taneleri", badge: "Kalsine Kil · Cüruf · Uçucu Kül",
          copy: "Küresel uçucu kül, köşeli cüruf ve katmanlı metakaolin plakaları yüksek yüzey alanıyla ikincil çekirdeklenme noktaları sunar.",
          processLink: "Klinker oranını %55'e düşürerek yaklaşık %30–40 CO₂ azaltımı"
        },
        {
          region: 1, hint: [-6.0, 4.8, 2.8], side: "left", lane: 0,
          title: "İkincil C-(A)-S-H Jeli", badge: "Yoğun Alümina Zengin Ağ",
          copy: "Puzolanik silika ve alümina ile Portlanditin birleşmesinden doğan düşük Ca/Si oranlı ekstra yoğun bağlayıcı jel.",
          processLink: "Klorür iyonu bağlama kapasitesini artırır"
        },
        {
          region: 3, hint: [-7.5, -2.5, 3.2], side: "left", lane: 1,
          title: "Tüketilen Portlandit", badge: "Aşınmış Küçük Ca(OH)₂",
          copy: "Büyük, zayıf Ca(OH)₂ plakaları puzolanik tepkime tarafından kemirilerek yoğun C-A-S-H jel dönüşümüne harcanır.",
          processLink: "Sülfat ve alkali-silika reaksiyonu (ASR) direnci"
        },
        {
          region: 2, hint: [7.5, -3.2, -2.2], side: "right", lane: 1,
          title: "Karboalüminat & Etrenjit", badge: "LC³ Kireçtaşı-Kil Sinerjisi",
          copy: "Kalsine kil + ince kalker birlikte kullanıldığında oluşan hemi/monokarboalüminat fazları gözenek hacmini doldurur.",
          processLink: "Limestone Calcined Clay Cement (LC³) mekanizması"
        },
        {
          region: 0, hint: [1.5, -8.5, 3.2], side: "right", lane: 2,
          title: "Klinker Çekirdeği", badge: "Hızlanan Erken Hidratasyon",
          copy: "Mineral katkı (SCM) tanelerinin sağladığı dolgu (filler) etkisi, azalan klinker miktarına rağmen kalan Alitin daha hızlı hidrate olmasını sağlar.",
          processLink: "Erken dayanım için ince öğütülmüş klinker + optimum sülfat"
        },
        {
          region: 5, hint: [-4.2, -8.8, -3.2], side: "left", lane: 2,
          title: "Daraltılmış Kapiler Ağ", badge: "Kopuk Gözenek Geçirimsizliği",
          copy: "Sürekliliğini yitiren ince kapiler gözenekler su, sülfat ve klorür girişini durdurarak yapı ömrünü uzatır.",
          processLink: "Düşük karbonlu sürdürülebilir beton altyapısı"
        }
      ]
    ],
    PHASE_GROUPS: {
      clinker: [
        { id: 0, code: "C₃S", name: "Alit (C₃S)", color: "#38bdf8", desc: "Psödo-hekzagonal erken dayanım fazı" },
        { id: 1, code: "C₂S", name: "Belit (C₂S)", color: "#f59e0b", desc: "İkiz lamelli geç dayanım fazı" },
        { id: 2, code: "C₃A", name: "Alüminat (C₃A)", color: "#a855f7", desc: "Priz & su ihtiyacı belirleyici ara faz" },
        { id: 3, code: "C₄AF", name: "Ferrit (C₄AF)", color: "#94a3b8", desc: "1450 °C sıvı faz & kaplama matrisi" },
        { id: 4, code: "f-CaO", name: "f-CaO & MgO", color: "#ef4444", desc: "Kırmızı: serbest kireç · açık pembe: periklaz (MgO) — genleşme / pişme kalitesi göstergesi" },
        { id: 5, code: "Gözenek", name: "Gözenek", color: "#2dd4bf", desc: "Öğütülebilirlik mikro gözenek ağı" }
      ],
      hydration: [
        { id: 0, code: "Klinker", name: "Klinker Çekirdeği", color: "#f59e0b", desc: "Kalan C₃S / C₂S susuz çekirdeği" },
        { id: 1, code: "C-S-H", name: "C-S-H Jeli", color: "#14b8a6", desc: "Dayanım sağlayan lifli bağlayıcı ağ" },
        { id: 2, code: "AFt", name: "Etrenjit (AFt)", color: "#7dd3fc", desc: "Işınsal priz düzenleyici iğneler" },
        { id: 3, code: "Ca(OH)₂", name: "Portlandit", color: "#fde047", desc: "Altıgen kalsiyum hidroksit plakaları" },
        { id: 4, code: "SCM/SO₄", name: "Mineral Katkı / Sülfat", color: "#c084fc", desc: "Puzolanik taneler / sülfat rezervi" },
        { id: 5, code: "Kapiler", name: "Kapiler Ağ", color: "#3b82f6", desc: "İyon difüzyon kanalları" }
      ],
      scm: [
        { id: 0, code: "Klinker", name: "Klinker Çekirdeği", color: "#f59e0b", desc: "Kalan C₃S / C₂S susuz çekirdeği" },
        { id: 1, code: "C-S-H", name: "C-S-H Jeli", color: "#14b8a6", desc: "Dayanım sağlayan lifli bağlayıcı ağ" },
        { id: 2, code: "AFt", name: "Etrenjit (AFt)", color: "#7dd3fc", desc: "Işınsal priz düzenleyici iğneler" },
        { id: 3, code: "Ca(OH)₂", name: "Portlandit", color: "#fde047", desc: "Altıgen kalsiyum hidroksit plakaları (SCM ile tüketilir)" },
        { id: 4, code: "SCM", name: "Mineral Katkı", color: "linear-gradient(90deg,#fb923c,#a855f7,#34d399)", desc: "Turuncu: uçucu kül · mor: cüruf · yeşil: kalsine kil" },
        { id: 5, code: "Kapiler", name: "Kapiler Ağ", color: "#3b82f6", desc: "İyon difüzyon kanalları" }
      ]
    },
    simulator: {
      title: "Klinker Kimyası → Mikroyapı & Kalite Tahmini",
      subtitle: "Bogue + Ono mikroyapısı + yarı-ampirik kalite tahmini",
      basisLabel: "Hesap Tabanı",
      basisClinker: "Klinker",
      basisCement: "Çimento (ASTM)",
      basisHint: "Klinker: SO₃ alkalilere bağlı kabul edilir. Çimento: ASTM C150 Annex A1, SO₃ tamamen alçı taşı (−2,852·SO₃).",
      tabModuli: "Modüller (LSF · SM · AM)",
      tabOxides: "XRF Oksit %",
      presetsLabel: "Hazır Senaryolar",
      presets: {
        cem1_ideal: "CEM I Referans",
        overburned_slow_cool: "Aşırı Pişme + Yavaş Soğuma",
        coarse_raw_meal: "İri Farin / Yüksek f-CaO",
        sr_low_c3a: "Sülfata Dayanıklı (SR)",
        high_alkali_flash: "Yüksek Alkali / Ani Priz",
        astm_type1: "ASTM Tip I (Genel)",
        astm_type2: "ASTM Tip II (Orta Sülfat)",
        astm_type3: "ASTM Tip III (Yüksek Erken Dayanım)",
        astm_type4: "ASTM Tip IV (Düşük Hidratasyon Isısı)",
        astm_type5: "ASTM Tip V (Yüksek Sülfat Dayanımı)",
        en_cem1_sr3: "EN 197-1 CEM I-SR3",
        false_set_hot_mill: "Sıcak Değirmen / Yalancı Priz",
        reducing_kiln: "İndirgen Fırın Atmosferi",
        high_liquid_ring: "Yüksek Sıvı Faz / Halka Riski",
        lc3_green: "LC³ Düşük Karbonlu Çimento",
        steel_slag_expansion: "Çelik Cürufu (f-CaO / MgO Riski)",
        fayalite_flux_clinker: "Fayalit / Bakır Cürufu Akısı",
        calcined_clay_kaolinite: "Kaolinitik Kalsine Kil (LC³)"
      },
      chemSection: "Klinker Kimyası",
      processSection: "Fırın & Soğutucu Rejimi",
      hydrationSection: "Hidratasyon & Düşük Karbonlu Çimento",
      fields: {
        lsf: "LSF (Kireç Doygunluğu)",
        sm: "SM (Silis Modülü)",
        am: "AM (Alümin Modülü)",
        cao: "Toplam CaO (%)",
        sio2: "SiO₂ (%)",
        al2o3: "Al₂O₃ (%)",
        fe2o3: "Fe₂O₃ (%)",
        freeCaO: "Serbest Kireç f-CaO (%)",
        mgo: "MgO (%)",
        so3: "Klinker SO₃ (%)",
        na2oeq: "Eşdeğer Alkali Na₂Oeq (%)",
        heatingRate: "Isıtma Hızı",
        burningTemp: "Sinter Bölgesi Sıcaklığı (°C)",
        coolingRate: "Klinker Soğutma Hızı",
        reducingLevel: "İndirgeyici Atmosfer (CO)",
        rawMealCoarseness: "Farin 90/200 µm Elek Kalıntısı",
        hydrationStage: "Hidratasyon Süresi (0 → 28 Gün)",
        sulfateBalance: "Alçıtaşı / Sülfat Dengesi",
        scmPercent: "Mineral Katkı (SCM) İkame Oranı (%)"
      },
      sulfateOptions: {
        optimal: "Optimum (Dengeli AFt)",
        undersulfated: "Yetersiz Sülfat (Ani Priz)",
        dehydrated_hemihydrate: "Dehidrate Alçı (Yalancı Priz)"
      },
      hydStageText: [
        "Kuru Klinker (0 dk)",
        "15 Dakika (İlk Islanma)",
        "4 Saat (Priz Başlangıcı)",
        "24 Saat (Erken Sertleşme)",
        "28 Gün (Olgun Matris)"
      ],
      applyBtn: "3D Üret & Morph Et",
      hideBtn: "Paneli Gizle & 3D İncele",
      kpiSection: "Anlık Mineraloji & Performans Tahmini",
      kpiDisclaimer: "Yarı-ampirik eğitim ve eğilim modeli (Bogue + Lea-Parker + Ono); gerçek proses sorunlarında birden fazla etken birlikte rol oynayabilir.",
      kpiNote: "Değerler yarı-ampirik model tahminidir (yaklaşık bant); ölçüm veya garanti değildir.",
      kpis: {
        c3s: "Alit (C₃S)",
        c2s: "Belit (C₂S)",
        c3a: "Alüminat (C₃A)",
        c4af: "Ferrit (C₄AF)",
        liquid: "1450°C Sıvı Faz",
        aliteUm: "Alit Boyutu",
        str2d: "2 Gün Dayanım",
        str28d: "28 Gün Dayanım",
        grind: "Öğütme Enerjisi",
        soundness: "Le Chatelier",
        setting: "Priz Durumu",
        co2: "Özgül CO₂ (tahmini)"
      },
      settingLabels: {
        normal: "Normal (~120–180 dk)",
        flash_set_risk: "Ani Priz Riski!",
        false_set_risk: "Yalancı Priz Riski!",
        retarded: "Gecikmiş Priz"
      },
      alerts: {
        OPTIMAL_CLINKER: "Kimya, sıvı faz ve soğutma dengeli görünüyor — referans klinker aralığına yakın.",
        HIGH_FREE_CAO: "Serbest kireç yüksek görünüyor (yaklaşık %{fcao}). Model, Le Chatelier genleşmesinin sınıra yaklaşabileceğini veya aşabileceğini gösteriyor (yaklaşık {lch} mm). Pişme, farin inceliği ve homojenite birlikte kontrol edilmeli.",
        MODERATE_FREE_CAO: "Serbest kireç orta düzeyde (yaklaşık %{fcao}) — brülör ısısı, kalsit tane boyutu ve harman kararlılığı birlikte izlenmeli.",
        LOW_LIQUID: "Düşük 1450 °C sıvı fazı (~{liq}%) — zor pişen farin ve kararsız fırın kaplaması (coating) eğilimi.",
        HIGH_LIQUID: "Yüksek 1450 °C sıvı fazı (~{liq}%) — döner fırında halka (ring), kardan adam (snowman) ve refrakter aşınma riski artabilir.",
        COARSE_ALITE: "İri Alit eğilimi (~{size} µm) — yüksek öğütme enerjisi (~{kwh} kWh/t) olasılığı; değirmen devresi ve gözeneklilikle birlikte değerlendirilmeli.",
        SLOW_COOLING: "Yavaş soğutma — Alit bozunumu ve prizmatik C₃A ({c3a}%) slump kaybı riskini artırabilir.",
        REDUCING_ATMOSPHERE: "İndirgeyici CO atmosferi (~%{co}) — Fe³⁺ → Fe²⁺ indirgenmesi Alit bozunumu ve dayanım kaybı riskini artırabilir; yanma havası kontrol edilmeli.",
        FLASH_SET: "Yetersiz çözünür sülfat veya prizmatik C₃A — ani priz (flash set) olasılığı; sülfat formu, alkaliler ve katkı uyumu birlikte incelenmeli.",
        FALSE_SET: "Yüksek değirmen sıcaklığı (>115 °C) — dehidrate alçı kaynaklı yalancı priz (false set) olasılığı; öğütme sıcaklığı ve sülfat fazları doğrulanmalı.",
        COARSE_RAW_MEAL: "Yüksek farin 90/200 µm kalıntısı — mikroskopta Belit & serbest kireç kümelenmesi eğilimi; separatör ve farin homojenitesi izlenmeli.",
        MODERATE_MGO: "MgO {mgo}%: yaklaşık %2'nin üstü sıvı faza girmez, periklaz olarak kristalleşir; geç dönem genleşme (otoklav) riski izlenmeli. EN 197-1 klinker sınırı %5,0.",
        HIGH_MGO: "MgO {mgo}% — EN 197-1 klinker sınırını (%5,0) aşıyor! Periklazın geç hidratasyonu otoklav genleşmesi yapar (ASTM C150 sınırı %6,0; otoklav ≤ %0,80)."
      }
    },
    academy: {
      title: "Vaka Akademisi",
      subtitle: "Vardiya verisini 3D & 2D Ono mikroskopunda incele, baskın olası kök nedeni değerlendir",
      scoreLabel: "Tamamlanan Vaka",
      telemetryTitle: "Laboratuvar & Proses Verisi",
      inspectHint: "Sol ve üstteki araçlarla 2D Ono Kesit Görünümünü veya Faz Açılımını açıp kristalleri inceleyebilirsiniz.",
      correctBadge: "En Tutarlı Açıklama Seçildi",
      wrongBadge: "Tekrar Değerlendir",
      nextCase: "Sonraki Vaka →"
    },
    ACADEMY_CASES: [
      {
        id: "case1",
        specimenIndex: 1,
        presetKey: "overburned_slow_cool",
        title: "Vaka 01 · Dayanım Düşüşü & Yüksek Değirmen Enerjisi (kWh/t)",
        telemetry: "LSF: 95.5 · f-CaO: %0.5 · Blaine: 3500 cm²/g · 2 Günlük Dayanım: -4.1 MPa · Değirmen: +9 kWh/t",
        prompt: "Serbest kireç çok düşük (%0.5) olmasına rağmen 2 günlük dayanım 4 MPa düştü ve çimento değirmeninin özgül enerjisi 41 kWh/t'a çıktı. 2D Ono mikroskobunda dev (58 µm) Alit ve kemirilmiş kenarlar görülüyor. Baskın olası kök neden ve öncelikli aksiyon nedir?",
        options: [
          {
            label: "A) Aşırı pişme + yavaş soğutma: alev boyu kısaltılıp yakıt düşürülmeli, soğutucunun 1. bölmesinin soğutma havası artırılmalı.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. %0.5 f-CaO çoğu zaman 'harika pişmiş' izlenimi verir; oysa aşırı sıcaklık (1505 °C) Alitleri iri boyutlara büyütüp öğütmeyi zorlaştırabilir, yavaş soğuma ise C₃S yüzeyini bozundurarak 2 günlük dayanımı düşürebilir. (Sahada değirmen PSD/Blaine ve XRD ile birlikte teyit edilmelidir.) Ayrıca katkı verebilir: düşük porozite, klinker alkali-sülfat dengesi ve değirmen devresi. Ayırmak için: klinker mikroskobu/XRD ile Alit boyutu, değirmen PSD'si ve Blaine karşılaştırması istenebilir."
          },
          {
            label: "B) Farindeki kireç oranı düşük: LSF 96'dan 102'ye çıkarılmalı ve fırın sıcaklığı daha da yükseltilmeli.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. LSF'yi 102'ye çekmek ve fırını daha da ısıtmak aşırı pişmeyi ve öğütme enerjisi sorununu ağırlaştırır, ayrıca serbest kireci artırır."
          },
          {
            label: "C) Alçıtaşı yetersiz: çimentoya %2 ekstra doğal alçıtaşı ilave edilmeli.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Başlıca etken priz değil; 58 µm iri Alit kristalleri ve %11'e düşmüş porozitenin yol açtığı düşük öğütülebilirlik ile Alit yüzey reaktivitesinin azalmasıdır."
          }
        ]
      },
      {
        id: "case2",
        specimenIndex: 2,
        presetKey: "coarse_raw_meal",
        title: "Vaka 02 · LSF Normal ama Le Chatelier > 11 mm!",
        telemetry: "LSF: 93.0 · f-CaO: %3.1 · 90 µm Elek Üstü: %18.5 · Le Chatelier: 11.4 mm (UYGUNSUZ)",
        prompt: "Kimyasal modüller (LSF 93) normal görünürken klinkerin serbest kireci %3.1 çıktı; 3D/2D görünümde sıkı Belit kümeleri ile serbest kireç adacıkları var. Öncelikli hangi aksiyon bu tabloyu iyileştirir?",
        options: [
          {
            label: "A) Çimento değirmeninde Blaine değerini 4500 cm²/g'a çıkarmak.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Çimentoyu daha ince öğütmek kümelenmiş serbest kireçten kaynaklanan genleşme riskini ortadan kaldırmaz, yalnızca değirmen enerjisini artırır."
          },
          {
            label: "B) Farin değirmeni separatörünü sıkarak >90 µm ve >200 µm kuvars/kalsit kalıntısını düşürmek.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. İri kuvars Belit yuvalarına, iri kalsit ise serbest kireç adacıklarına dönüşme eğilimindedir. Fırını aşırı yakmak yerine farini inceltmek yakıtı korur ve genleşme riskini azaltır. (Sahada harman homojenitesi ve fırın alev profili de birlikte doğrulanmalıdır.) Ayrıca katkı verebilir: harman homojenitesi, alev profili ve yetersiz kalma süresi. Ayırmak için: farin 90/200 µm elek analizi, serbest kireç ve klinker mikroskobu istenebilir."
          },
          {
            label: "C) Soğutucu hızını %50 yavaşlatmak.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Yavaş soğuma C₃S'yi C₂S + serbest kireçe bozundurarak sorunu daha da büyütür."
          }
        ]
      },
      {
        id: "case3",
        specimenIndex: 3,
        presetKey: "high_alkali_flash",
        title: "Vaka 03 · Beton Santralinden Ani Çökme (Slump) Kaybı Şikayeti",
        telemetry: "AM: 2.20 · Na₂Oeq: %1.25 · Klinker SO₃: %0.40 · Soğutma: yavaş · Priz başlangıcı: 25 dk!",
        prompt: "Mikser kamyonu şantiyeye varmadan beton sertleşiyor. Klinker yüksek alkalili ve sülfatça fakir; 2D Ono'da iri prizmatik/ortorombik C₃A çıtaları görülüyor. Bu verilerde öne çıkan olası hidratasyon dengesizliği nedir?",
        options: [
          {
            label: "A) Prizmatik/ortorombik C₃A çok hızlı su çekiyor; klinker SO₃/alkali dengesi ve çözünür alçıtaşı/hemihidrat optimizasyonu ile hızlı bir etrenjit kalkanı kurulmalı.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. Düşük sülfatizasyon + yavaş soğuma ortorombik/prizmatik C₃A oluşumunu artırır; çözünür sülfat yetersiz kaldığında ani priz eğilimi doğar. (Sahada çimento sıcaklığı, katkı/PCE uyumu ve ön hidratasyon da ayrıca kontrol edilmelidir.) Ayrıca katkı verebilir: yüksek çimento sıcaklığı, ön hidratasyon ve katkı (PCE) uyumsuzluğu. Ayırmak için: kalorimetri, mini-slump, çözünür sülfat ve çimento sıcaklığı ölçümü istenebilir."
          },
          {
            label: "B) Alit oranı çok düşük; fırın sıcaklığı 1520 °C'ye çıkarılmalı.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Ani prizin sorumlusu C₃S değil, C₃A–sülfat dengesizliğidir."
          },
          {
            label: "C) Çimento değirmeni sıcaklığı 145 °C'ye çıkarılarak alçıtaşının tamamı anhidrite dönüştürülmeli.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Aşırı dehidrate olmuş alçıtaşı yalancı priz riski yaratır ve çözünürlük dengesini daha da bozar."
          }
        ]
      },
      {
        id: "case4",
        specimenIndex: 4,
        presetKey: "lc3_green",
        title: "Vaka 04 · Klinker Oranı %55'e Düşen LC³ Çimentosunda 28 Günlük Dayanımı Korumak",
        telemetry: "Klinker %55 · Kalsine kil %30 · Kalker %15 · Hedef: 42.5 MPa @ 28 gün · CO₂: OPC'ye göre yaklaşık -%30–40 (LC³ literatürü)",
        prompt: "Klinker oranı %55'e indirildiğinde 28 günlük dayanımı ve klorür direncini koruyan mikro yapı mekanizması Numune 05'te nasıl gerçekleşir?",
        options: [
          {
            label: "A) Kalsine kildeki reaktif alümina ve silika, Portlandit Ca(OH)₂'yi tüketip ikincil C-(A)-S-H ve karboalüminat üreterek kapiler gözenekleri tıkar.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. LC³ kimyasında kalsine kil + kalker sinerjisi zayıf Ca(OH)₂ plakalarını yoğun ikincil C-A-S-H ve monokarboalüminatlara dönüştürerek kapiler ağı keser ve klinker tasarrufuna rağmen 28 günlük dayanımı yakalar. Ayrıca etkili olur: kilin kaolinit içeriği ve inceliği, sülfat dengesi ve su ihtiyacı. Ayırmak için: kilin kaolinit içeriği (TGA/XRD), kalorimetri ve R³ testi istenebilir."
          },
          {
            label: "B) Kalsine kil klinkerin yerine doğrudan Alite dönüşür.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Kalsine kil bir puzolandır; Alit gibi doğrudan suyla değil, klinker hidratasyonundan çıkan Ca(OH)₂ ile reaksiyona girer."
          },
          {
            label: "C) Portlandit miktarını iki katına çıkarmak için sisteme serbest kireç eklenir.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Yüksek miktarda serbest kireç hacim genleşmesi (Le Chatelier) hatasına yol açar."
          }
        ]
      },
      {
        id: "case5",
        specimenIndex: 3,
        presetKey: "en_cem1_sr3",
        title: "Vaka 05 · Sülfatlı Zeminde Temel Betonunda Genleşme ve Çatlama",
        telemetry: "AM: 0.85 · C₃A (Bogue): ≤ %3 · Ortam: sülfat içeren yeraltı suyu · Hedef sınıf: CEM I-SR3",
        prompt: "Sülfat içeren yeraltı suyuyla temas eden temel betonunda sülfat saldırısına bağlı etrenjit/alçı oluşumuyla genleşme ve çatlama gözleniyor. EN 197-1'in SR sınıfları klinkerde hangi özelliği sınırlar ve klinker kimyasında bunu hangi yöntemle sağlarsınız?",
        options: [
          {
            label: "A) C₃A içeriğini sınırlamak (SR3 için ≤ %3): Fe₂O₃ artırılıp Al₂O₃ düşürülerek alümin modülü (AM) azaltılmalı.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. Sülfata dayanıklı çimentolarda C₃A, EN 197-1'de SR 0 / SR 3 / SR 5 sınıflarına göre sırasıyla %0 / ≤ %3 / ≤ %5 ile sınırlanır. C₃A, Bogue'ya göre 2.65·Al₂O₃ − 1.69·Fe₂O₃ ile hesaplandığından AM düşürülerek azaltılır. Ayrıca katkı verebilir: yüksek su/çimento oranı, beton geçirimliliği, SCM kullanımı ve sülfat türü/derişimi. Ayırmak için: gerçek sülfat türü ve derişimi ile XRD/SEM ile etrenjit-alçı tespiti istenebilir."
          },
          {
            label: "B) C₃S içeriğini artırmak için LSF'yi 100'e yaklaştırmak.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Sülfat saldırısının hedefi C₃A ve portlandit/monosülfat fazlarıdır; C₃S artışı sorunu çözmez, aksine serbest kireç riskini artırır."
          },
          {
            label: "C) Çimentoyu daha ince öğütüp Blaine değerini yükseltmek.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. İnce öğütme erken dayanımı artırabilir ama C₃A kaynaklı sülfat genleşmesini ortadan kaldırmaz."
          }
        ]
      },
      {
        id: "case6",
        specimenIndex: 0,
        presetKey: "astm_type4",
        title: "Vaka 06 · Masif Beton Barajında Hidratasyon Isısı Kontrolü",
        telemetry: "LSF: 83 · C₃S: ~%34 · C₂S: ~%45 · C₃A: ~%5 · Hedef: ASTM C150 Tip IV (düşük hidratasyon ısısı)",
        prompt: "Masif bir baraj betonunda iç sıcaklık artışı çatlak riski yaratıyor. ASTM C150 Tip IV çimentosunun Bogue faz sınırları hangi klinker yapısına karşılık gelir?",
        options: [
          {
            label: "A) Belit zengin klinker: C₃S ≤ %35, C₂S ≥ %40, C₃A ≤ %7; bunun için LSF düşük tutulur.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. Düşük LSF ve yüksek silis modülü Belit zengin klinker verir; C₃S ve C₃A'nın hidratasyon ısısı yüksektir. Ancak dayanım gelişimi yavaştır. (Hidratasyon ısısı sınırı ayrıca şart koşulursa, ASTM C150'de faz sınırlarının yerini bu test alır.) Ayrıca etkili olur: çimento inceliği, YFC/uçucu kül ikamesi ve dökümde soğutma önlemleri. Ayırmak için: ısı kalorimetrisi ve adyabatik sıcaklık artışı hesabı istenebilir."
          },
          {
            label: "B) Alit zengin klinker: LSF 98'e çıkarılıp Blaine artırılmalı (Tip III yaklaşımı).",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Yüksek C₃S ve ince öğütme erken ısı salımını artırır; bu Tip III (yüksek erken dayanım) yaklaşımıdır."
          },
          {
            label: "C) Alçıtaşı oranını iki katına çıkarmak.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Aşırı sülfat hidratasyon ısısını düşürmez, aksine etrenjit kaynaklı genleşme riski yaratır."
          }
        ]
      },
      {
        id: "case7",
        specimenIndex: 3,
        presetKey: "false_set_hot_mill",
        title: "Vaka 07 · Karışımda Erken Kıvam Kaybı ve Yeniden Akışkanlaşma",
        telemetry: "Değirmen çıkış sıcaklığı: 128 °C · Alçıtaşı: dihidrat → hemihidrat · Beton: ilk dakikalarda katılaşıyor, uzun karıştırmayla yeniden akışkan",
        prompt: "Betonun ilk dakikalarda katılaşıp daha uzun karıştırmayla tekrar işlenebilir hale geldiği bildiriliyor. Isı salımı belirgin değil. Değirmen çıkış sıcaklığı yüksek. Olası neden ve aksiyon nedir?",
        options: [
          {
            label: "A) Yalancı priz: aşırı sıcak değirmende alçıtaşı hemihidrata dehidrate olmuş; değirmen çıkış sıcaklığı su püskürtme ve havalandırmayla düşürülmeli.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. Hemihidrat sulu ortamda hızla dihidrata dönüşüp kristalleşerek geçici katılaşma yapar (yalancı priz). Isı salımının belirgin olmaması ve yeniden karıştırmayla akışkanlaşma tipik işarettir. Ayrıca katkı verebilir: alkali sülfat eksikliği ve katkı uyumsuzluğu gibi çözünür sülfat dengesi ile karışım sıcaklığı. Ayırmak için: çimentoda TGA/XRD ile alçı/hemihidrat/anhidrit oranı ve karışım penetrasyon testi istenebilir."
          },
          {
            label: "B) Ani priz: C₃A miktarı artırılmalı.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Ani prizde belirgin ısı salımı ve yeniden akışkanlaşma olmaması beklenir; C₃A artırmak sorunu ağırlaştırır."
          },
          {
            label: "C) Alçıtaşı tamamen çıkarılmalı.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Alçıtaşı olmadan C₃A kontrolsüz hidrate olur ve ani priz oluşur."
          }
        ]
      },
      {
        id: "case8",
        specimenIndex: 1,
        presetKey: "reducing_kiln",
        title: "Vaka 08 · Koyu Renkli Klinker ve Düşük Erken Dayanım",
        telemetry: "Fırın çıkışı CO: %0.8 · Klinker rengi: koyu kahve-yeşil · 2 günlük dayanım düşük · f-CaO yükselmiş",
        prompt: "Fırın çıkışında yüksek CO ölçülüyor, klinker normalden koyu renkte ve serbest kireç yükseldi. Mikroskopta Alit bozunmuş görünüyor. Bulguyla en tutarlı açıklama nedir?",
        options: [
          {
            label: "A) İndirgen fırın atmosferi: Fe³⁺ → Fe²⁺ indirgenmesi Aliti C₂S + serbest kireçe bozundurur; fazla hava (O₂) ve brülör/yakıt dengesi düzeltilmeli.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. İndirgen koşullar Alit bozunmasını ve renk değişimini tetikler; serbest kirecin artması ve dayanım kaybı bunun sonucudur. Çözüm yanma havası ve yakıt/farin besleme dengesidir. Ayrıca katkı verebilir: kısa süreli yakıt/hava dengesizlikleri, alkali-sülfat döngüsü ve soğutucu performansı. Ayırmak için: fırın çıkışı CO/O₂ trendi, klinker Fe²⁺/Fe³⁺ tayini ve mikroskopi istenebilir."
          },
          {
            label: "B) Soğutucu fan debisi düşürülmeli.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Yavaş soğuma Alit bozunmasını artırır; sorun pişme bölgesindeki atmosfer kaynaklıdır."
          },
          {
            label: "C) LSF'yi düşürmek yeterlidir.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Kimyasal modüller değişmeden, indirgen atmosfer tek başına Alit bozunması yapar; LSF'yi düşürmek temel nedeni gidermez."
          }
        ]
      },
      {
        id: "case9",
        specimenIndex: 1,
        presetKey: "high_liquid_ring",
        title: "Vaka 09 · Fırında Halka (Ring) ve Kardan Adam (Snowman) Oluşumu",
        telemetry: "AM: 2.30 · SM: 2.10 · MgO: %2.8 · 1450 °C Sıvı Faz: ~%30 · Sık fırın durması",
        prompt: "Döner fırında tekrarlayan halka ve kardan adam oluşumu görülüyor. Hesaplanan 1450 °C sıvı faz ~%30. Hangi yaklaşım doğrudur?",
        options: [
          {
            label: "A) Sıvı fazı düşürmek için Al₂O₃ + Fe₂O₃ (SM'yi yükseltmek) ve MgO/alkali girdilerini azaltmak.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. Sıvı faz yaklaşık 3.00·Al₂O₃ + 2.25·Fe₂O₃ + MgO + alkali ile artar. Aşırı sıvı faz fırın içinde yapışkan malzeme ve halka oluşumuna yol açar; hedef aralık yaklaşık %23–27'dir. Ayrıca katkı verebilir: alkali-klor-sülfat döngüsü, yakıt/kül kayması ve fırın kaplaması. Ayırmak için: sıcak farin (Cl, SO₃, K₂O) analizi ve halka numunesi mineralojisi istenebilir. Not: MgO'nun sıvı faza katkısı yaklaşık %2 ile sınırlı alınır."
          },
          {
            label: "B) Sıvı fazı artırmak için Fe₂O₃ eklemek.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Zaten yüksek olan sıvı fazı artırmak halka riskini büyütür."
          },
          {
            label: "C) Yalnızca soğutucu hızını değiştirmek.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Halka oluşumu sinterleme bölgesindeki sıvı faz miktarı ve viskozitesiyle ilgilidir; soğutucu bunun nedeni değildir."
          }
        ]
      },
      {
        id: "case10",
        specimenIndex: 0,
        presetKey: "cem1_ideal",
        title: "Vaka 10 · Bogue Hesabı ile XRD Sonucu Arasındaki Fark",
        telemetry: "Bogue C₃S: yaklaşık %60 · XRD (Rietveld) C₃S: daha düşük/yüksek ölçüldü · Aynı numune",
        prompt: "Aynı klinker numunesinde Bogue ile hesaplanan faz miktarları ile XRD (Rietveld) sonuçları birbirini tutmuyor. Bu farkı doğru yorumlayan ifade hangisidir?",
        options: [
          {
            label: "A) Bogue, fazları saf bileşikler (stokiyometrik) varsayar; gerçek Alit/Belit içine Mg, Al, Fe, Na gibi iyonlar girer. Fark beklenir ve yönü çalışmadan çalışmaya değişebilir.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. Bogue bir hesaplamadır, ölçüm değildir; katı çözelti, serbest kireç ve çözünmeyen kalıntı düzeltmeleri hesabın belirsizliğini artırır. Literatürde sapmanın yönü çalışmadan çalışmaya değiştiği için tek yönlü düzeltme önerilmemelidir. Ayrıca katkı verebilir: XRD kalibrasyonu, numune hazırlama ve tercihli yönlenme. Ayırmak için: sertifikalı referans klinker (ör. NIST SRM) ile Bogue ve Rietveld sonuçlarının birlikte raporlanması istenebilir."
          },
          {
            label: "B) XRD sonucu her zaman yanlıştır, yalnızca Bogue'ya güvenilmelidir.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. XRD faz miktarını doğrudan ölçer; ancak o da kalibrasyon ve numune hazırlama belirsizliği taşır. İkisi birlikte değerlendirilmelidir."
          },
          {
            label: "C) Fark yalnızca laboratuvarın kalibrasyon hatasından kaynaklanır.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Kalibrasyon hatası bir nedendir ama farkın tek kaynağı değildir; Bogue'nun varsayımları tek başına sapma yaratır."
          }
        ]
      },
      {
        id: "case11",
        specimenIndex: 2,
        presetKey: "steel_slag_expansion",
        title: "Vaka 11 · Çelik Cürufu Katkılı Harçta Geç Dönem Genleşme & Tozlaşma",
        telemetry: "BOF Cürufu %15 · f-CaO: %3.4 · MgO: %4.8 · Yavaş Soğuma · Otoklav/Le Chatelier: > 12 mm",
        prompt: "Granüle yüksek fırın cürufu (YFC) yerine yavaş soğumuş BOF çelik cürufu öğütülerek çimentoya katıldı. Hem stok sahasında tozlaşma (dusting) hem de harç çubuklarında geç dönem çatlama gözlendi. Bulguyla en tutarlı açıklama nedir?",
        options: [
          {
            label: "A) Yavaş soğuma 400–500 °C'de β→γ-C₂S dönüşümüyle (yaklaşık %12 hacim artışı) tozlaşma yaratır; çözünmemiş f-CaO (+%98) ve periklaz f-MgO (kaynağa göre yaklaşık +%117–148) hidratasyonu hacim genleşmesi doğurur.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. YFC'nin aksine kristalli olan BOF çelik cürufu serbest kireç (+%98 hacim) ve serbest MgO (kaynağa göre yaklaşık +%117–148 hacim) içerir; doğrudan yüksek oranda katılmadan önce yaşlandırma/karbonatlaşma veya farinde kontrollü kullanım gerekir. (Not: çelik cürufu EN 197-1'de çimento ana bileşeni değildir.) Hangisinin ağır bastığı cürufun bileşimine ve yaşlandırma süresine bağlıdır. Ayırmak için: f-CaO/f-MgO analizi, otoklav testi ve XRD ile γ-C₂S taraması istenebilir."
          },
          {
            label: "B) Çelik cürufu %95 amorf cam içerdiği için aşırı hızlı etrenjit oluşturmuştur.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. %90+ amorf camlı olan malzeme suyla ani soğutulan YFC'dir (GGBFS); çelik cürufu yavaş soğuduğu için yoğun kristallidir."
          },
          {
            label: "C) Blaine inceliği düşük kaldığı için genleşme olmuştur; 5000 cm²/g'a öğütülmelidir.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Daha ince öğütme f-CaO/MgO hidratasyonunu hızlandırabilir ama toplam hacim genleşmesi riskini ortadan kaldırmaz."
          }
        ]
      },
      {
        id: "case12",
        specimenIndex: 0,
        presetKey: "fayalite_flux_clinker",
        title: "Vaka 12 · Farinde Demir Cevheri Yerine Demir Silikat (Bakır Cürufu) Kullanımı",
        telemetry: "Fayalit (Fe₂SiO₄) + Fe₃O₄ · Fe₂O₃: %56 · SiO₂: %31 · AM: 1.18 · 1440 °C f-CaO: %0.85",
        prompt: "Doğal hematit demir cevheri yerine bakır izabe kaynaklı demir silikat (fayalit cürufu) dozajlandı. Fırında 1440 °C'de düşük f-CaO ile kararlı pişme elde edildi; ancak farin değirmeni aşınması ve eser elementler izleniyor. Bu malzemenin temel mekanizması nedir?",
        options: [
          {
            label: "A) Düşük ergime sıcaklıklı fayalit ve amorf silikat camı sıvı faz oluşumunu hızlandırarak klinkerleşmeyi kolaylaştırır; Mohs ~7 sertliği nedeniyle değirmen aşınması ve eser Cu/Zn izlenmelidir.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. Bakır cürufundaki fayalit (Fe₂SiO₄) ve camsı matris akı (flux) etkisiyle pişirilebilirliği iyileştirir ve pişme sıcaklığını düşürebilir; ancak yüksek sertlik ile eser ağır metaller (priz ve erken dayanım etkisi dahil) giriş kontrolünde takip edilmelidir. Ayrıca katkı verebilir: farin inceliği, dozaj ve cürufun soğuma geçmişi (camsı/kristal). Ayırmak için: farin XRF/XRD, yakıt tüketimi ve eser element bilançosu istenebilir."
          },
          {
            label: "B) Fayalit doğrudan C₃S'ye dönüşerek kalker ihtiyacını yarıya indirir.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Demir silikat düşük CaO içerir; temel görevi Fe₂O₃ ve kısmen SiO₂ sağlayarak C₄AF ve 1450 °C sıvı fazını dengelemektir."
          },
          {
            label: "C) Demir silikat suyla tek başına yüksek dayanımlı alit üretir.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Fayalit ağırlıklı olarak farin düzelticisidir; tek başına alit oluşturmaz."
          }
        ]
      },
      {
        id: "case13",
        specimenIndex: 4,
        presetKey: "calcined_clay_kaolinite",
        title: "Vaka 13 · LC³ Kalsine Kil Seçiminde Kaolinit vs. İllit/Smektit Farkı",
        telemetry: "Kalsinasyon: 750 °C · Kil A: %55 Kaolinit · Kil B: %15 Kaolinit + %60 İllit/Smektit · Klinker %50",
        prompt: "İki farklı kil ocağı 750 °C'de kalsine edilerek LC³-50 (%50 klinker, %30 kalsine kil, %15 kalker, %5 alçı) harçları hazırlandı. Kil A 7 ve 28 günde çok daha yüksek dayanım verirken Kil B düşük aktivite ve yüksek su ihtiyacı gösterdi. Mineralojik sebep nedir?",
        options: [
          {
            label: "A) 1:1 yapılı kaolinitin 600–800 °C dehidroksilasyonu yüksek düzensizlikte amorf metakaolin üretirken, 2:1 yapılı illit/smektit kristal düzenini büyük ölçüde koruduğu için düşük puzolanik reaktivite verir.",
            correct: true,
            feedback: "Bulguyla en tutarlı açıklama bu. Fernandez, Martirena & Scrivener (2011) çalışmasının gösterdiği gibi 1:1 kaolinitin OH gruplarının kaybı çok yüksek Al-Si reaktivitesi yaratır; smektit ise yüksek su ihtiyacı ve sınırlı aktivite verir. Ayrıca katkı verebilir: kalsinasyon sıcaklığı ve süresi, kil inceliği ve kuvars gibi inert fazlar. Ayırmak için: TGA ile kaolinit tayini, R³ testi ve XRD istenebilir."
          },
          {
            label: "B) İllit ve smektit 750 °C'de tamamen kuvarsa dönüştüğü için inert kalmıştır.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. 2:1 killer 750 °C'de kuvarsa dönüşmez; tabakalı silikat iskeletleri kısmen korunduğu için çözünme hızları metakaoline göre çok düşüktür."
          },
          {
            label: "C) Kaolinit 1450 °C'de ergitilmediği sürece puzolanik tepkime vermez.",
            correct: false,
            feedback: "Bu seçenek bulguyla uyuşmuyor. Metakaolin yaklaşık 950–1000 °C üzerinde spinel tipi faza, daha yüksek sıcaklıkta müllit ve kristobalite dönüşerek puzolanik aktivitesini kaybeder; kalsinasyon aralığı yaklaşık 650–800 °C'dir."
          }
        ]
      }
    ],
    materials: {
      title: "Hammadde & Mineral Katkı Kütüphanesi (16)",
      subtitle: "Petrografi, SEM-BSE, kristal morfolojisi ve 3D parçacık morphing",
      morphBtn: "Paneli Gizle & 3D İncele",
      morphologyLabel: "Kristal & Tane Morfolojisi",
      opticsLabel: "Optik Mikroskopi / SEM-BSE",
      sizeLabel: "Tane Boyutu / Fiziksel",
      roleLabel: "Çimento Proses & Kalite Rolü",
      riskLabel: "Kritik Proses / Kalite Riski",
      refsLabel: "İlgili Literatür & Standartlar",
      activeBadge: "HAMMADDE • 3D"
    },
    METHODOLOGY: {
      title: "Bilimsel Metodoloji, Referanslar & Lisans",
      disclaimer: "Bu atlas; çimento mineralojisi, kalite değerlendirmesi ve akademik eğitim için geliştirilmiş yarı-ampirik bir görselleştirme ve simülasyon aracıdır. Dayanım, öğütme enerjisi ve genleşme değerleri tesis hammaddesi ve değirmen devresine bağlı olarak değişebilir; laboratuvar XRD/fiziksel testlerinin yerine değil, olası neden yorumlama desteği olarak kullanılmalıdır.",
      equations: [
        "LSF (Lea-Parker): 100 · CaO / (2.8 · SiO₂ + 1.18 · Al₂O₃ + 0.65 · Fe₂O₃)",
        "Bogue Etkin CaO (ASTM C150 Annex A1 uyarlaması): CaO_eff = CaO_toplam − f-CaO − 0.700 · max(0, SO₃ − 1.292 · Na₂Oeq)",
        "1450 °C Sıvı Faz (Lea & Parker): 3.00 · Al₂O₃ + 2.25 · Fe₂O₃ + min(MgO, 2.0) + Na₂Oeq (Optimum: %23–27)",
        "Ono Mikroskopisi: Alit boyutu ısıtma hızına, çift kırılma pişme sıcaklığına, Belit kenarı ve C₃A formu soğutma hızına bağlıdır."
      ],
      references: [
        { text: "ASTM C1356-07(2020) — Standard Test Method for Quantitative Determination of Phases in Portland Cement Clinker by Microscopical Point-Count Procedure", url: "https://standards.iteh.ai/catalog/standards/astm/8f311e07-6184-4a21-9da9-1633e3539c12/astm-c1356-07-2020" },
        { text: "EN 13263-1 — Silica fume for concrete: Definitions, requirements and conformity criteria", url: "https://standards.iteh.ai/catalog/standards/cen/503d9622-7c15-4d83-95c7-c6bbbdfc941a/en-13263-1-2005a1-2009" },
        { text: "P.E. Stutzman, J.S. Heckert, D.B. Tebbe & S. Leigh (2014) — Uncertainty in Bogue-calculated phase composition of hydraulic cements, Cement and Concrete Research 61–62, 40–48", url: "https://www.nist.gov/publications/uncertainty-bogue-calculated-phase-composition-hydraulic-cements" },
        { text: "P.E. Stutzman (2012) — Microscopy of Clinker and Hydraulic Cements, Reviews in Mineralogy & Geochemistry 74(1), 101–146 (doi:10.2138/rmg.2012.74.3)", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/101/140922/Microscopy-of-Clinker-and-Hydraulic-Cements" },
        { text: "NIST SP 260-195 — Certification of Standard Reference Material Clinkers (SEM-BSE & XRD Reference)", url: "https://www.nist.gov/system/files/documents/2019/05/14/sp260-195.pdf" },
        { text: "K. Scrivener, F. Martirena, S. Bishnoi & S. Maity (2018) — Calcined clay limestone cements (LC³), Cement and Concrete Research 114, 49–56 (doi:10.1016/j.cemconres.2017.08.017)", url: "https://infoscience.epfl.ch/entities/publication/c401bbef-6490-4e05-aa20-39ebce08b198" },
        { text: "R. Fernandez, F. Martirena & K.L. Scrivener (2011) — The origin of the pozzolanic activity of calcined clay minerals, Cement and Concrete Research 41, 113–122 (doi:10.1016/j.cemconres.2010.09.013)", url: "https://infoscience.epfl.ch/entities/publication/6af66905-b4a9-4a29-9e0a-a9de0575e4f8" },
        { text: "R. Snellings, G. Mertens & J. Elsen (2012) — Supplementary Cementitious Materials, Reviews in Mineralogy & Geochemistry 74(1), 211–278 (doi:10.2138/rmg.2012.74.6)", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/211/140929/Supplementary-Cementitious-Materials" },
        { text: "P.C. Hewlett & M. Liska (Ed.) (2019) — Lea's Chemistry of Cement and Concrete (5th Ed.), Elsevier", url: "https://shop.elsevier.com/books/leas-chemistry-of-cement-and-concrete/hewlett/978-0-08-100773-0" },
        { text: "H.F.W. Taylor (1997) — Cement Chemistry (2nd Ed.), Thomas Telford", url: "https://www.emerald.com/books/book/18837/Cement-chemistry" },
        { text: "K. Scrivener, R. Snellings & B. Lothenbach (2016) — A Practical Guide to Microstructural Analysis of Cementitious Materials, CRC Press", url: "https://www.routledge.com/A-Practical-Guide-to-Microstructural-Analysis-of-Cementitious-Materials/Scrivener-Snellings-Lothenbach/p/book/9781138747234" },
        { text: "D.H. Campbell (1999) — Microscopical Examination and Interpretation of Portland Cement and Clinker (PCA SP030)", url: "https://www.semanticscholar.org/paper/Microscopical-examination-and-interpretation-of-and-Campbell/4e588abbf3044f6d3e57d556561ed7f8bf96ba18" },
        { text: "M. Böhm & K. Lipus (2015, VDZ) — Alite decomposition & clinker cooling petrography", url: "https://www.vdz-online.de/fileadmin/wissensportal/publikationen/chemie_und_mineralogie/Boehm_Lipus_2015.pdf" },
        { text: "FHWA-HRT-04-150 — Petrographic Methods of Examining Hardened Concrete: A Petrographic Manual", url: "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/04150/04150.pdf" }
      ],
      credit: "Orijinal 3D WebGL parçacık/morphing motoru: iamtechartist/human-cell-visualizer (MIT Lisansı). Çimento mineralojisi, 16 hammadde kütüphanesi, Ono mikroskopisi ve proses motoru: akaslan/clinker-mineralogy-atlas."
    }
  },

  en: {
    brand: {
      name: "Clinker & Cement Mineralogy Atlas",
      edition: "Microstructure · Phase · Ono Microscopy",
      centerTag: "Microstructure ⇄ Burning Conditions ⇄ Cement Performance",
      loaderTitle: "Preparing the Mineralogy Atlas",
      loaderSub: "Building 108,000-particle crystal & phase field"
    },
    status: {
      live: "Simulation live",
      paused: "Motion paused",
      anatomy: "Microstructure callouts active",
      ono: "2D Ono Section View",
      morphing: "Phase morphing in progress",
      activeMotion: "Crystal field motion active",
      suspendedMotion: "Crystal motion suspended",
      customSpecimen: "Custom Simulated Clinker"
    },
    controls: {
      view3D: "3D Particles",
      viewOno: "2D Ono Section",
      explode: "Expand Phases",
      materials: "Raw Materials & SCMs",
      simulator: "Microstructure Simulator",
      academy: "Case Academy",
      methodology: "Methodology & Refs",
      brightnessTip: "Brightness & glow",
      brightnessLabel: "Brightness",
      brightnessReset: "Reset",
      soundOnTip: "Mute micro sounds",
      soundOffTip: "Micro sound effects (off)",
      exportTip: "Download image",
      exportHead: "Download image",
      exportSizeLabel: "Size",
      exportSizes: { standard: "Standard · 1920 px", high: "High · 3840 px", print: "Print · A4 300 dpi" },
      exportModeLabel: "Colours",
      exportModes: { screen: "Screen (dark)", print: "Print (light paper)" },
      exportCaptionLabel: "Caption band",
      exportRun: "Download PNG",
      exportBusy: "Preparing…",
      exportDone: "Downloaded",
      exportWait: "Try again when the transition ends.",
      exportFail: "This size could not be produced on this device; try a smaller size.",
      exportKicker: "Clinker & Cement Mineralogy Atlas",
      exportDisclaimer: "Model image, not a real specimen. Semi-empirical educational tool.",
      driftTip: "Ambient rotation",
      pauseTip: "Pause motion",
      resumeTip: "Resume motion",
      anatomyPauseTip: "Paused by inspection",
      resetTip: "Reset camera view",
      anatomyTip: "Microstructure callouts",
      anatomyCloseTip: "Close callouts",
      infoExpand: "Expand microstructure details",
      infoCollapse: "Collapse info panel",
      prevTip: "Previous specimen",
      nextTip: "Next specimen",
      selectedLabel: "Selected Specimen",
      hint: "Drag: orbit · Scroll: zoom<br />← →: morph · M: Ono · E: explode · Space: pause"
    },
    info: {
      phaseFilterTitle: "Phase Isolation (Click)",
      morphologyLabel: "Ono Habit",
      processLabel: "Process Trace",
      qualityLabel: "Plant Impact",
      phaseShareLabel: "Phase Composition",
      allPhases: "All"
    },
    ono: {
      sliceLabel: "Section Depth (Z)",
      scaleText: "50 µm (HF-Vapor / Nital Etched)",
      legendTitle: "Reflected-Light Etch Key",
      legendItemsHydrated: [
        { name: "Clinker core", color: "#b8a385", note: "Light tan-brown unreacted grains" },
        { name: "C-S-H gel", color: "#668a9e", note: "Blue-grey fine matrix" },
        { name: "Ettringite (AFt)", color: "#c7e6f5", note: "Pale blue needles" },
        { name: "Portlandite", color: "#dbcc99", note: "Beige hexagonal plates" },
        { name: "Sulfate / SCM", color: "#c27a47", note: "Orange-brown grains" },
        { name: "Capillary pores", color: "#12151d", note: "Dark resin-filled voids" }
      ],
      legendItems: [
        { name: "Alite (C₃S)", color: "#7690a8", note: "Tan/blue euhedral hexagons" },
        { name: "Belite (C₂S)", color: "#a37038", note: "Amber twin-striated ovoids" },
        { name: "Aluminate (C₃A)", color: "#524d57", note: "Medium-dark interstitial laths" },
        { name: "Ferrite (C₄AF)", color: "#e0e5f0", note: "Bright high-reflectance matrix" },
        { name: "Free CaO", color: "#d98547", note: "Iridescent amber spheroids" },
        { name: "Periclase (MgO)", color: "#c2adb8", note: "Pale pink-grey relief" },
        { name: "Pores", color: "#12151d", note: "Dark resin-filled voids" }
      ]
    },
    SPECIMENS: [
      {
        tag: "Model Specimen • 01 / Reference",
        title: "Ideal Portland Clinker",
        subtitle: "CEM I 42.5 R · Optimized Kiln & Rapid Quench",
        copy: "Reference clinker burned at 1450 °C (LSF 96, SM 2.45, AM 1.55) and quenched rapidly on the grate cooler. Sharp 24 µm pseudo-hexagonal Alite (C₃S) drives early strength while finely divided C₃A/C₄AF interstitials ensure balanced setting and easy grinding.",
        morphology: "24 µm euhedral Alite, isolated striated β-Belite, micro-crystalline C₃A/C₄AF, < 0.9% dispersed f-CaO",
        process: "Fast preheating (>30 °C/min), optimal liquid phase (~25.2%), oxidizing burn (>2% O₂), rapid grate quench",
        quality: "2d 27–30 MPa, 28d >56 MPa, low finish grinding (~32 kWh/t), Le Chatelier < 1.5 mm",
        accent: "rgba(56, 189, 248, 0.96)",
        accentSoft: "rgba(56, 189, 248, 0.16)"
      },
      {
        tag: "Model Specimen • 02 / Process Deviation",
        title: "Overburned & Slow-Cooled",
        subtitle: "1505 °C Long Burning Zone · Hard Grinding & Slump Loss",
        copy: "Excessive flame temperature and slow preheating coalesce Alite into giant 55–65 µm crystals. Slow initial cooling resorbs Alite rims back into secondary Belite + Free CaO and crystallizes coarse prismatic C₃A laths.",
        morphology: "58 µm giant Alite with resorbed rims, ragged-edge Belite, coarse prismatic C₃A laths, low porosity (11%)",
        process: "Long 1505 °C burning zone, slow heating rate and slow initial cooling (<15 °C/min)",
        quality: "+8–11 kWh/t mill energy penalty, -4 MPa early strength drop, rapid concrete slump loss",
        accent: "rgba(251, 146, 60, 0.96)",
        accentSoft: "rgba(251, 146, 60, 0.16)"
      },
      {
        tag: "Model Specimen • 03 / Raw Mix & Burn",
        title: "Coarse Raw Meal / Underburned",
        subtitle: "High 90 µm Residue · Belite & Free CaO Nests",
        copy: "Coarse quartz (>45 µm) and coarse calcite (>125 µm) in the raw meal fail to assimilate in the burning zone, leaving grape-like Belite nests and tightly clustered Free CaO pockets that trigger severe Le Chatelier expansion.",
        morphology: "Tightly nested Belite clusters, dense Free CaO nests (3.1%), sparse fine Alite, high open porosity (24%)",
        process: "High 90/200 µm raw meal sieve residue, low burning temperature (1395 °C) or poor mix homogenization",
        quality: "Le Chatelier > 10 mm soundness failure hazard, dusty clinker, low 2d and 28d strength",
        accent: "rgba(244, 63, 94, 0.96)",
        accentSoft: "rgba(244, 63, 94, 0.16)"
      },
      {
        tag: "Model Specimen • 04 / Hydration",
        title: "Hydration Evolution",
        subtitle: "C-S-H Gel · Ettringite (AFt) · Portlandite Plates",
        copy: "Upon mixing with water, C₃A reacts with dissolved sulfate to weave protective Ettringite (AFt) needles. Alite rapidly hydrates into inner/outer fibrous C-S-H gel bridging particles while hexagonal Portlandite Ca(OH)₂ fills capillary pores.",
        morphology: "Shrinking C₃S/C₂S cores, fibrillar C-S-H gel network, radiating AFt needles, hexagonal Ca(OH)₂ plates",
        process: "Sulfate optimization: undersulfation risks flash set; overheated finish mills (>115 °C) dehydrate gypsum causing false set",
        quality: "Ettringite controls early rheology; C-S-H density governs compressive strength and impermeability",
        accent: "rgba(45, 212, 191, 0.96)",
        accentSoft: "rgba(45, 212, 191, 0.16)"
      },
      {
        tag: "Model Specimen • 05 / Low-Carbon",
        title: "Low-Carbon Pozzolanic / LC³",
        subtitle: "40% SCM (Calcined Clay · Slag · Fly Ash) Matrix",
        copy: "Next-generation blended cement reducing clinker content toward 55–60% using metakaolin clay, slag, and fly ash. Weak Portlandite plates are pozzolanically consumed into dense secondary C-(A)-S-H and carboaluminates.",
        morphology: "Fly-ash cenospheres, angular slag, metakaolin platelets, etched Ca(OH)₂ remnants, dense secondary C-A-S-H",
        process: "Filler nucleation boosts early clinker reaction; pozzolanic reaction later segments capillary pores",
        quality: "Roughly 30–40% lower CO₂ per tonne of cement vs. OPC (LC³ literature), superior chloride/sulfate resistance, strong 28–90d strength",
        accent: "rgba(52, 211, 153, 0.96)",
        accentSoft: "rgba(52, 211, 153, 0.16)"
      }
    ],
    ANNOTATIONS: [
      [
        {
          region: 0, hint: [4.2, 6.4, 3.8], side: "right", lane: 0,
          title: "Alite (C₃S) Crystal", badge: "24 µm · Pseudo-Hexagonal",
          copy: "Sharp-edged hexagonal prismatic Alite crystals indicate rapid heating and optimal burning.",
          processLink: "Efficient calciner & short intense burning zone"
        },
        {
          region: 1, hint: [-5.8, 3.2, 4.0], side: "left", lane: 0,
          title: "Twin-Striated β-Belite", badge: "Rounded · Cross-Lamellae",
          copy: "Ovoid Belite grains showing intersecting twin lamellae; dispersed distribution confirms well-ground homogeneous raw meal.",
          processLink: "28+ day late strength contribution & low heat of hydration"
        },
        {
          region: 2, hint: [7.6, -1.8, -2.6], side: "right", lane: 1,
          title: "Fine Interstitial C₃A", badge: "Micro-Crystalline Matrix",
          copy: "Rapid grate cooling suppresses coarse prismatic lath growth, preserving finely divided cubic/orthorhombic C₃A.",
          processLink: "Balanced Ettringite formation & predictable workability"
        },
        {
          region: 3, hint: [-7.4, -4.5, 2.5], side: "left", lane: 1,
          title: "Ferrite Phase (C₄AF)", badge: "High Reflectance · Flux",
          copy: "Forms the 1450 °C melt (~23–27%) enabling Alite formation and stable rotary kiln refractory coating.",
          processLink: "Alumina modulus (AM) controls kiln coating & burnability"
        },
        {
          region: 4, hint: [3.2, -9.2, 4.1], side: "right", lane: 2,
          title: "Dispersed Free CaO", badge: "< 0.9% Safe Limit",
          copy: "Isolated fine lime spheroids confirming complete assimilation without excessive overburning.",
          processLink: "Guarantees Le Chatelier soundness (< 1.5 mm)"
        },
        {
          region: 5, hint: [-4.1, -9.8, -3.5], side: "left", lane: 2,
          title: "Optimal Open Porosity", badge: "16–18% Grindable Voids",
          copy: "Balanced inter-crystalline micro-pores aid crack propagation in ball and vertical roller mills.",
          processLink: "Mill specific energy (~32 kWh/t)"
        }
      ],
      [
        {
          region: 0, hint: [5.5, 5.8, 3.0], side: "right", lane: 0,
          title: "Giant Coalesced Alite", badge: "58 µm · Overburning Signature",
          copy: "Prolonged peak temperature coalesces Alite into giant crystals, reducing early reactivity and increasing fracture toughness.",
          processLink: "Primary root cause of +8–11 kWh/t mill energy spikes"
        },
        {
          region: 0, hint: [-4.8, 7.2, 2.8], side: "left", lane: 0,
          title: "Resorbed Alite Border", badge: "C₃S → Secondary C₂S + f-CaO",
          copy: "Slow cooling below 1250 °C corrodes Alite margins back into secondary Belite and free lime.",
          processLink: "Causes -4 MPa loss in 2-day mortar strength"
        },
        {
          region: 1, hint: [-7.2, -1.6, 3.5], side: "left", lane: 1,
          title: "Ragged-Rim Belite", badge: "Slow-Cooling Fingerprint",
          copy: "Loss of smooth rounded Belite contours into jagged fringes exposes inadequate primary grate quenching.",
          processLink: "Inspect cooler 1st compartment airflow & bed depth"
        },
        {
          region: 2, hint: [7.8, -2.5, -2.2], side: "right", lane: 1,
          title: "Prismatic C₃A Laths", badge: "Flash-Set & Water Demand",
          copy: "Elongated C₃A blades crystallized from slow cooling react violently before sulfate ions can shield them.",
          processLink: "Triggers rapid slump loss in ready-mix concrete"
        },
        {
          region: 3, hint: [2.8, -8.8, 3.6], side: "right", lane: 2,
          title: "Densified Ferrite Matrix", badge: "Dense Hard Matrix",
          copy: "Fluid melt fills inter-granular pores during prolonged heating, creating tough, abrasion-resistant nodules.",
          processLink: "Reduces finish mill throughput"
        },
        {
          region: 5, hint: [-4.2, -9.2, -3.2], side: "left", lane: 2,
          title: "Collapsed Porosity (11%)", badge: "Hard-to-Grind Nodule",
          copy: "Closed pores deny stress concentrators inside the mill, driving high specific power consumption.",
          processLink: "Shorten burner flame & lower burning zone peak"
        }
      ],
      [
        {
          region: 1, hint: [-9.0, 4.5, 2.5], side: "left", lane: 0,
          title: "Nested Belite Cluster", badge: "Coarse Quartz (>45 µm) Relic",
          copy: "Grape-like clusters of tightly packed Belite mark undissolved coarse silica/quartz grains from raw meal.",
          processLink: "Tighten raw mill separator to lower 90 µm sieve residue"
        },
        {
          region: 4, hint: [9.2, 5.0, -3.5], side: "right", lane: 0,
          title: "Free CaO Nest", badge: "3.1% Clustered Lime",
          copy: "Dense islands of uncombined CaO left by coarse calcite expand ~2× upon delayed hydration to Ca(OH)₂.",
          processLink: "Critical Le Chatelier > 10 mm soundness failure"
        },
        {
          region: 0, hint: [2.5, 6.8, 4.2], side: "right", lane: 1,
          title: "Underdeveloped Alite", badge: "Low Burn / Small Crystals",
          copy: "At 1395 °C insufficient thermal energy prevents C₂S + f-CaO conversion, yielding sparse small Alite.",
          processLink: "Increase kiln/calciner thermal input & check coating"
        },
        {
          region: 2, hint: [-5.5, -5.2, 3.8], side: "left", lane: 1,
          title: "Poorly Wetted Interstitial Phase", badge: "High SM / Low Melt Volume",
          copy: "High silica modulus and low burn temperature restrict liquid-phase transport across grain boundaries.",
          processLink: "Review raw mix SM target or iron ore corrective dosing"
        },
        {
          region: 4, hint: [-10.5, -3.0, 4.0], side: "left", lane: 2,
          title: "Periclase (MgO) Crystals", badge: "Octahedral Late Expansion",
          copy: "Uncombined octahedral MgO slowly hydrates over months, causing delayed soundness distress if >5%.",
          processLink: "Enforce EN 197-1 5.0% MgO cap & rapid quench"
        },
        {
          region: 5, hint: [4.0, -9.2, -2.5], side: "right", lane: 2,
          title: "High Open Porosity (24%)", badge: "Dusty Underburned Clinker",
          copy: "Weakly sintered clinker grinds easily but creates excessive kiln dust recycling and low mortar strength.",
          processLink: "Improve raw mix fineness & homogenization silo blending"
        }
      ],
      [
        {
          region: 0, hint: [-4.5, 4.2, 2.0], side: "left", lane: 0,
          title: "Unreacted Clinker Core", badge: "Residual C₃S / C₂S",
          copy: "Anhydrous clinker core encased inside inner-product C-S-H continues slow diffusion hydration over months.",
          processLink: "Cement Blaine fineness controls early core consumption"
        },
        {
          region: 1, hint: [5.5, 5.0, 3.0], side: "right", lane: 0,
          title: "Fibrous C-S-H Network", badge: "Primary Strength Binder",
          copy: "Amorphous fibrillar calcium silicate hydrate tendrils bridge neighboring grains to lock mechanical strength.",
          processLink: "Lower water-to-cement ratio densifies C-S-H packing"
        },
        {
          region: 2, hint: [7.2, -1.5, -2.5], side: "right", lane: 1,
          title: "Ettringite (AFt) Needles", badge: "C₃A + Sulfate Shield",
          copy: "Radiating AFt needle mats passivate C₃A surfaces to prevent flash set and preserve concrete workability.",
          processLink: "Optimize total cement SO₃ & soluble sulfate rate"
        },
        {
          region: 3, hint: [-6.8, -3.5, 3.5], side: "left", lane: 1,
          title: "Portlandite Ca(OH)₂ Plates", badge: "Hexagonal Pore Crystals",
          copy: "Euhedral hexagonal plates growing inside capillary pores maintain alkaline steel passivation (pH ~12.5).",
          processLink: "Vulnerable to leaching/acid — consumed by SCMs"
        },
        {
          region: 4, hint: [3.2, -8.5, 2.8], side: "right", lane: 2,
          title: "Sulfate / Gypsum Reserve", badge: "Soluble SO₄²⁻ Buffer",
          copy: "Mill exit temperatures >115 °C dehydrate gypsum into hemihydrate, causing premature false-set stiffening.",
          processLink: "Control finish mill internal water spray & exit temperature"
        },
        {
          region: 5, hint: [-3.8, -9.0, -3.0], side: "left", lane: 2,
          title: "Capillary Ion Transport", badge: "Ca²⁺ · OH⁻ · SO₄²⁻ Flow",
          copy: "Aqueous ion pathways remain open early on until secondary hydrates segment and seal the capillary network.",
          processLink: "Governs 28-day permeability & freeze-thaw durability"
        }
      ],
      [
        {
          region: 4, hint: [6.8, 5.2, 3.0], side: "right", lane: 0,
          title: "SCM Pozzolan Grains", badge: "Calcined Clay · Slag · Fly Ash",
          copy: "Fly-ash cenospheres, angular slag shards, and metakaolin platelets provide high-area nucleation sites.",
          processLink: "Cuts clinker content toward 55% (~30–40% lower CO₂)"
        },
        {
          region: 1, hint: [-6.0, 4.8, 2.8], side: "left", lane: 0,
          title: "Secondary C-(A)-S-H Gel", badge: "Dense Al-Enriched Matrix",
          copy: "Pozzolanic silica and alumina convert soluble calcium into low-Ca/Si, dense binding gel.",
          processLink: "Increases chloride-ion binding capacity in marine structures"
        },
        {
          region: 3, hint: [-7.5, -2.5, 3.2], side: "left", lane: 1,
          title: "Consumed Portlandite", badge: "Etched Ca(OH)₂ Remnants",
          copy: "Weak hexagonal Ca(OH)₂ crystals are progressively corroded and transformed into load-bearing hydrates.",
          processLink: "Boosts sulfate attack & ASR mitigation"
        },
        {
          region: 2, hint: [7.5, -3.2, -2.2], side: "right", lane: 1,
          title: "Carboaluminates & AFt", badge: "LC³ Clay-Limestone Synergy",
          copy: "Metakaolin alumina reacts with fine limestone and Portlandite to form space-filling carboaluminates.",
          processLink: "Core LC³ limestone-calcined-clay reaction pathway"
        },
        {
          region: 0, hint: [1.5, -8.5, 3.2], side: "right", lane: 2,
          title: "Clinker Core (Nucleated)", badge: "Accelerated Hydration",
          copy: "Filler surface area accelerates early hydration of the reduced clinker fraction to preserve 2d/7d targets.",
          processLink: "Pair fine clinker grinding with tailored sulfate balance"
        },
        {
          region: 5, hint: [-4.2, -8.8, -3.2], side: "left", lane: 2,
          title: "Depercolated Capillaries", badge: "Ultra-Low Permeability",
          copy: "Disconnected micro-capillaries block aggressive water, sulfate, and chloride ingress.",
          processLink: "Long-life low-carbon concrete infrastructure"
        }
      ]
    ],
    PHASE_GROUPS: {
      clinker: [
        { id: 0, code: "C₃S", name: "Alite (C₃S)", color: "#38bdf8", desc: "Pseudo-hexagonal early strength phase" },
        { id: 1, code: "C₂S", name: "Belite (C₂S)", color: "#f59e0b", desc: "Twin-striated late strength phase" },
        { id: 2, code: "C₃A", name: "Aluminate (C₃A)", color: "#a855f7", desc: "Setting & rheology interstitial phase" },
        { id: 3, code: "C₄AF", name: "Ferrite (C₄AF)", color: "#94a3b8", desc: "1450 °C liquid phase & coating matrix" },
        { id: 4, code: "f-CaO", name: "f-CaO & MgO", color: "#ef4444", desc: "Red: free lime · pale pink: periclase (MgO) — soundness / burnability indicator" },
        { id: 5, code: "Pores", name: "Pores", color: "#2dd4bf", desc: "Grindability micro-pore network" }
      ],
      hydration: [
        { id: 0, code: "Clinker", name: "Clinker Core", color: "#f59e0b", desc: "Unreacted C₃S / C₂S grain cores" },
        { id: 1, code: "C-S-H", name: "C-S-H Gel", color: "#14b8a6", desc: "Strength-building fibrillar binder" },
        { id: 2, code: "AFt", name: "Ettringite (AFt)", color: "#7dd3fc", desc: "Acicular setting-control needles" },
        { id: 3, code: "Ca(OH)₂", name: "Portlandite", color: "#fde047", desc: "Hexagonal calcium hydroxide plates" },
        { id: 4, code: "SCM/SO₄", name: "SCM / Sulfate", color: "#c084fc", desc: "Pozzolan grains / sulfate reserve" },
        { id: 5, code: "Capillary", name: "Capillary Pore", color: "#3b82f6", desc: "Ion transport pore channels" }
      ],
      scm: [
        { id: 0, code: "Clinker", name: "Clinker Core", color: "#f59e0b", desc: "Unreacted C₃S / C₂S grain cores" },
        { id: 1, code: "C-S-H", name: "C-S-H Gel", color: "#14b8a6", desc: "Strength-building fibrillar binder" },
        { id: 2, code: "AFt", name: "Ettringite (AFt)", color: "#7dd3fc", desc: "Acicular setting-control needles" },
        { id: 3, code: "Ca(OH)₂", name: "Portlandite", color: "#fde047", desc: "Hexagonal calcium hydroxide plates (consumed by SCMs)" },
        { id: 4, code: "SCM", name: "SCM", color: "linear-gradient(90deg,#fb923c,#a855f7,#34d399)", desc: "Orange: fly ash · purple: slag · green: calcined clay" },
        { id: 5, code: "Capillary", name: "Capillary Pore", color: "#3b82f6", desc: "Ion transport pore channels" }
      ]
    },
    simulator: {
      title: "Clinker Chemistry → Microstructure & Quality Prediction",
      subtitle: "Bogue + Ono microstructure + semi-empirical quality estimates",
      basisLabel: "Calculation Basis",
      basisClinker: "Clinker",
      basisCement: "Cement (ASTM)",
      basisHint: "Clinker: SO₃ is treated as alkali-bound. Cement: ASTM C150 Annex A1, all SO₃ as gypsum (−2.852·SO₃).",
      tabModuli: "Moduli (LSF · SM · AM)",
      tabOxides: "XRF Oxides %",
      presetsLabel: "Preset Scenarios",
      presets: {
        cem1_ideal: "CEM I Ideal",
        overburned_slow_cool: "Overburned + Slow Cool",
        coarse_raw_meal: "Coarse Meal / High f-CaO",
        sr_low_c3a: "Sulfate-Resistant (SR)",
        high_alkali_flash: "High Alkali / Flash Set",
        astm_type1: "ASTM Type I (General)",
        astm_type2: "ASTM Type II (Moderate Sulfate)",
        astm_type3: "ASTM Type III (High Early Strength)",
        astm_type4: "ASTM Type IV (Low Heat)",
        astm_type5: "ASTM Type V (High Sulfate Resistance)",
        en_cem1_sr3: "EN 197-1 CEM I-SR3",
        false_set_hot_mill: "Hot Mill / False Set",
        reducing_kiln: "Reducing Kiln Atmosphere",
        high_liquid_ring: "High Melt / Ring Risk",
        lc3_green: "LC³ Low-Carbon",
        steel_slag_expansion: "Steel Slag (f-CaO / MgO Risk)",
        fayalite_flux_clinker: "Fayalite / Copper Slag Flux",
        calcined_clay_kaolinite: "Kaolinitic Calcined Clay (LC³)"
      },
      chemSection: "Clinker Chemistry",
      processSection: "Kiln & Cooler Regime",
      hydrationSection: "Hydration & Low-Carbon Cement",
      fields: {
        lsf: "LSF (Lime Saturation)",
        sm: "SM (Silica Modulus)",
        am: "AM (Alumina Modulus)",
        cao: "Total CaO (%)",
        sio2: "SiO₂ (%)",
        al2o3: "Al₂O₃ (%)",
        fe2o3: "Fe₂O₃ (%)",
        freeCaO: "Free CaO (%)",
        mgo: "MgO (%)",
        so3: "Clinker SO₃ (%)",
        na2oeq: "Alkali Eq. Na₂Oeq (%)",
        heatingRate: "Heating Rate",
        burningTemp: "Burning Zone Temp (°C)",
        coolingRate: "Clinker Cooling Rate",
        reducingLevel: "Reducing Kiln CO",
        rawMealCoarseness: "Raw Meal >90/200 µm",
        hydrationStage: "Hydration Age (0 → 28d)",
        sulfateBalance: "Gypsum / Sulfate Balance",
        scmPercent: "SCM Replacement (%)"
      },
      sulfateOptions: {
        optimal: "Optimal (Balanced AFt)",
        undersulfated: "Undersulfated (Flash Set)",
        dehydrated_hemihydrate: "Dehydrated Gypsum (False Set)"
      },
      hydStageText: [
        "Dry Clinker (0 min)",
        "15 Minutes (Initial Wetting)",
        "4 Hours (Initial Set)",
        "24 Hours (Early Hardening)",
        "28 Days (Mature Matrix)"
      ],
      applyBtn: "Generate & Morph 3D",
      hideBtn: "Hide Panel & Inspect 3D",
      kpiSection: "Live Mineralogy & Quality Estimates",
      kpiDisclaimer: "Semi-empirical trend model (Bogue + Lea-Parker + Ono); real plant issues often involve multiple concurrent causes.",
      kpiNote: "Values are semi-empirical model estimates (approximate bands), not measurements or guarantees.",
      kpis: {
        c3s: "Alite (C₃S)",
        c2s: "Belite (C₂S)",
        c3a: "Aluminate (C₃A)",
        c4af: "Ferrite (C₄AF)",
        liquid: "1450°C Melt",
        aliteUm: "Alite Size",
        str2d: "2d Strength",
        str28d: "28d Strength",
        grind: "Grind Energy",
        soundness: "Le Chatelier",
        setting: "Setting Behavior",
        co2: "Specific CO₂ (estimated)"
      },
      settingLabels: {
        normal: "Normal (~120–180 min)",
        flash_set_risk: "Flash Set Risk!",
        false_set_risk: "False Set Risk!",
        retarded: "Retarded Set"
      },
      alerts: {
        OPTIMAL_CLINKER: "Chemistry, melt phase & quench appear balanced — near reference clinker window.",
        HIGH_FREE_CAO: "Free CaO looks high (about {fcao}%). The model suggests Le Chatelier expansion may approach or exceed the limit (roughly {lch} mm). Check burn, raw meal fineness and mix homogeneity together.",
        MODERATE_FREE_CAO: "Free CaO is moderately elevated (about {fcao}%) — monitor burner heat input, calcite coarseness & raw-mix stability.",
        LOW_LIQUID: "Low 1450 °C melt (~{liq}%) — harder burning and unstable kiln coating tendency.",
        HIGH_LIQUID: "Elevated 1450 °C melt (~{liq}%) — higher risk of kiln rings, snowman formation & refractory wear.",
        COARSE_ALITE: "Coarse Alite tendency (~{size} µm) — higher mill energy (~{kwh} kWh/t) likely; verify alongside mill circuit & porosity.",
        SLOW_COOLING: "Slow-cooling signature — C₃S resorption & prismatic C₃A ({c3a}%) may raise slump-loss risk.",
        REDUCING_ATMOSPHERE: "Reducing CO atmosphere (~{co}%) — Fe³⁺ → Fe²⁺ reduction can decompose Alite and hurt strength; check combustion air.",
        FLASH_SET: "Low soluble sulfate or prismatic C₃A — elevated flash-set probability; evaluate sulfate form, alkalis & admixtures together.",
        FALSE_SET: "High finish mill temperature (>115 °C) — dehydrated gypsum raises false-set probability; verify mill temp & sulfate phases.",
        COARSE_RAW_MEAL: "High >90/200 µm raw meal residue — Belite & Free CaO clustering tendency; inspect classifier & mix grindability.",
        MODERATE_MGO: "MgO {mgo}%: above roughly 2% it does not enter the clinker liquid and crystallises as periclase; watch for late expansion (autoclave). EN 197-1 clinker limit is 5.0%.",
        HIGH_MGO: "MgO {mgo}% exceeds the EN 197-1 clinker limit (5.0%)! Late periclase hydration causes autoclave expansion (ASTM C150 limit 6.0%; autoclave ≤ 0.80%)."
      }
    },
    academy: {
      title: "Case Academy",
      subtitle: "Inspect shift telemetry in 3D & 2D Ono Microscope and evaluate the dominant likely cause",
      scoreLabel: "Solved Cases",
      telemetryTitle: "Lab & Process Telemetry",
      inspectHint: "Use the top bar to toggle 2D Ono Section or Expand Phases while inspecting crystal habits.",
      correctBadge: "Best-Fit Explanation Selected",
      wrongBadge: "Re-evaluate",
      nextCase: "Next Case →"
    },
    ACADEMY_CASES: [
      {
        id: "case1",
        specimenIndex: 1,
        presetKey: "overburned_slow_cool",
        title: "Case 01 · Early Strength Drop & Mill Energy Spike",
        telemetry: "LSF: 95.5 · f-CaO: 0.5% · Blaine: 3500 cm²/g · 2d Strength: -4.1 MPa · Mill: +9 kWh/t",
        prompt: "Despite ultra-low free lime (0.5%), 2-day strength dropped 4 MPa and finish mill power jumped to 41 kWh/t. 2D Ono reveals giant 58 µm Alite with corroded rims. What is the dominant likely cause and priority action?",
        options: [
          {
            label: "A) Overburning + slow cooling: shorten the flame / trim fuel and increase the 1st cooler compartment cooling air.",
            correct: true,
            feedback: "This is the best fit for the findings. Ultra-low f-CaO often misleads operators into thinking burning is 'great', while 1505 °C tends to grow coarse 58 µm Alite and slow cooling resorbs Alite rims, hurting 2-day strength. (Always verify in the plant alongside cement PSD/Blaine and XRD.) Other contributors: low porosity, clinker alkali-sulfate balance and the mill circuit. To separate them: Alite size by microscopy/XRD, mill PSD and Blaine comparison."
          },
          {
            label: "B) Raw meal is under-limed: push LSF from 96 to 102 and raise burning temperature further.",
            correct: false,
            feedback: "This option does not fit the findings. Raising LSF to 102 and heating harder worsens grinding energy and increases free lime."
          },
          {
            label: "C) Gypsum starvation: add 2% extra natural gypsum.",
            correct: false,
            feedback: "This option does not fit the findings. The main driver here is crystal size and low porosity (11%) reducing grindability and Alite surface reactivity, rather than sulfate setting control."
          }
        ]
      },
      {
        id: "case2",
        specimenIndex: 2,
        presetKey: "coarse_raw_meal",
        title: "Case 02 · Normal LSF Yet Le Chatelier > 11 mm!",
        telemetry: "LSF: 93.0 · f-CaO: 3.1% · >90 µm Residue: 18.5% · Le Chatelier: 11.4 mm (FAIL)",
        prompt: "LSF is a mild 93.0, yet free lime hits 3.1% with tight Belite nests and free lime islands in microscopy. Which priority action addresses this pattern?",
        options: [
          {
            label: "A) Grind cement finer to 4500 cm²/g Blaine.",
            correct: false,
            feedback: "This option does not fit the findings. Finer cement grinding does not eliminate clustered free lime expansion risk and only raises mill energy."
          },
          {
            label: "B) Tighten the raw mill classifier to cut coarse >90 µm quartz and >200 µm calcite.",
            correct: true,
            feedback: "This is the best fit for the findings. Coarse quartz tends to form Belite nests and coarse calcite tends to leave free lime islands. Improving raw meal fineness saves fuel and lowers expansion risk without overheating the kiln. (Also verify homogenizing silo drift and flame profile.) Other contributors: blend homogeneity, flame profile and short residence time. To separate them: raw meal 90/200 µm sieve residue, free lime and clinker microscopy."
          },
          {
            label: "C) Slow down cooler grates by 50%.",
            correct: false,
            feedback: "This option does not fit the findings. Slower cooling promotes C₃S → C₂S + free lime decomposition, worsening the problem."
          }
        ]
      },
      {
        id: "case3",
        specimenIndex: 3,
        presetKey: "high_alkali_flash",
        title: "Case 03 · Rapid Concrete Slump Loss in Transit",
        telemetry: "AM: 2.20 · Na₂Oeq: 1.25% · Clinker SO₃: 0.40% · Slow cooling · Vicat initial set: 25 min!",
        prompt: "Concrete stiffens rapidly in transit mixers. High alkali / low SO₃ combined with slow cooling produced prismatic/orthorhombic C₃A blades. What likely hydration imbalance stands out here?",
        options: [
          {
            label: "A) Fast-reacting prismatic C₃A outpaces sulfate dissolution; restore quench cooling and balance clinker SO₃/alkalis and soluble hemihydrate for ettringite shielding.",
            correct: true,
            feedback: "This is the best fit for the findings. Low sulfatization + slow cooling favors reactive orthorhombic/prismatic C₃A, raising flash-set propensity when dissolved sulfate lags behind. (In practice, also check cement temperature, PCE/admixture compatibility, and pre-hydration.) Other contributors: high cement temperature, pre-hydration and admixture (PCE) incompatibility. To separate them: calorimetry, mini-slump, soluble sulfate and cement temperature."
          },
          {
            label: "B) Alite is too low; raise kiln temperature to 1520 °C.",
            correct: false,
            feedback: "This option does not fit the findings. Flash set is driven by C₃A-sulfate kinetics, not low Alite."
          },
          {
            label: "C) Heat the finish mill to 145 °C to convert all gypsum into anhydrite.",
            correct: false,
            feedback: "This option does not fit the findings. Over-dehydrated gypsum creates false-set risk and further upsets the solubility balance."
          }
        ]
      },
      {
        id: "case4",
        specimenIndex: 4,
        presetKey: "lc3_green",
        title: "Case 04 · Sustaining 28d Strength in an LC³ Cement at 55% Clinker",
        telemetry: "Clinker 55% · Calcined clay 30% · Limestone 15% · Target: 42.5 MPa @ 28d · CO₂: roughly -30–40% vs. OPC (LC³ literature)",
        prompt: "How does Specimen 05 maintain 28-day strength and chloride resistance with the clinker content cut to 55%?",
        options: [
          {
            label: "A) Reactive silica & alumina in calcined clay consume portlandite Ca(OH)₂ to form dense secondary C-(A)-S-H and carboaluminates, sealing capillaries.",
            correct: true,
            feedback: "This is the best fit for the findings. LC³ clay-limestone synergy transforms weak Ca(OH)₂ plates into space-filling C-A-S-H and monocarboaluminate, segmenting capillary pores and sustaining 28-day strength despite the clinker savings. Also relevant: clay kaolinite content and fineness, sulfate balance and water demand. To separate them: kaolinite content (TGA/XRD), calorimetry and the R³ test."
          },
          {
            label: "B) Calcined clay converts directly into Alite in concrete.",
            correct: false,
            feedback: "This option does not fit the findings. Pozzolans require Ca(OH)₂ released by clinker hydration to form secondary C-S-H."
          },
          {
            label: "C) Free lime is added intentionally to double the portlandite.",
            correct: false,
            feedback: "This option does not fit the findings. Excess free lime causes destructive expansion and fails soundness tests."
          }
        ]
      },
      {
        id: "case5",
        specimenIndex: 3,
        presetKey: "en_cem1_sr3",
        title: "Case 05 · Expansion and Cracking of Foundation Concrete in Sulfate Soil",
        telemetry: "AM: 0.85 · C₃A (Bogue): ≤ 3% · Exposure: sulfate-bearing groundwater · Target class: CEM I-SR3",
        prompt: "Foundation concrete in contact with sulfate-bearing groundwater shows expansion and cracking from ettringite/gypsum formation due to sulfate attack. Which clinker property do the EN 197-1 SR classes limit, and how do you achieve it in the kiln feed chemistry?",
        options: [
          {
            label: "A) Limit C₃A (≤ 3% for SR3): raise Fe₂O₃ and lower Al₂O₃ to reduce the alumina modulus (AM).",
            correct: true,
            feedback: "This is the best fit for the findings. EN 197-1 limits clinker C₃A to 0% / ≤ 3% / ≤ 5% for SR 0 / SR 3 / SR 5. Since Bogue C₃A = 2.65·Al₂O₃ − 1.69·Fe₂O₃, lowering AM reduces it. Other contributors: high w/c ratio, concrete permeability, SCM use and sulfate type/concentration. To separate them: actual sulfate type and concentration, and ettringite/gypsum identification by XRD/SEM."
          },
          {
            label: "B) Raise C₃S by pushing LSF toward 100.",
            correct: false,
            feedback: "This option does not fit the findings. Sulfate attack targets C₃A and portlandite/monosulfate phases; more C₃S does not help and raises free lime risk."
          },
          {
            label: "C) Grind the cement finer to raise Blaine.",
            correct: false,
            feedback: "This option does not fit the findings. Finer grinding may raise early strength but does not remove C₃A-driven sulfate expansion."
          }
        ]
      },
      {
        id: "case6",
        specimenIndex: 0,
        presetKey: "astm_type4",
        title: "Case 06 · Heat of Hydration Control in a Mass-Concrete Dam",
        telemetry: "LSF: 83 · C₃S: ~34% · C₂S: ~45% · C₃A: ~5% · Target: ASTM C150 Type IV (low heat)",
        prompt: "Internal temperature rise in a mass-concrete dam creates cracking risk. Which clinker structure corresponds to the ASTM C150 Type IV Bogue phase limits?",
        options: [
          {
            label: "A) Belite-rich clinker: C₃S ≤ 35%, C₂S ≥ 40%, C₃A ≤ 7%, achieved with a low LSF.",
            correct: true,
            feedback: "This is the best fit for the findings. Low LSF and high silica modulus give Belite-rich clinker; C₃S and C₃A release the most heat, at the cost of slower strength gain. (If a heat of hydration limit is specified, that test replaces the phase limits in ASTM C150.) Also relevant: cement fineness, GGBFS/fly ash replacement and cooling measures during placing. To separate them: heat of hydration measurement and adiabatic temperature rise."
          },
          {
            label: "B) Alite-rich clinker: raise LSF to 98 and increase Blaine (Type III approach).",
            correct: false,
            feedback: "This option does not fit the findings. High C₃S and fine grinding increase early heat release; that is the Type III (high early strength) approach."
          },
          {
            label: "C) Double the gypsum content.",
            correct: false,
            feedback: "This option does not fit the findings. Excess sulfate does not reduce heat and risks ettringite-related expansion."
          }
        ]
      },
      {
        id: "case7",
        specimenIndex: 3,
        presetKey: "false_set_hot_mill",
        title: "Case 07 · Early Stiffening That Reverts With Remixing",
        telemetry: "Mill outlet temperature: 128 °C · Gypsum: dihydrate → hemihydrate · Concrete: stiffens within minutes, regains workability with extended mixing",
        prompt: "Concrete stiffens in the first minutes but becomes workable again with longer mixing, with little heat evolution. Finish mill outlet temperature is high. What is the likely cause and action?",
        options: [
          {
            label: "A) False set: gypsum dehydrated to hemihydrate in an overheated mill; reduce mill outlet temperature through water spray and ventilation.",
            correct: true,
            feedback: "This is the best fit for the findings. Hemihydrate rapidly rehydrates to dihydrate and crystallizes in the mix, causing temporary stiffening (false set). Little heat and recovery on remixing are the typical signs. Other contributors: soluble sulfate balance (alkali sulfate deficiency, admixture incompatibility) and mix temperature. To separate them: gypsum/hemihydrate/anhydrite ratio by TGA/XRD and a paste penetration test."
          },
          {
            label: "B) Flash set: increase C₃A content.",
            correct: false,
            feedback: "This option does not fit the findings. Flash set shows strong heat evolution and does not recover with remixing; raising C₃A would make it worse."
          },
          {
            label: "C) Remove gypsum entirely.",
            correct: false,
            feedback: "This option does not fit the findings. Without gypsum, C₃A hydrates uncontrolled and causes flash set."
          }
        ]
      },
      {
        id: "case8",
        specimenIndex: 1,
        presetKey: "reducing_kiln",
        title: "Case 08 · Dark Clinker and Low Early Strength",
        telemetry: "Kiln outlet CO: 0.8% · Clinker color: dark brown-green · Low 2d strength · Elevated f-CaO",
        prompt: "High CO is measured at the kiln outlet, the clinker is darker than normal, and free lime rose. Microscopy shows decomposed Alite. Which explanation best fits the findings?",
        options: [
          {
            label: "A) Reducing kiln atmosphere: Fe³⁺ → Fe²⁺ reduction decomposes Alite into C₂S + free lime; correct excess air (O₂) and burner/fuel balance.",
            correct: true,
            feedback: "This is the best fit for the findings. Reducing conditions trigger Alite decomposition and color change; higher free lime and strength loss follow. The fix is combustion air and fuel/raw meal feed balance. Other contributors: transient fuel/air imbalance, alkali-sulfate cycle and cooler performance. To separate them: kiln outlet CO/O₂ trend, clinker Fe²⁺/Fe³⁺ and microscopy."
          },
          {
            label: "B) Reduce the cooler fan flow.",
            correct: false,
            feedback: "This option does not fit the findings. Slower cooling increases Alite decomposition; the problem originates from the burning zone atmosphere."
          },
          {
            label: "C) Lowering LSF is enough.",
            correct: false,
            feedback: "This option does not fit the findings. A reducing atmosphere decomposes Alite regardless of moduli; lowering LSF does not remove the root cause."
          }
        ]
      },
      {
        id: "case9",
        specimenIndex: 1,
        presetKey: "high_liquid_ring",
        title: "Case 09 · Ring and Snowman Formation in the Kiln",
        telemetry: "AM: 2.30 · SM: 2.10 · MgO: 2.8% · 1450 °C melt: ~30% · Frequent kiln stops",
        prompt: "Recurring ring and snowman formation occurs in the rotary kiln. The calculated 1450 °C melt is ~30%. Which approach is right?",
        options: [
          {
            label: "A) Lower the melt by reducing Al₂O₃ + Fe₂O₃ (raise SM) and cutting MgO/alkali inputs.",
            correct: true,
            feedback: "This is the best fit for the findings. Melt rises with roughly 3.00·Al₂O₃ + 2.25·Fe₂O₃ + MgO + alkalis. Excess melt makes material sticky and builds rings; the target range is about 23–27%. Other contributors: alkali-chloride-sulfate cycles, fuel/ash drift and kiln coating. To separate them: hot meal (Cl, SO₃, K₂O) analysis and ring sample mineralogy. Note: the MgO contribution to the liquid is capped at about 2%."
          },
          {
            label: "B) Add Fe₂O₃ to raise the melt further.",
            correct: false,
            feedback: "This option does not fit the findings. Raising an already high melt increases ring risk."
          },
          {
            label: "C) Only change the cooler speed.",
            correct: false,
            feedback: "This option does not fit the findings. Ring formation relates to burning-zone melt quantity and viscosity, not the cooler."
          }
        ]
      },
      {
        id: "case10",
        specimenIndex: 0,
        presetKey: "cem1_ideal",
        title: "Case 10 · Difference Between Bogue Calculation and XRD",
        telemetry: "Bogue C₃S: about 60% · XRD (Rietveld) C₃S: measured lower/higher · Same sample",
        prompt: "For the same clinker sample, Bogue-calculated phase contents and XRD (Rietveld) results do not match. Which statement interprets the gap correctly?",
        options: [
          {
            label: "A) Bogue assumes pure stoichiometric phases; real Alite/Belite incorporate Mg, Al, Fe, Na. A gap is expected and its direction can vary between studies.",
            correct: true,
            feedback: "This is the best fit for the findings. Bogue is a calculation, not a measurement; solid solution, free lime and insoluble residue corrections add uncertainty. Because the reported direction of the bias varies between studies, no one-way correction should be assumed. Other contributors: XRD calibration, sample preparation and preferred orientation. To separate them: certified reference clinker (e.g. NIST SRM) and reporting Bogue and Rietveld results together."
          },
          {
            label: "B) XRD is always wrong; only trust Bogue.",
            correct: false,
            feedback: "This option does not fit the findings. XRD measures phase amounts directly, but it also carries calibration and sample-preparation uncertainty. Use both together."
          },
          {
            label: "C) The gap only comes from laboratory calibration error.",
            correct: false,
            feedback: "This option does not fit the findings. Calibration error is one cause, but Bogue's own assumptions create deviations by themselves."
          }
        ]
      },
      {
        id: "case11",
        specimenIndex: 2,
        presetKey: "steel_slag_expansion",
        title: "Case 11 · Delayed Expansion & Dusting With Steel Slag Addition",
        telemetry: "BOF Slag 15% · f-CaO: 3.4% · MgO: 4.8% · Slow Cooling · Autoclave/Le Chatelier: > 12 mm",
        prompt: "Slowly cooled BOF steel slag was ground as an SCM instead of GGBFS. Both stockpile dusting and delayed mortar bar cracking occurred. Which explanation best fits the findings?",
        options: [
          {
            label: "A) Slow cooling drives β→γ-C₂S inversion (about +12% vol dusting) at 400–500 °C, while unassimilated f-CaO (+98% vol) and periclase f-MgO (+117–148% vol, depending on source) cause severe delayed expansion.",
            correct: true,
            feedback: "This is the best fit for the findings. Unlike water-quenched amorphous GGBFS, crystalline BOF steel slag contains expansive free lime (+98% vol) and periclase (+117–148% vol, depending on source), requiring weathering/carbonation or controlled raw-meal use. (Note: steel slag is not a main constituent of EN 197-1 cement.) Which one dominates depends on slag composition and ageing time. To separate them: f-CaO/f-MgO analysis, autoclave test and an XRD screen for γ-C₂S."
          },
          {
            label: "B) Steel slag is >95% amorphous glass and triggered rapid flash ettringite growth.",
            correct: false,
            feedback: "This option does not fit the findings. Water-granulated GGBFS is >90% glassy; slowly cooled steel slag is highly crystalline."
          },
          {
            label: "C) Low Blaine fineness caused expansion; grinding to 5000 cm²/g eliminates it.",
            correct: false,
            feedback: "This option does not fit the findings. Finer grinding may accelerate f-CaO/MgO hydration but does not remove the underlying volume expansion hazard."
          }
        ]
      },
      {
        id: "case12",
        specimenIndex: 0,
        presetKey: "fayalite_flux_clinker",
        title: "Case 12 · Substituting Iron Ore With Iron Silicate (Copper Slag)",
        telemetry: "Fayalite (Fe₂SiO₄) + Fe₃O₄ · Fe₂O₃: 56% · SiO₂: 31% · AM: 1.18 · 1440 °C f-CaO: 0.85%",
        prompt: "Natural hematite iron ore was replaced with copper smelting iron silicate (fayalite slag) in raw meal. Stable clinkerization with 0.85% f-CaO was reached at 1440 °C, while mill wear and trace elements are monitored. What explains this behavior?",
        options: [
          {
            label: "A) Low-melting fayalite and silicate glass accelerate sintering melt formation, easing burnability; its Mohs ~7 hardness and trace Cu/Zn require mill-wear and intake monitoring.",
            correct: true,
            feedback: "This is the best fit for the findings. Fayalite (Fe₂SiO₄) and vitreous matrix act as a flux that improves burnability and can lower burning temperature, while hardness and trace heavy metals (including effects on setting and early strength) must be tracked at intake. Other contributors: raw meal fineness, dosage and the cooling history of the slag (glassy/crystalline). To separate them: raw meal XRF/XRD, fuel consumption and a trace element balance."
          },
          {
            label: "B) Fayalite converts directly into C₃S, cutting limestone demand in half.",
            correct: false,
            feedback: "This option does not fit the findings. Iron silicate is low in CaO; its role is supplying Fe₂O₃ and minor SiO₂ for C₄AF and the 1450 °C liquid phase."
          },
          {
            label: "C) Iron silicate hydrates alone with water to form high-strength alite.",
            correct: false,
            feedback: "This option does not fit the findings. Fayalite slag functions primarily as a raw meal iron corrective, not an alite generator."
          }
        ]
      },
      {
        id: "case13",
        specimenIndex: 4,
        presetKey: "calcined_clay_kaolinite",
        title: "Case 13 · Kaolinite vs. Illite/Smectite Reactivity in LC³ Calcined Clay",
        telemetry: "Calcination: 750 °C · Clay A: 55% Kaolinite · Clay B: 15% Kaolinite + 60% Illite/Smectite · Clinker 50%",
        prompt: "Two clay deposits were calcined at 750 °C for LC³-50 (50% clinker, 30% calcined clay, 15% limestone, 5% gypsum). Clay A delivered far higher 7d/28d strength while Clay B showed weak activity and high water demand. Why?",
        options: [
          {
            label: "A) Dehydroxylation of 1:1 kaolinite at 600–800 °C creates highly disordered amorphous metakaolin, whereas 2:1 illite/smectite retain much of their crystalline order and show low pozzolanic reactivity.",
            correct: true,
            feedback: "This is the best fit for the findings. As demonstrated by Fernandez, Martirena & Scrivener (2011), 1:1 kaolinite dehydroxylation yields superior Al-Si reactivity, whereas 2:1 smectite raises water demand with limited strength gain. Other contributors: calcination temperature and time, clay fineness and inert phases such as quartz. To separate them: kaolinite by TGA, the R³ test and XRD."
          },
          {
            label: "B) Illite and smectite converted completely into inert quartz at 750 °C.",
            correct: false,
            feedback: "This option does not fit the findings. 2:1 clays do not turn into quartz at 750 °C; they retain a partially ordered layered silicate framework with slow dissolution."
          },
          {
            label: "C) Kaolinite must be melted at 1450 °C to become pozzolanic.",
            correct: false,
            feedback: "This option does not fit the findings. Above about 950–1000 °C metakaolin converts to a spinel-type phase and, at higher temperature, to mullite and cristobalite, losing pozzolanic activity; the calcination window is roughly 650–800 °C."
          }
        ]
      }
    ],
    materials: {
      title: "Raw Materials & SCMs Library (16)",
      subtitle: "Petrography, SEM-BSE, crystal morphology & 3D particle morphing",
      morphBtn: "Hide Panel & Inspect 3D",
      morphologyLabel: "Crystal & Grain Morphology",
      opticsLabel: "Optical Microscopy / SEM-BSE",
      sizeLabel: "Particle Size / Physical",
      roleLabel: "Cement Process & Quality Role",
      riskLabel: "Critical Process / Quality Risk",
      refsLabel: "Literature & Standards",
      activeBadge: "RAW MATERIAL • 3D"
    },
    METHODOLOGY: {
      title: "Scientific Methodology, References & License",
      disclaimer: "This atlas is a semi-empirical educational and microstructure-visualization tool. Predicted strengths, grindability, and soundness reflect industry trends and vary with local raw mix mineralogy and mill circuits; it supports microstructure and possible-cause reasoning alongside laboratory XRD and EN 196 physical testing.",
      equations: [
        "LSF (Lea-Parker): 100 · CaO / (2.8 · SiO₂ + 1.18 · Al₂O₃ + 0.65 · Fe₂O₃)",
        "Bogue Effective CaO (ASTM C150 Annex A1 adaptation): CaO_eff = CaO_total − f-CaO − 0.700 · max(0, SO₃ − 1.292 · Na₂Oeq)",
        "1450 °C Liquid Phase (Lea & Parker): 3.00 · Al₂O₃ + 2.25 · Fe₂O₃ + min(MgO, 2.0) + Na₂Oeq (Target: 23–27%)",
        "Ono Petrography: Alite size tracks heating rate, birefringence tracks peak temp, Belite rim & C₃A habit track cooling rate."
      ],
      references: [
        { text: "ASTM C1356-07(2020) — Standard Test Method for Quantitative Determination of Phases in Portland Cement Clinker by Microscopical Point-Count Procedure", url: "https://standards.iteh.ai/catalog/standards/astm/8f311e07-6184-4a21-9da9-1633e3539c12/astm-c1356-07-2020" },
        { text: "EN 13263-1 — Silica fume for concrete: Definitions, requirements and conformity criteria", url: "https://standards.iteh.ai/catalog/standards/cen/503d9622-7c15-4d83-95c7-c6bbbdfc941a/en-13263-1-2005a1-2009" },
        { text: "P.E. Stutzman, J.S. Heckert, D.B. Tebbe & S. Leigh (2014) — Uncertainty in Bogue-calculated phase composition of hydraulic cements, Cement and Concrete Research 61–62, 40–48", url: "https://www.nist.gov/publications/uncertainty-bogue-calculated-phase-composition-hydraulic-cements" },
        { text: "P.E. Stutzman (2012) — Microscopy of Clinker and Hydraulic Cements, Reviews in Mineralogy & Geochemistry 74(1), 101–146 (doi:10.2138/rmg.2012.74.3)", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/101/140922/Microscopy-of-Clinker-and-Hydraulic-Cements" },
        { text: "NIST SP 260-195 — Certification of Standard Reference Material Clinkers (SEM-BSE & XRD Reference)", url: "https://www.nist.gov/system/files/documents/2019/05/14/sp260-195.pdf" },
        { text: "K. Scrivener, F. Martirena, S. Bishnoi & S. Maity (2018) — Calcined clay limestone cements (LC³), Cement and Concrete Research 114, 49–56 (doi:10.1016/j.cemconres.2017.08.017)", url: "https://infoscience.epfl.ch/entities/publication/c401bbef-6490-4e05-aa20-39ebce08b198" },
        { text: "R. Fernandez, F. Martirena & K.L. Scrivener (2011) — The origin of the pozzolanic activity of calcined clay minerals, Cement and Concrete Research 41, 113–122 (doi:10.1016/j.cemconres.2010.09.013)", url: "https://infoscience.epfl.ch/entities/publication/6af66905-b4a9-4a29-9e0a-a9de0575e4f8" },
        { text: "R. Snellings, G. Mertens & J. Elsen (2012) — Supplementary Cementitious Materials, Reviews in Mineralogy & Geochemistry 74(1), 211–278 (doi:10.2138/rmg.2012.74.6)", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/211/140929/Supplementary-Cementitious-Materials" },
        { text: "P.C. Hewlett & M. Liska (Eds.) (2019) — Lea's Chemistry of Cement and Concrete (5th Ed.), Elsevier", url: "https://shop.elsevier.com/books/leas-chemistry-of-cement-and-concrete/hewlett/978-0-08-100773-0" },
        { text: "H.F.W. Taylor (1997) — Cement Chemistry (2nd Ed.), Thomas Telford", url: "https://www.emerald.com/books/book/18837/Cement-chemistry" },
        { text: "K. Scrivener, R. Snellings & B. Lothenbach (2016) — A Practical Guide to Microstructural Analysis of Cementitious Materials, CRC Press", url: "https://www.routledge.com/A-Practical-Guide-to-Microstructural-Analysis-of-Cementitious-Materials/Scrivener-Snellings-Lothenbach/p/book/9781138747234" },
        { text: "D.H. Campbell (1999) — Microscopical Examination and Interpretation of Portland Cement and Clinker (PCA SP030)", url: "https://www.semanticscholar.org/paper/Microscopical-examination-and-interpretation-of-and-Campbell/4e588abbf3044f6d3e57d556561ed7f8bf96ba18" },
        { text: "M. Böhm & K. Lipus (2015, VDZ) — Alite decomposition & clinker cooling petrography", url: "https://www.vdz-online.de/fileadmin/wissensportal/publikationen/chemie_und_mineralogie/Boehm_Lipus_2015.pdf" },
        { text: "FHWA-HRT-04-150 — Petrographic Methods of Examining Hardened Concrete: A Petrographic Manual", url: "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/04150/04150.pdf" }
      ],
      credit: "Original 3D WebGL particle/morphing engine by iamtechartist/human-cell-visualizer (MIT License). Clinker mineralogy, 16-material library, Ono microscopy & cement process engine: akaslan/clinker-mineralogy-atlas."
    }
  }
};

/**
 * Bilingual (TR default + EN) Cement Mineralogy, Ono Petrography,
 * Process Telemetry, and Plant Troubleshooting Dictionary.
 * Maintains 100% key parity between `tr` and `en`.
 */

export const I18N = {
  tr: {
    brand: {
      name: "Klinker & Çimento Mineraloji Atlası",
      edition: "Proses · Kalite · Ono Mikroskopisi",
      centerTag: "Mikro Yapı ⇄ Fırın ⇄ Performans Köprüsü",
      loaderTitle: "Mineraloji Kokpiti Hazırlanıyor",
      loaderSub: "108.000 kristal parçacığı ve faz ağı kuruluyor"
    },
    status: {
      live: "Simülasyon canlı",
      paused: "Hareket duraklatıldı",
      anatomy: "Petrografik inceleme aktif",
      ono: "2D Ono Kesit Mikroskobu",
      morphing: "Faz dönüşümü sürüyor",
      activeMotion: "Kristal alan hareketi aktif",
      suspendedMotion: "Kristal hareketi duraklatıldı",
      customSpecimen: "Özel Simülasyon Klinkeri"
    },
    controls: {
      view3D: "3D Parçacık",
      viewOno: "2D Ono Mikroskop",
      explode: "Faz Ayrıştır",
      simulator: "Proses Simülatörü",
      academy: "Vaka Akademisi",
      methodology: "Metodoloji & Kaynaklar",
      driftTip: "Otomatik dönüş",
      pauseTip: "Hareketi duraklat",
      resumeTip: "Hareketi sürdür",
      anatomyPauseTip: "İncelemede duraklatıldı",
      resetTip: "Kamerayı sıfırla",
      anatomyTip: "Petrografik etiketler",
      anatomyCloseTip: "Etiketleri kapat",
      infoExpand: "Detaylı petrografi bilgisini aç",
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
      legendItems: [
        { name: "Alit (C₃S)", color: "#7690a8", note: "Mavi-kahve köşeli altıgenler" },
        { name: "Belit (C₂S)", color: "#a37038", note: "İkiz lamelli amber yuvarlaklar" },
        { name: "Alüminat (C₃A)", color: "#524d57", note: "Koyu gri ara matris / çıtalar" },
        { name: "Ferrit (C₄AF)", color: "#e0e5f0", note: "Yüksek yansımalı parlak beyaz" },
        { name: "Serbest Kireç (f-CaO)", color: "#d98547", note: "Yanardöner amber kürecikler" },
        { name: "Gözenek", color: "#12151d", note: "Koyu reçine boşluklar" }
      ]
    },
    SPECIMENS: [
      {
        tag: "Numune • 01 / Referans",
        title: "İdeal Portland Klinkeri",
        subtitle: "CEM I 42.5 R · Optimize Fırın & Hızlı Soğutma",
        copy: "LSF 96, SM 2.45 ve AM 1.55 hedefleriyle 1450 °C'de tam pişirilip ızgara soğutucuda hızlı soğutulmuş referans klinker. 24 µm boyutunda keskin psödo-hekzagonal Alit (C₃S) kristalleri erken dayanımı taşırken, ince dağılımlı ara faz (C₃A + C₄AF) dengeli priz ve düşük değirmen enerjisi sağlar.",
        morphology: "24 µm keskin kenarlı Alit (çift kırılma 0.008), ince lamelli izole β-Belit, mikro-kristalin C₃A/C₄AF matrisi, < %0.9 dağınık f-CaO",
        process: "Yüksek ısıtma hızı (>30 °C/dk), dengeli sıvı faz (~%25.2), oksitleyici yanma (>%2 O₂), ızgaralı soğutucuda hızlı soğutma",
        quality: "2 gün 27–30 MPa, 28 gün >56 MPa, düşük öğütme enerjisi (~32 kWh/t), Le Chatelier < 1.5 mm",
        accent: "rgba(56, 189, 248, 0.96)",
        accentSoft: "rgba(56, 189, 248, 0.16)"
      },
      {
        tag: "Numune • 02 / Proses Arızası",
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
        tag: "Numune • 03 / Hammadde & Pişme",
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
        tag: "Numune • 04 / Hidratasyon",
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
        tag: "Numune • 05 / Yeşil Çimento",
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
          copy: "Keskin yüzlü, yüksek çift kırılmalı (0.008) altıgen prizmatik Alit kristalleri hızlı ısıtma ve ideal pişme sıcaklığını gösterir.",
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
          processLink: "Bond iş indeksi optimizasyonu (~32 kWh/t)"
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
          copy: "Aşırı akışkanlık ile gözenekleri doldurup soğuyarak klinkeri cam-kaya sertliğine yaklaştıran yoğun ara faz.",
          processLink: "Değirmen kapasitesinde %12–18 verim düşüşü"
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
          title: "Zayıf Gelişmiş Alit", badge: "Düşük Sinterleme / Çift Kırılma",
          copy: "1395 °C yetersiz yanma sıcaklığında C₂S + f-CaO reaksiyonu tamamlanamadığı için Alit oranı düşük ve boyutları küçüktür.",
          processLink: "Kalsinatör / ana brülör yakıt beslemesi artırılmalı"
        },
        {
          region: 2, hint: [-5.5, -5.2, 3.8], side: "left", lane: 1,
          title: "Dağınık Ham Ara Faz", badge: "Yetersiz Sıvı Faz Islatması",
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
          processLink: "Klorür iyonu bağlama kapasitesini 3 kat artırır"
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
        { id: 4, code: "f-CaO", name: "f-CaO & MgO", color: "#ef4444", desc: "Genleşme / pişme kalitesi göstergesi" },
        { id: 5, code: "Gözenek", name: "Gözenek", color: "#2dd4bf", desc: "Öğütülebilirlik mikro gözenek ağı" }
      ],
      hydration: [
        { id: 0, code: "Klinker", name: "Klinker Çekirdeği", color: "#f59e0b", desc: "Kalan C₃S / C₂S susuz çekirdeği" },
        { id: 1, code: "C-S-H", name: "C-S-H Jeli", color: "#14b8a6", desc: "Dayanım sağlayan lifli bağlayıcı ağ" },
        { id: 2, code: "AFt", name: "Etrenjit (AFt)", color: "#7dd3fc", desc: "Işınsal priz düzenleyici iğneler" },
        { id: 3, code: "Ca(OH)₂", name: "Portlandit", color: "#eab308", desc: "Altıgen kalsiyum hidroksit plakaları" },
        { id: 4, code: "SCM/SO₄", name: "Mineral Katkı / Sülfat", color: "#c084fc", desc: "Puzolanik taneler / sülfat rezervi" },
        { id: 5, code: "Kapiler", name: "Kapiler Ağ", color: "#3b82f6", desc: "İyon difüzyon kanalları" }
      ]
    },
    simulator: {
      title: "Proses, Kimya & Kalite Simülatörü",
      subtitle: "Gerçek zamanlı Bogue + Ono + fabrika KPI öngörüsü",
      basisLabel: "Hesap Tabanı",
      basisClinker: "Klinker",
      basisCement: "Çimento (ASTM)",
      basisHint: "Klinker: SO₃ alkalilere bağlı kabul edilir. Çimento: ASTM C150 Annex A1, SO₃ tamamen alçı taşı (−2,852·SO₃).",
      tabModuli: "Modüller (LSF · SM · AM)",
      tabOxides: "XRF Oksit %",
      presetsLabel: "Hızlı Fabrika Reçeteleri",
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
        lc3_green: "LC³ Yeşil Çimento"
      },
      chemSection: "Klinker Kimyası",
      processSection: "Fırın & Soğutucu Rejimi",
      hydrationSection: "Hidratasyon & Yeşil Çimento",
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
        heatingRate: "Ön Isıtma / Sinter Hızı",
        burningTemp: "Sinter Bölgesi Sıcaklığı (°C)",
        coolingRate: "Soğutucu Soğutma Hızı",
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
      applyBtn: "3D Mikro Yapıyı Üret & Morph Et",
      kpiSection: "Anlık Mineraloji & Performans Tahmini",
      kpiDisclaimer: "Yarı-ampirik eğitim modeli (Bogue + Lea-Parker + Ono prensipleri)",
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
        co2: "Karbon Ayak İzi"
      },
      settingLabels: {
        normal: "Normal (145 dk)",
        flash_set_risk: "Ani Priz Riski!",
        false_set_risk: "Yalancı Priz Riski!",
        retarded: "Gecikmiş Priz"
      },
      alerts: {
        OPTIMAL_CLINKER: "Kimya, sıvı faz ve soğutma dengeli — referans klinker kalitesi.",
        HIGH_FREE_CAO: "Yüksek serbest kireç ({fcao}%)! Le Chatelier genleşmesi {lch} mm sınırında; pişme veya farin inceliğini kontrol edin.",
        MODERATE_FREE_CAO: "Orta düzeyde serbest kireç ({fcao}%) — brülör ısısı veya kireç taşı tane boyutunu izleyin.",
        LOW_LIQUID: "Düşük 1450 °C sıvı fazı ({liq}%) — zor pişen farin ve kararsız fırın kaplaması (coating) riski.",
        HIGH_LIQUID: "Aşırı 1450 °C sıvı fazı ({liq}%) — döner fırında halka (ring), kardan adam (snowman) ve refrakter aşınma riski.",
        COARSE_ALITE: "Aşırı iri Alit ({size} µm) — öğütme enerjisi {kwh} kWh/t seviyesine tırmanıyor.",
        SLOW_COOLING: "Yavaş soğutma — Alit bozunumu ve prizmatik C₃A ({c3a}%) nedeniyle slump kaybı riski.",
        REDUCING_ATMOSPHERE: "İndirgeyici CO atmosferi (%{co}) — Fe³⁺ → Fe²⁺ indirgenmesi Aliti bozundurarak dayanımı düşürür.",
        FLASH_SET: "Yetersiz sülfat veya yüksek prizmatik C₃A — beton santralinde ani priz (flash set) tehlikesi!",
        FALSE_SET: "Değirmen aşırı sıcak (>115 °C) — dehidrate alçı nedeniyle yalancı priz (false set) riski!",
        COARSE_RAW_MEAL: "Yüksek farin 90/200 µm kalıntısı — mikroskopta Belit & serbest kireç kümeleri oluşuyor."
      }
    },
    academy: {
      title: "Vaka Akademisi",
      subtitle: "Gerçek vardiya verisini 3D & 2D Ono mikroskopunda incele, kök nedeni bul",
      scoreLabel: "Tamamlanan Vaka",
      telemetryTitle: "Laboratuvar & Proses Verisi",
      inspectHint: "Sol ve üstteki araçlarla 2D Ono Mikroskobu veya Faz Ayrıştırmayı açıp kristalleri inceleyebilirsiniz.",
      correctBadge: "Doğru Teşhis!",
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
        prompt: "Serbest kireç çok düşük (%0.5) olmasına rağmen 2 günlük dayanım 4 MPa düştü ve çimento değirmeninin özgül enerjisi 41 kWh/t'a çıktı. 2D Ono mikroskobunda dev (58 µm) Alit ve kemirilmiş kenarlar görülüyor. Kök neden ve aksiyon nedir?",
        options: [
          {
            label: "A) Aşırı pişme + yavaş soğutma: alev boyu kısaltılıp yakıt düşürülmeli, soğutucunun 1. bölmesinin soğutma havası artırılmalı.",
            correct: true,
            feedback: "Doğru! %0.5 f-CaO çoğu zaman 'harika pişmiş' izlenimi verir; oysa aşırı sıcaklık (1505 °C) Alitleri dev boyutlara büyütüp gözenekleri kapatarak öğütmeyi zorlaştırır, yavaş soğuma ise C₃S yüzeyini bozundurarak 2 günlük dayanımı düşürür."
          },
          {
            label: "B) Farindeki kireç oranı düşük: LSF 96'dan 102'ye çıkarılmalı ve fırın sıcaklığı daha da yükseltilmeli.",
            correct: false,
            feedback: "Yanlış! LSF'yi 102'ye çekmek ve fırını daha da ısıtmak aşırı pişmeyi ve öğütme enerjisi sorununu ağırlaştırır, ayrıca serbest kireci artırır."
          },
          {
            label: "C) Alçıtaşı yetersiz: çimentoya %2 ekstra doğal alçıtaşı ilave edilmeli.",
            correct: false,
            feedback: "Yanlış! Sorun priz değil; 58 µm iri Alit kristalleri ve %11'e düşmüş porozitenin yol açtığı düşük öğütülebilirlik ile Alit yüzey reaktivitesinin azalmasıdır."
          }
        ]
      },
      {
        id: "case2",
        specimenIndex: 2,
        presetKey: "coarse_raw_meal",
        title: "Vaka 02 · LSF Normal ama Le Chatelier > 11 mm!",
        telemetry: "LSF: 93.0 · f-CaO: %3.1 · 90 µm Elek Üstü: %18.5 · Le Chatelier: 11.4 mm (UYGUNSUZ)",
        prompt: "Kimyasal modüller (LSF 93) normal görünürken klinkerin serbest kireci %3.1 çıktı; 3D/2D görünümde sıkı Belit kümeleri ile serbest kireç adacıkları var. Ne yapılmalı?",
        options: [
          {
            label: "A) Çimento değirmeninde Blaine değerini 4500 cm²/g'a çıkarmak.",
            correct: false,
            feedback: "Yanlış! Çimentoyu daha ince öğütmek kümelenmiş serbest kireçten kaynaklanan genleşme riskini ortadan kaldırmaz, yalnızca değirmen enerjisini artırır."
          },
          {
            label: "B) Farin değirmeni separatörünü sıkarak >90 µm ve >200 µm kuvars/kalsit kalıntısını düşürmek.",
            correct: true,
            feedback: "Doğru teşhis! İri kuvars Belit yuvalarına, iri kalsit ise serbest kireç adacıklarına dönüşür. Fırını aşırı yakmak yerine farini inceltmek hem yakıtı korur hem de Le Chatelier genleşmesini düşürür."
          },
          {
            label: "C) Soğutucu hızını %50 yavaşlatmak.",
            correct: false,
            feedback: "Yanlış! Yavaş soğuma C₃S'yi C₂S + serbest kireçe bozundurarak sorunu daha da büyütür."
          }
        ]
      },
      {
        id: "case3",
        specimenIndex: 3,
        presetKey: "high_alkali_flash",
        title: "Vaka 03 · Beton Santralinden Ani Çökme (Slump) Kaybı Şikayeti",
        telemetry: "AM: 2.20 · Na₂Oeq: %1.25 · Klinker SO₃: %0.40 · Soğutma: yavaş · Priz başlangıcı: 25 dk!",
        prompt: "Mikser kamyonu şantiyeye varmadan beton sertleşiyor. Klinker yüksek alkalili ve sülfatça fakir; 2D Ono'da iri prizmatik/ortorombik C₃A çıtaları görülüyor. Hidratasyon mekanizmasında ne eksik?",
        options: [
          {
            label: "A) Prizmatik/ortorombik C₃A çok hızlı su çekiyor; klinker SO₃/alkali dengesi ve çözünür alçıtaşı/hemihidrat optimizasyonu ile hızlı bir etrenjit kalkanı kurulmalı.",
            correct: true,
            feedback: "Tam isabet! Düşük sülfatizasyon + yavaş soğuma ortorombik/prizmatik C₃A oluşturur. Çözünür sülfat yetersiz kalınca C₃A hemen hidrate olup ani prize yol açar. Soğutma hızlandırılmalı ve optimum sülfat dengesi sağlanmalıdır."
          },
          {
            label: "B) Alit oranı çok düşük; fırın sıcaklığı 1520 °C'ye çıkarılmalı.",
            correct: false,
            feedback: "Yanlış! Ani prizin sorumlusu C₃S değil, C₃A–sülfat dengesizliğidir."
          },
          {
            label: "C) Çimento değirmeni sıcaklığı 145 °C'ye çıkarılarak alçıtaşının tamamı anhidrite dönüştürülmeli.",
            correct: false,
            feedback: "Yanlış! Aşırı dehidrate olmuş alçıtaşı yalancı priz riski yaratır ve çözünürlük dengesini daha da bozar."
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
            feedback: "Mükemmel! LC³ kimyasında kalsine kil + kalker sinerjisi zayıf Ca(OH)₂ plakalarını yoğun ikincil C-A-S-H ve monokarboalüminatlara dönüştürerek kapiler ağı keser ve klinker tasarrufuna rağmen 28 günlük dayanımı yakalar."
          },
          {
            label: "B) Kalsine kil klinkerin yerine doğrudan Alite dönüşür.",
            correct: false,
            feedback: "Yanlış! Kalsine kil bir puzolandır; Alit gibi doğrudan suyla değil, klinker hidratasyonundan çıkan Ca(OH)₂ ile reaksiyona girer."
          },
          {
            label: "C) Portlandit miktarını iki katına çıkarmak için sisteme serbest kireç eklenir.",
            correct: false,
            feedback: "Yanlış! Yüksek miktarda serbest kireç hacim genleşmesi (Le Chatelier) hatasına yol açar."
          }
        ]
      },
      {
        id: "case5",
        specimenIndex: 3,
        presetKey: "en_cem1_sr3",
        title: "Vaka 05 · Sülfatlı Zeminde Temel Betonunda Genleşme ve Çatlama",
        telemetry: "AM: 0.85 · C₃A (Bogue): ≤ %3 · Ortam: sülfat içeren yeraltı suyu · Hedef sınıf: CEM I-SR3",
        prompt: "Sülfat içeren yeraltı suyuyla temas eden temel betonunda gecikmiş etrenjit kaynaklı genleşme ve çatlama gözleniyor. EN 197-1'in SR sınıfları klinkerde hangi özelliği sınırlar ve klinker kimyasında bunu hangi yöntemle sağlarsınız?",
        options: [
          {
            label: "A) C₃A içeriğini sınırlamak (SR3 için ≤ %3): Fe₂O₃ artırılıp Al₂O₃ düşürülerek alümin modülü (AM) azaltılmalı.",
            correct: true,
            feedback: "Doğru! Sülfata dayanıklı çimentolarda C₃A, EN 197-1'de SR 0 / SR 3 / SR 5 sınıflarına göre sırasıyla %0 / ≤ %3 / ≤ %5 ile sınırlanır. C₃A, Bogue'ya göre 2.65·Al₂O₃ − 1.69·Fe₂O₃ ile hesaplandığından AM düşürülerek azaltılır."
          },
          {
            label: "B) C₃S içeriğini artırmak için LSF'yi 100'e yaklaştırmak.",
            correct: false,
            feedback: "Yanlış! Sülfat saldırısının hedefi C₃A ve portlandit/monosülfat fazlarıdır; C₃S artışı sorunu çözmez, aksine serbest kireç riskini artırır."
          },
          {
            label: "C) Çimentoyu daha ince öğütüp Blaine değerini yükseltmek.",
            correct: false,
            feedback: "Yanlış! İnce öğütme erken dayanımı artırabilir ama C₃A kaynaklı sülfat genleşmesini ortadan kaldırmaz."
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
            feedback: "Doğru! Düşük LSF ve yüksek silis modülü Belit zengin klinker verir; C₃S ve C₃A'nın hidratasyon ısısı yüksektir. Ancak dayanım gelişimi yavaştır. (Hidratasyon ısısı sınırı ayrıca şart koşulursa, ASTM C150'de faz sınırlarının yerini bu test alır.)"
          },
          {
            label: "B) Alit zengin klinker: LSF 98'e çıkarılıp Blaine artırılmalı (Tip III yaklaşımı).",
            correct: false,
            feedback: "Yanlış! Yüksek C₃S ve ince öğütme erken ısı salımını artırır; bu Tip III (yüksek erken dayanım) yaklaşımıdır."
          },
          {
            label: "C) Alçıtaşı oranını iki katına çıkarmak.",
            correct: false,
            feedback: "Yanlış! Aşırı sülfat hidratasyon ısısını düşürmez, aksine gecikmiş etrenjit ve genleşme riski yaratır."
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
            feedback: "Doğru! Hemihidrat sulu ortamda hızla dihidrata dönüşüp kristalleşerek geçici katılaşma yapar (yalancı priz). Isı salımının belirgin olmaması ve yeniden karıştırmayla akışkanlaşma tipik işarettir."
          },
          {
            label: "B) Ani priz: C₃A miktarı artırılmalı.",
            correct: false,
            feedback: "Yanlış! Ani prizde belirgin ısı salımı ve yeniden akışkanlaşma olmaması beklenir; C₃A artırmak sorunu ağırlaştırır."
          },
          {
            label: "C) Alçıtaşı tamamen çıkarılmalı.",
            correct: false,
            feedback: "Yanlış! Alçıtaşı olmadan C₃A kontrolsüz hidrate olur ve ani priz oluşur."
          }
        ]
      },
      {
        id: "case8",
        specimenIndex: 1,
        presetKey: "reducing_kiln",
        title: "Vaka 08 · Koyu Renkli Klinker ve Düşük Erken Dayanım",
        telemetry: "Fırın çıkışı CO: %0.8 · Klinker rengi: koyu kahve-yeşil · 2 günlük dayanım düşük · f-CaO yükselmiş",
        prompt: "Fırın çıkışında yüksek CO ölçülüyor, klinker normalden koyu renkte ve serbest kireç yükseldi. Mikroskopta Alit bozunmuş görünüyor. Kök neden nedir?",
        options: [
          {
            label: "A) İndirgen fırın atmosferi: Fe³⁺ → Fe²⁺ indirgenmesi Aliti C₂S + serbest kireçe bozundurur; fazla hava (O₂) ve brülör/yakıt dengesi düzeltilmeli.",
            correct: true,
            feedback: "Doğru! İndirgen koşullar Alit bozunmasını ve renk değişimini tetikler; serbest kirecin artması ve dayanım kaybı bunun sonucudur. Çözüm yanma havası ve yakıt/farin besleme dengesidir."
          },
          {
            label: "B) Soğutucu fan debisi düşürülmeli.",
            correct: false,
            feedback: "Yanlış! Yavaş soğuma Alit bozunmasını artırır; sorun pişme bölgesindeki atmosfer kaynaklıdır."
          },
          {
            label: "C) LSF'yi düşürmek yeterlidir.",
            correct: false,
            feedback: "Yanlış! Kimyasal modüller değişmeden, indirgen atmosfer tek başına Alit bozunması yapar; LSF'yi düşürmek temel nedeni gidermez."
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
            feedback: "Doğru! Sıvı faz yaklaşık 3.00·Al₂O₃ + 2.25·Fe₂O₃ + MgO + alkali ile artar. Aşırı sıvı faz fırın içinde yapışkan malzeme ve halka oluşumuna yol açar; hedef aralık yaklaşık %23–27'dir."
          },
          {
            label: "B) Sıvı fazı artırmak için Fe₂O₃ eklemek.",
            correct: false,
            feedback: "Yanlış! Zaten yüksek olan sıvı fazı artırmak halka riskini büyütür."
          },
          {
            label: "C) Yalnızca soğutucu hızını değiştirmek.",
            correct: false,
            feedback: "Yanlış! Halka oluşumu sinterleme bölgesindeki sıvı faz miktarı ve viskozitesiyle ilgilidir; soğutucu bunun nedeni değildir."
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
            feedback: "Doğru! Bogue bir hesaplamadır, ölçüm değildir; katı çözelti, serbest kireç ve çözünmeyen kalıntı düzeltmeleri hesabın belirsizliğini artırır. Literatürde sapmanın yönü çalışmadan çalışmaya değiştiği için tek yönlü düzeltme önerilmemelidir."
          },
          {
            label: "B) XRD sonucu her zaman yanlıştır, yalnızca Bogue'ya güvenilmelidir.",
            correct: false,
            feedback: "Yanlış! XRD faz miktarını doğrudan ölçer; ancak o da kalibrasyon ve numune hazırlama belirsizliği taşır. İkisi birlikte değerlendirilmelidir."
          },
          {
            label: "C) Fark yalnızca laboratuvarın kalibrasyon hatasından kaynaklanır.",
            correct: false,
            feedback: "Yanlış! Kalibrasyon hatası bir nedendir ama farkın tek kaynağı değildir; Bogue'nun varsayımları tek başına sapma yaratır."
          }
        ]
      }
    ],
    METHODOLOGY: {
      title: "Bilimsel Metodoloji, Referanslar & Lisans",
      disclaimer: "Bu kokpit; çimento prosesi, kalite kontrol ve akademik eğitim için geliştirilmiş yarı-ampirik bir görselleştirme ve simülasyon aracıdır. Dayanım, öğütme enerjisi ve genleşme değerleri tesis hammaddesi ve değirmen devresine bağlı olarak değişebilir; laboratuvar XRD/fiziksel testlerinin yerine değil, kök-neden yorumlama desteği olarak kullanılmalıdır.",
      equations: [
        "LSF (Lea-Parker): 100 · CaO / (2.8 · SiO₂ + 1.18 · Al₂O₃ + 0.65 · Fe₂O₃)",
        "Bogue Etkin CaO (ASTM C150 Annex A1 uyarlaması): CaO_eff = CaO_toplam − f-CaO − 0.700 · max(0, SO₃ − 1.292 · Na₂Oeq)",
        "1450 °C Sıvı Faz: 3.00 · Al₂O₃ + 2.25 · Fe₂O₃ + MgO + Na₂Oeq (Optimum: %23–27)",
        "Ono Mikroskopisi: Alit boyutu ısıtma hızına, çift kırılma pişme sıcaklığına, Belit kenarı ve C₃A formu soğutma hızına bağlıdır."
      ],
      references: [
        "ASTM C150/C150M — Standard Specification for Portland Cement (güncel baskı): Annex A1 potansiyel faz (Bogue) hesabı, Tablo 1–2 kimyasal sınırlar",
        "TS EN 197-1 (EN 197-1) — Çimento – Bölüm 1: Genel çimentoların bileşimi, özellikleri ve uygunluk kriterleri (Madde 5.2.1 klinker şartları, SR sınıfları)",
        "TS EN 196-2 — Çimento deney yöntemleri – Bölüm 2: Çimentonun kimyasal analizi",
        "ASTM C1356 (nokta sayımı ile mikroskobik faz tayini) ve ASTM C1365 (XRD ile faz tayini) — güncel baskılar",
        "P.E. Stutzman, J.S. Heckert, D.B. Tebbe, S. Leigh (2014) — Uncertainty in Bogue-calculated phase composition of hydraulic cements, Cement and Concrete Research 61–62, 40–48",
        "K. Scrivener, F. Martirena, S. Bishnoi, S. Maity (2018) — Calcined clay limestone cements (LC³), Cement and Concrete Research 114, 49–56",
        "GCCA — Cement CO₂ and Energy Protocol (klinker CO₂ hesabı)",
        "P.C. Hewlett, M. Liska (Ed.) (2019) — Lea's Chemistry of Cement and Concrete (5th Ed.), Elsevier",
        "H.F.W. Taylor (1997) — Cement Chemistry (2nd Ed.), Thomas Telford",
        "Ono mikroskopisi yönteminin özgün kaynakları: Y. Ono (1981), ICMA; D.H. Campbell (1999), PCA"
      ],
      credit: "Orijinal 3D WebGL parçacık/morphing motoru: iamtechartist/human-cell-visualizer (MIT Lisansı). Çimento mineralojisi, Ono mikroskopisi ve proses motoru uyarlaması: akaslan/clinker-mineralogy-atlas."
    }
  },

  en: {
    brand: {
      name: "Clinker & Cement Mineralogy Atlas",
      edition: "Process · Quality · Ono Microscopy",
      centerTag: "Microstructure ⇄ Kiln ⇄ Performance Bridge",
      loaderTitle: "Assembling Mineralogy Cockpit",
      loaderSub: "Building 108,000-particle crystal & phase field"
    },
    status: {
      live: "Simulation live",
      paused: "Motion paused",
      anatomy: "Petrographic callouts active",
      ono: "2D Ono Section Microscope",
      morphing: "Phase morphing in progress",
      activeMotion: "Crystal field motion active",
      suspendedMotion: "Crystal motion suspended",
      customSpecimen: "Custom Simulated Clinker"
    },
    controls: {
      view3D: "3D Particles",
      viewOno: "2D Ono Microscope",
      explode: "Explode Phases",
      simulator: "Process Simulator",
      academy: "Case Academy",
      methodology: "Methodology & Refs",
      driftTip: "Ambient rotation",
      pauseTip: "Pause motion",
      resumeTip: "Resume motion",
      anatomyPauseTip: "Paused by inspection",
      resetTip: "Reset camera view",
      anatomyTip: "Petrographic callouts",
      anatomyCloseTip: "Close callouts",
      infoExpand: "Expand petrographic details",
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
      legendItems: [
        { name: "Alite (C₃S)", color: "#7690a8", note: "Tan/blue euhedral hexagons" },
        { name: "Belite (C₂S)", color: "#a37038", note: "Amber twin-striated ovoids" },
        { name: "Aluminate (C₃A)", color: "#524d57", note: "Medium-dark interstitial laths" },
        { name: "Ferrite (C₄AF)", color: "#e0e5f0", note: "Bright high-reflectance matrix" },
        { name: "Free CaO", color: "#d98547", note: "Iridescent amber spheroids" },
        { name: "Pores", color: "#12151d", note: "Dark resin-filled voids" }
      ]
    },
    SPECIMENS: [
      {
        tag: "Specimen • 01 / Reference",
        title: "Ideal Portland Clinker",
        subtitle: "CEM I 42.5 R · Optimized Kiln & Rapid Quench",
        copy: "Reference clinker burned at 1450 °C (LSF 96, SM 2.45, AM 1.55) and quenched rapidly on the grate cooler. Sharp 24 µm pseudo-hexagonal Alite (C₃S) drives early strength while finely divided C₃A/C₄AF interstitials ensure balanced setting and easy grinding.",
        morphology: "24 µm euhedral Alite (birefringence 0.008), isolated striated β-Belite, micro-crystalline C₃A/C₄AF, < 0.9% dispersed f-CaO",
        process: "Fast preheating (>30 °C/min), optimal liquid phase (~25.2%), oxidizing burn (>2% O₂), rapid grate quench",
        quality: "2d 27–30 MPa, 28d >56 MPa, low finish grinding (~32 kWh/t), Le Chatelier < 1.5 mm",
        accent: "rgba(56, 189, 248, 0.96)",
        accentSoft: "rgba(56, 189, 248, 0.16)"
      },
      {
        tag: "Specimen • 02 / Kiln Fault",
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
        tag: "Specimen • 03 / Raw Mix & Burn",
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
        tag: "Specimen • 04 / Hydration",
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
        tag: "Specimen • 05 / Low-Carbon",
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
          copy: "Sharp-edged hexagonal prismatic Alite crystals with clean birefringence (0.008) indicate rapid heating and optimal burning.",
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
          processLink: "Low Bond work index (~32 kWh/t)"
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
          title: "Densified Ferrite Matrix", badge: "Dense Glassy Bond",
          copy: "Fluid melt fills inter-granular pores during prolonged heating, creating tough, abrasion-resistant nodules.",
          processLink: "Reduces finish mill throughput by 12–18%"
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
          title: "Underdeveloped Alite", badge: "Low Burn / Low Birefringence",
          copy: "At 1395 °C insufficient thermal energy prevents C₂S + f-CaO conversion, yielding sparse small Alite.",
          processLink: "Increase kiln/calciner thermal input & check coating"
        },
        {
          region: 2, hint: [-5.5, -5.2, 3.8], side: "left", lane: 1,
          title: "Poorly Wetted Matrix", badge: "High SM / Low Melt Volume",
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
          processLink: "Triples chloride-ion binding capacity in marine structures"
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
        { id: 4, code: "f-CaO", name: "f-CaO & MgO", color: "#ef4444", desc: "Soundness / burnability indicator" },
        { id: 5, code: "Pores", name: "Pores", color: "#2dd4bf", desc: "Grindability micro-pore network" }
      ],
      hydration: [
        { id: 0, code: "Clinker", name: "Clinker Core", color: "#f59e0b", desc: "Unreacted C₃S / C₂S grain cores" },
        { id: 1, code: "C-S-H", name: "C-S-H Gel", color: "#14b8a6", desc: "Strength-building fibrillar binder" },
        { id: 2, code: "AFt", name: "Ettringite (AFt)", color: "#7dd3fc", desc: "Acicular setting-control needles" },
        { id: 3, code: "Ca(OH)₂", name: "Portlandite", color: "#eab308", desc: "Hexagonal calcium hydroxide plates" },
        { id: 4, code: "SCM/SO₄", name: "SCM / Sulfate", color: "#c084fc", desc: "Pozzolan grains / sulfate reserve" },
        { id: 5, code: "Capillary", name: "Capillary Pore", color: "#3b82f6", desc: "Ion transport pore channels" }
      ]
    },
    simulator: {
      title: "Process, Chemistry & Quality Simulator",
      subtitle: "Real-time Bogue + Ono + plant KPI prediction",
      basisLabel: "Calculation Basis",
      basisClinker: "Clinker",
      basisCement: "Cement (ASTM)",
      basisHint: "Clinker: SO₃ is treated as alkali-bound. Cement: ASTM C150 Annex A1, all SO₃ as gypsum (−2.852·SO₃).",
      tabModuli: "Moduli (LSF · SM · AM)",
      tabOxides: "XRF Oxides %",
      presetsLabel: "Plant Recipes & Scenarios",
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
        lc3_green: "LC³ Low-Carbon"
      },
      chemSection: "Clinker Chemistry",
      processSection: "Kiln & Cooler Regime",
      hydrationSection: "Hydration & Green Cement",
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
        heatingRate: "Preheating / Sinter Rate",
        burningTemp: "Burning Zone Temp (°C)",
        coolingRate: "Cooler Quench Rate",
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
      applyBtn: "Generate & Morph 3D Microstructure",
      kpiSection: "Live Mineralogy & Plant KPI Forecast",
      kpiDisclaimer: "Semi-empirical educational model (Bogue + Lea-Parker + Ono principles)",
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
        co2: "CO₂ Intensity"
      },
      settingLabels: {
        normal: "Normal (145 min)",
        flash_set_risk: "Flash Set Risk!",
        false_set_risk: "False Set Risk!",
        retarded: "Retarded Set"
      },
      alerts: {
        OPTIMAL_CLINKER: "Chemistry, melt phase & quench balanced — reference clinker quality.",
        HIGH_FREE_CAO: "High Free CaO ({fcao}%)! Le Chatelier {lch} mm exceeds margin; check burn or raw meal fineness.",
        MODERATE_FREE_CAO: "Elevated Free CaO ({fcao}%) — monitor burner heat input or calcite coarseness.",
        LOW_LIQUID: "Low 1450 °C melt ({liq}%) — hard burning and unstable kiln coating risk.",
        HIGH_LIQUID: "Excess 1450 °C melt ({liq}%) — kiln ring, snowman and refractory attack risk.",
        COARSE_ALITE: "Coarse Alite ({size} µm) — mill energy climbing toward {kwh} kWh/t.",
        SLOW_COOLING: "Slow cooling — C₃S resorption & prismatic C₃A ({c3a}%) elevate slump-loss risk.",
        REDUCING_ATMOSPHERE: "Reducing CO kiln atmosphere ({co}%) — Fe³⁺ → Fe²⁺ decomposes Alite and lowers strength.",
        FLASH_SET: "Undersulfated or prismatic C₃A — severe flash-set hazard at concrete batching!",
        FALSE_SET: "Overheated finish mill (>115 °C) — dehydrated hemihydrate triggers false set!",
        COARSE_RAW_MEAL: "High >90/200 µm raw meal residue — Belite & Free CaO nests forming."
      }
    },
    academy: {
      title: "Case Academy",
      subtitle: "Inspect live shift telemetry in 3D & 2D Ono Microscope and diagnose the root cause",
      scoreLabel: "Solved Cases",
      telemetryTitle: "Lab & Process Telemetry",
      inspectHint: "Use the top bar to toggle 2D Ono Microscope or Explode Phases while inspecting crystal habits.",
      correctBadge: "Correct Root Cause!",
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
        prompt: "Despite ultra-low free lime (0.5%), 2-day strength dropped 4 MPa and finish mill power jumped to 41 kWh/t. 2D Ono reveals giant 58 µm Alite with corroded rims. What is the root cause and fix?",
        options: [
          {
            label: "A) Overburning + slow cooling: shorten the flame / trim fuel and increase the 1st cooler compartment cooling air.",
            correct: true,
            feedback: "Spot on! Ultra-low f-CaO often fools operators into thinking burning is 'great', while 1505 °C grows hard-to-grind 58 µm Alite and slow cooling resorbs Alite rims, hurting 2-day strength."
          },
          {
            label: "B) Raw meal is under-limed: push LSF from 96 to 102 and raise burning temperature further.",
            correct: false,
            feedback: "Incorrect! Raising LSF to 102 and heating harder worsens grinding energy and increases free lime."
          },
          {
            label: "C) Gypsum starvation: add 2% extra natural gypsum.",
            correct: false,
            feedback: "Incorrect! The root cause is crystal size and collapsed porosity (11%) reducing grindability and Alite surface reactivity, not sulfate setting control."
          }
        ]
      },
      {
        id: "case2",
        specimenIndex: 2,
        presetKey: "coarse_raw_meal",
        title: "Case 02 · Normal LSF Yet Le Chatelier > 11 mm!",
        telemetry: "LSF: 93.0 · f-CaO: 3.1% · >90 µm Residue: 18.5% · Le Chatelier: 11.4 mm (FAIL)",
        prompt: "LSF is a mild 93.0, yet free lime hits 3.1% with tight Belite nests and free lime islands in microscopy. What action fixes this?",
        options: [
          {
            label: "A) Grind cement finer to 4500 cm²/g Blaine.",
            correct: false,
            feedback: "Incorrect! Finer cement grinding does not eliminate clustered free lime expansion risk and only raises mill energy."
          },
          {
            label: "B) Tighten the raw mill classifier to cut coarse >90 µm quartz and >200 µm calcite.",
            correct: true,
            feedback: "Correct! Coarse quartz yields Belite nests and coarse calcite yields free lime islands. Improving raw meal fineness protects fuel and reduces Le Chatelier expansion without overheating the kiln."
          },
          {
            label: "C) Slow down cooler grates by 50%.",
            correct: false,
            feedback: "Incorrect! Slower cooling promotes C₃S → C₂S + free lime decomposition, worsening the problem."
          }
        ]
      },
      {
        id: "case3",
        specimenIndex: 3,
        presetKey: "high_alkali_flash",
        title: "Case 03 · Rapid Concrete Slump Loss in Transit",
        telemetry: "AM: 2.20 · Na₂Oeq: 1.25% · Clinker SO₃: 0.40% · Slow cooling · Vicat initial set: 25 min!",
        prompt: "Concrete stiffens rapidly in transit mixers. High alkali / low SO₃ combined with slow cooling produced prismatic/orthorhombic C₃A blades. What failed in hydration?",
        options: [
          {
            label: "A) Fast-reacting prismatic C₃A outpaces sulfate dissolution; restore quench cooling and balance clinker SO₃/alkalis and soluble hemihydrate for ettringite shielding.",
            correct: true,
            feedback: "Exactly! Low sulfatization + slow cooling forms reactive orthorhombic/prismatic C₃A that flashes without enough dissolved sulfate to form protective ettringite."
          },
          {
            label: "B) Alite is too low; raise kiln temperature to 1520 °C.",
            correct: false,
            feedback: "Incorrect! Flash set is driven by C₃A-sulfate kinetics, not low Alite."
          },
          {
            label: "C) Heat the finish mill to 145 °C to convert all gypsum into anhydrite.",
            correct: false,
            feedback: "Incorrect! Over-dehydrated gypsum creates false-set risk and further upsets the solubility balance."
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
            feedback: "Spot on! LC³ clay-limestone synergy transforms weak Ca(OH)₂ plates into space-filling C-A-S-H and monocarboaluminate, segmenting capillary pores and sustaining 28-day strength despite the clinker savings."
          },
          {
            label: "B) Calcined clay converts directly into Alite in concrete.",
            correct: false,
            feedback: "Incorrect! Pozzolans require Ca(OH)₂ released by clinker hydration to form secondary C-S-H."
          },
          {
            label: "C) Free lime is added intentionally to double the portlandite.",
            correct: false,
            feedback: "Incorrect! Excess free lime causes destructive expansion and fails soundness tests."
          }
        ]
      },
      {
        id: "case5",
        specimenIndex: 3,
        presetKey: "en_cem1_sr3",
        title: "Case 05 · Expansion and Cracking of Foundation Concrete in Sulfate Soil",
        telemetry: "AM: 0.85 · C₃A (Bogue): ≤ 3% · Exposure: sulfate-bearing groundwater · Target class: CEM I-SR3",
        prompt: "Foundation concrete in contact with sulfate-bearing groundwater shows expansion and cracking from delayed ettringite. Which clinker property do the EN 197-1 SR classes limit, and how do you achieve it in the kiln feed chemistry?",
        options: [
          {
            label: "A) Limit C₃A (≤ 3% for SR3): raise Fe₂O₃ and lower Al₂O₃ to reduce the alumina modulus (AM).",
            correct: true,
            feedback: "Correct! EN 197-1 limits clinker C₃A to 0% / ≤ 3% / ≤ 5% for SR 0 / SR 3 / SR 5. Since Bogue C₃A = 2.65·Al₂O₃ − 1.69·Fe₂O₃, lowering AM reduces it."
          },
          {
            label: "B) Raise C₃S by pushing LSF toward 100.",
            correct: false,
            feedback: "Incorrect! Sulfate attack targets C₃A and portlandite/monosulfate phases; more C₃S does not help and raises free lime risk."
          },
          {
            label: "C) Grind the cement finer to raise Blaine.",
            correct: false,
            feedback: "Incorrect! Finer grinding may raise early strength but does not remove C₃A-driven sulfate expansion."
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
            feedback: "Correct! Low LSF and high silica modulus give Belite-rich clinker; C₃S and C₃A release the most heat, at the cost of slower strength gain. (If a heat of hydration limit is specified, that test replaces the phase limits in ASTM C150.)"
          },
          {
            label: "B) Alite-rich clinker: raise LSF to 98 and increase Blaine (Type III approach).",
            correct: false,
            feedback: "Incorrect! High C₃S and fine grinding increase early heat release; that is the Type III (high early strength) approach."
          },
          {
            label: "C) Double the gypsum content.",
            correct: false,
            feedback: "Incorrect! Excess sulfate does not reduce heat and risks delayed ettringite and expansion."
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
            feedback: "Correct! Hemihydrate rapidly rehydrates to dihydrate and crystallizes in the mix, causing temporary stiffening (false set). Little heat and recovery on remixing are the typical signs."
          },
          {
            label: "B) Flash set: increase C₃A content.",
            correct: false,
            feedback: "Incorrect! Flash set shows strong heat evolution and does not recover with remixing; raising C₃A would make it worse."
          },
          {
            label: "C) Remove gypsum entirely.",
            correct: false,
            feedback: "Incorrect! Without gypsum, C₃A hydrates uncontrolled and causes flash set."
          }
        ]
      },
      {
        id: "case8",
        specimenIndex: 1,
        presetKey: "reducing_kiln",
        title: "Case 08 · Dark Clinker and Low Early Strength",
        telemetry: "Kiln outlet CO: 0.8% · Clinker color: dark brown-green · Low 2d strength · Elevated f-CaO",
        prompt: "High CO is measured at the kiln outlet, the clinker is darker than normal, and free lime rose. Microscopy shows decomposed Alite. What is the root cause?",
        options: [
          {
            label: "A) Reducing kiln atmosphere: Fe³⁺ → Fe²⁺ reduction decomposes Alite into C₂S + free lime; correct excess air (O₂) and burner/fuel balance.",
            correct: true,
            feedback: "Correct! Reducing conditions trigger Alite decomposition and color change; higher free lime and strength loss follow. The fix is combustion air and fuel/raw meal feed balance."
          },
          {
            label: "B) Reduce the cooler fan flow.",
            correct: false,
            feedback: "Incorrect! Slower cooling increases Alite decomposition; the problem originates from the burning zone atmosphere."
          },
          {
            label: "C) Lowering LSF is enough.",
            correct: false,
            feedback: "Incorrect! A reducing atmosphere decomposes Alite regardless of moduli; lowering LSF does not remove the root cause."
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
            feedback: "Correct! Melt rises with roughly 3.00·Al₂O₃ + 2.25·Fe₂O₃ + MgO + alkalis. Excess melt makes material sticky and builds rings; the target range is about 23–27%."
          },
          {
            label: "B) Add Fe₂O₃ to raise the melt further.",
            correct: false,
            feedback: "Incorrect! Raising an already high melt increases ring risk."
          },
          {
            label: "C) Only change the cooler speed.",
            correct: false,
            feedback: "Incorrect! Ring formation relates to burning-zone melt quantity and viscosity, not the cooler."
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
            feedback: "Correct! Bogue is a calculation, not a measurement; solid solution, free lime and insoluble residue corrections add uncertainty. Because the reported direction of the bias varies between studies, no one-way correction should be assumed."
          },
          {
            label: "B) XRD is always wrong; only trust Bogue.",
            correct: false,
            feedback: "Incorrect! XRD measures phase amounts directly, but it also carries calibration and sample-preparation uncertainty. Use both together."
          },
          {
            label: "C) The gap only comes from laboratory calibration error.",
            correct: false,
            feedback: "Incorrect! Calibration error is one cause, but Bogue's own assumptions create deviations by themselves."
          }
        ]
      }
    ],
    METHODOLOGY: {
      title: "Scientific Methodology, References & License",
      disclaimer: "This cockpit is a semi-empirical educational and process-visualization tool. Predicted strengths, grindability, and soundness reflect industry trends and vary with local raw mix mineralogy and mill circuits; it supports petrographic and root-cause reasoning alongside laboratory XRD and EN 196 physical testing.",
      equations: [
        "LSF (Lea-Parker): 100 · CaO / (2.8 · SiO₂ + 1.18 · Al₂O₃ + 0.65 · Fe₂O₃)",
        "Bogue Effective CaO (ASTM C150 Annex A1 adaptation): CaO_eff = CaO_total − f-CaO − 0.700 · max(0, SO₃ − 1.292 · Na₂Oeq)",
        "1450 °C Liquid Phase: 3.00 · Al₂O₃ + 2.25 · Fe₂O₃ + MgO + Na₂Oeq (Target: 23–27%)",
        "Ono Petrography: Alite size tracks heating rate, birefringence tracks peak temp, Belite rim & C₃A habit track cooling rate."
      ],
      references: [
        "ASTM C150/C150M — Standard Specification for Portland Cement (current edition): Annex A1 potential phase (Bogue) calculation, Tables 1–2 chemical limits",
        "EN 197-1 — Cement – Part 1: Composition, specifications and conformity criteria for common cements (Clause 5.2.1 clinker requirements, SR classes)",
        "EN 196-2 — Methods of testing cement – Part 2: Chemical analysis of cement",
        "ASTM C1356 (microscopical point-count phase determination) and ASTM C1365 (XRD phase determination) — current editions",
        "P.E. Stutzman, J.S. Heckert, D.B. Tebbe, S. Leigh (2014) — Uncertainty in Bogue-calculated phase composition of hydraulic cements, Cement and Concrete Research 61–62, 40–48",
        "K. Scrivener, F. Martirena, S. Bishnoi, S. Maity (2018) — Calcined clay limestone cements (LC³), Cement and Concrete Research 114, 49–56",
        "GCCA — Cement CO₂ and Energy Protocol (clinker CO₂ calculation)",
        "P.C. Hewlett, M. Liska (Eds.) (2019) — Lea's Chemistry of Cement and Concrete (5th Ed.), Elsevier",
        "H.F.W. Taylor (1997) — Cement Chemistry (2nd Ed.), Thomas Telford",
        "Original sources of the Ono microscopy method: Y. Ono (1981), ICMA; D.H. Campbell (1999), PCA"
      ],
      credit: "Original 3D WebGL particle/morphing engine by iamtechartist/human-cell-visualizer (MIT License). Clinker mineralogy, Ono microscopy & cement process engine adapted in akaslan/clinker-mineralogy-atlas."
    }
  }
};

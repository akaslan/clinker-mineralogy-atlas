/**
 * Bilingual (TR default + EN) Cement Mineralogy, Campbell/Ono Petrography,
 * Process Telemetry, and Plant Troubleshooting Dictionary.
 * Maintains 100% key parity between `tr` and `en`.
 * Terminology verified against Türkçimento (TÇMB), ÇEİS, TS EN 197-1,
 * TS EN 197-5:2021, TS EN 196-1/3/6, Ono (1981), Campbell (1999), and Taylor (1997).
 */

export const I18N = {
  tr: {
    brand: {
      name: "Klinker & Çimento Mineraloji Atlası",
      edition: "Proses · Kalite · Petrografi & Ono",
      centerTag: "Mikro Yapı ⇄ Fırın ⇄ Performans Köprüsü",
      loaderTitle: "Mineraloji Kokpiti Hazırlanıyor",
      loaderSub: "108.000 kristal parçacığı ve faz ağı kuruluyor"
    },
    status: {
      live: "Simülasyon canlı",
      paused: "Hareket duraklatıldı",
      anatomy: "Petrografik inceleme aktif",
      ono: "2D Parlatılmış Kesit Mikroskobu",
      morphing: "Faz dönüşümü sürüyor",
      activeMotion: "Kristal alan hareketi aktif",
      suspendedMotion: "Kristal hareketi duraklatıldı",
      customSpecimen: "Özel Simülasyon Klinkeri",
      customCopy: "C₃S {c3s}% · C₂S {c2s}% · C₃A {c3a}% · C₄AF {c4af}% · S.CaO {fcao}%.",
      customMorph: "Alit {alite} µm · Çift kırılım Δn {biref} · Porozite %{por}",
      customProc: "1450 °C Sıvı Faz: %{liq} · SCM İkamesi: %{scm}",
      customQual: "2g {s2} MPa · 28g {s28} MPa · Öğütme {kwh} kWh/t"
    },
    controls: {
      view3D: "3D Parçacık",
      viewOno: "2D Parlatılmış Kesit",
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
      hint: "Sürükle: döndür · Tekerlek: yakınlaş<br />← →: numune · M: Kesit · E: faz ayır · Boşluk: duraklat"
    },
    info: {
      phaseFilterTitle: "Faz İzolasyonu (Tıkla)",
      morphologyLabel: "Petrografi",
      processLabel: "Proses İzi",
      qualityLabel: "Kalite Etkisi",
      phaseShareLabel: "Faz Dağılımı",
      allPhases: "Tümü"
    },
    ono: {
      sliceLabel: "Kesit Derinliği (Z)",
      scaleText: "50 µm · Parlatılmış Kesit (HF Buharı / Nital Dağlama)",
      legendTitle: "Reflekte Işık Renk Anahtarı",
      legendItems: [
        { name: "Alit (C₃S)", color: "#7690a8", note: "Mavi-kahve köşeli altıgenler" },
        { name: "Belit (C₂S)", color: "#a37038", note: "İkiz lamelli amber yuvarlaklar" },
        { name: "Alüminat (C₃A)", color: "#524d57", note: "Koyu gri ara matris / çıtalar" },
        { name: "Alüminoferrit (C₄AF)", color: "#e0e5f0", note: "Yüksek yansımalı parlak beyaz" },
        { name: "Serbest Kireç (S.CaO)", color: "#d98547", note: "Hareli (iridesan) amber kürecikler" },
        { name: "Gözenek", color: "#12151d", note: "Koyu reçine boşluklar" }
      ]
    },
    SPECIMENS: [
      {
        tag: "Numune • 01 / Referans",
        title: "İdeal Portland Klinkeri",
        subtitle: "CEM I 42.5 R · Optimize Fırın & Ani Soğutma",
        copy: "LSF 96, SM 2.45 ve ALM 1.55 hedefleriyle 1450 °C'de tam pişirilip ızgara soğutucuda ani soğutulmuş referans klinker. 24 µm boyutunda keskin psödo-hekzagonal Alit (C₃S) kristalleri erken dayanımı taşırken, ince dağılımlı ara faz (C₃A + C₄AF) dengeli priz ve düşük değirmen enerjisi sağlar.",
        morphology: "24 µm keskin kenarlı Alit (çift kırılım Δn 0.008), ince lamelli izole β-Belit, mikro-kristalin C₃A/C₄AF matrisi, < %0.9 dağınık S.CaO",
        process: "Yüksek ısıtma hızı (>30 °C/dk), dengeli sıvı faz (~%25.2), oksitleyici yanma (>%2 O₂), hızlı ani soğutma (quench)",
        quality: "2 gün 27–30 MPa, 28 gün >56 MPa (TS EN 196-1), düşük Bond İş İndeksi (~32 kWh/t), Le Chatelier < 1.5 mm (TS EN 196-3)",
        accent: "rgba(56, 189, 248, 0.96)",
        accentSoft: "rgba(56, 189, 248, 0.16)"
      },
      {
        tag: "Numune • 02 / Proses Arızası",
        title: "Aşırı Pişmiş & Yavaş Soğumuş",
        subtitle: "1505 °C Uzun Bölge · Kötü Öğütülebilirlik & Priz Riski",
        copy: "Yüksek alev sıcaklığı ve yavaş ısıtmada Alit kristalleri birleşerek 55–65 µm dev boyutlara büyür. Soğutucu girişindeki yavaş soğuma ise C₃S kenarlarını kemirerek ikincil Belit + Serbest Kirece geri bozundurur ve iri prizmatik C₃A çıtaları oluşturur.",
        morphology: "58 µm dev Alit (kemirilmiş kenarlar), kenarları saçaklı Belit, iri iğnemsi/çıtamsı C₃A matrisi, düşük açık porozite (%11)",
        process: "Uzun yüksek sıcaklık bölgesi (1505 °C), yavaş ön ısıtma ve yavaş birincil soğutma (<15 °C/dk)",
        quality: "+8–11 kWh/t Bond İş İndeksi (BWi) artışı, 2g dayanımında -4 MPa kayıp, beton santralinde ani kıvam (slump) kaybı",
        accent: "rgba(251, 146, 60, 0.96)",
        accentSoft: "rgba(251, 146, 60, 0.16)"
      },
      {
        tag: "Numune • 03 / Hammadde & Pişme",
        title: "Homojensiz Farin / Düşük Pişme",
        subtitle: "90 µm Elek Bakiyesi Yüksek · Belit & S.CaO Kümeleri",
        copy: "Farindeki iri kuvars (>45 µm) ve iri kalsit (>125 µm) taneleri sinterleme bölgesinde tamamen çözünemez. Yerinde üzüm salkımı gibi Belit yuvaları ve sıkı Serbest Kireç (S.CaO) adacıkları kalır; S.CaO yüksek çıkarken Le Chatelier genleşme testi bozulur.",
        morphology: "Sıkı kümelenmiş (nested) Belit yuvaları, yoğun S.CaO kümeleri (%3.1), az ve küçük gelişmiş Alit, yüksek porozite (%24)",
        process: "Yüksek 90/200 µm farin elek bakiyesi, yetersiz fırın bölgesi sıcaklığı (1395 °C) veya düşük LSF homojenitesi",
        quality: "Le Chatelier > 10 mm genleşme tehlikesi (TS EN 197-1 & TS EN 196-3 ret), yüksek erken porozite, düşük 2g ve 28g dayanım",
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
        quality: "Etrenjit priz kontrolünü (TS EN 196-3), C-S-H jel yoğunluğu nihai basınç dayanımını ve geçirimsizliği belirler",
        accent: "rgba(45, 212, 191, 0.96)",
        accentSoft: "rgba(45, 212, 191, 0.16)"
      },
      {
        tag: "Numune • 05 / Yeşil Çimento",
        title: "Düşük Karbonlu Puzolanik / LC³",
        subtitle: "TS EN 197-5 CEM II/C-M · %40 SCM (Kalsine Kil · Cüruf · Uçucu Kül)",
        copy: "TS EN 197-5:2021 (CEM II/C-M Q-LL ve CEM VI) kapsamında klinker faktörünü %50–64 bandına düşüren kalsine kil (Q), granüle yüksek fırın cürufu (S) ve uçucu kül (V) katkılı yeni nesil matris. Zayıf Portlandit Ca(OH)₂ plakaları puzolanik tepkimeyle tüketilerek ikincil C-(A)-S-H ve karboalüminatlara dönüşür.",
        morphology: "İçi boş küresel uçucu kül, köşeli cüruf, katmanlı kalsine kil plakaları, aşınmış küçük Ca(OH)₂, sıkılaşmış ikincil C-A-S-H ağı",
        process: "Dolgu çekirdeklenme etkisi + geç puzolanik silika/alümina tepkimesi ile kapiler gözeneklerin tıkanması (LC³ sinerjisi)",
        quality: "~%35 daha düşük kg CO₂/ton çimento (GCCA GNR hedefleriyle uyumlu), üstün klorür/sülfat dayanıklılığı, güçlü 28–90g dayanım",
        accent: "rgba(52, 211, 153, 0.96)",
        accentSoft: "rgba(52, 211, 153, 0.16)"
      }
    ],
    ANNOTATIONS: [
      [
        {
          region: 0, hint: [4.2, 6.4, 3.8], side: "right", lane: 0,
          title: "Alit (C₃S) Kristali", badge: "24 µm · Psödo-Hekzagonal",
          copy: "Keskin yüzlü, yüksek çift kırılımlı (birefranjans Δn = 0.008) altıgen prizmatik Alit kristalleri hızlı ısıtma ve ideal pişme sıcaklığını gösterir.",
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
          copy: "Ani soğutma sayesinde iri prizmatik çıtalara dönüşemeden ince dağılmış kübik/ortorombik C₃A fazı.",
          processLink: "Alçı ile dengeli Etrenjit oluşumu · kontrollü priz"
        },
        {
          region: 3, hint: [-7.4, -4.5, 2.5], side: "left", lane: 1,
          title: "Alüminoferrit (C₄AF)", badge: "Yüksek Yansıma · 1450 °C Akışkan",
          copy: "Döner fırında 1450 °C sıvı fazını (%23–27) oluşturarak sinterlemeyi ve kararlı fırın kabuğu (anzast) oluşumunu sağlayan demir-alüminat matrisi.",
          processLink: "ALM/AM (Alüminyum Modülü) ile fırın kabuğu (anzast) ve yanma kontrolü"
        },
        {
          region: 4, hint: [3.2, -9.2, 4.1], side: "right", lane: 2,
          title: "Dağınık Serbest Kireç", badge: "< %0.9 Güvenli S.CaO Sınırı",
          copy: "İzole, küçük kürecikler halinde kalan eser serbest kireç; aşırı yanma olmadan tam reaksiyon sağlandığını gösterir.",
          processLink: "Le Chatelier hacim sabitliği (< 1.5 mm) güvencesi"
        },
        {
          region: 5, hint: [-4.1, -9.8, -3.5], side: "left", lane: 2,
          title: "İdeal Açık Porozite", badge: "%16–18 Öğütülebilir Gözenek",
          copy: "Kristaller arası dengeli mikro gözenek ağı, çimento değirmeninde klinker kırılganlığını koruyarak enerji tasarrufu sağlar.",
          processLink: "Bond İş İndeksi (BWi) optimizasyonu (~32 kWh/t)"
        }
      ],
      [
        {
          region: 0, hint: [5.5, 5.8, 3.0], side: "right", lane: 0,
          title: "Dev / Birleşmiş Alit", badge: "58 µm · Aşırı Pişme İzi",
          copy: "Yüksek sıcaklıkta uzun bekleme sonucu küçük kristalleri yutarak büyüyen dev Alit taneleri erken reaktiviteyi ve kırılganlığı düşürür.",
          processLink: "Bilyalı/dikey değirmen kWh/ton (BWi) artışının birincil nedeni"
        },
        {
          region: 0, hint: [-4.8, 7.2, 2.8], side: "left", lane: 0,
          title: "Bozunmuş Alit Kenarı", badge: "C₃S → İkincil C₂S + S.CaO",
          copy: "1250 °C altında yavaş soğuma sırasında Alit kenarlarının kemirilip ikincil Belit ve serbest kirece dönüşüm zonu.",
          processLink: "2 günlük erken dayanımda -4 MPa kayıp"
        },
        {
          region: 1, hint: [-7.2, -1.6, 3.5], side: "left", lane: 1,
          title: "Saçaklı Belit (Ragged)", badge: "Yavaş Soğuma İmza Morfolojisi",
          copy: "Düzgün yuvarlak sınırı bozularak dişli/saçaklı hale gelmiş Belit taneleri, soğutucu ilk ızgaralarında yetersiz ani hava soğutmasını ele verir.",
          processLink: "Soğutucu 1. bölme fan debisi / yatak kalınlığı kontrolü"
        },
        {
          region: 2, hint: [7.8, -2.5, -2.2], side: "right", lane: 1,
          title: "Prizmatik C₃A Çıtaları", badge: "Ani Priz & Su İhtiyacı Riski",
          copy: "Yavaş soğumada sıvı fazdan büyüyen iri çubuksu/prizmatik C₃A kristalleri alçıya doymadan ani hidratasyon başlatabilir.",
          processLink: "Beton santralinde ani kıvam (slump) kaybı"
        },
        {
          region: 3, hint: [2.8, -8.8, 3.6], side: "right", lane: 2,
          title: "Yoğunlaşmış Alüminoferrit", badge: "Düşük Gözenekli Sert Matris",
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
          processLink: "Farin değirmeni seperatör ayarı · 90 µm elek bakiyesi düşürülmeli"
        },
        {
          region: 4, hint: [9.2, 5.0, -3.5], side: "right", lane: 0,
          title: "Serbest Kireç Adacığı", badge: "%3.1 Kümelenmiş S.CaO",
          copy: "İri kalsit tanelerinden geriye kalan sıkı kümelenmiş sönmemiş CaO yuvaları, sonradan suyla hacimce ~2 kat genleşir.",
          processLink: "Kritik Le Chatelier > 10 mm genleşme uyarısı (TS EN 196-3)"
        },
        {
          region: 0, hint: [2.5, 6.8, 4.2], side: "right", lane: 1,
          title: "Zayıf Gelişmiş Alit", badge: "Düşük Sinterleme / Düşük Δn",
          copy: "1395 °C yetersiz yanma sıcaklığında C₂S + S.CaO reaksiyonu tamamlanamadığı için Alit oranı düşük ve boyutları küçüktür.",
          processLink: "Kalsinatör / ana brülör yakıt beslemesi artırılmalı"
        },
        {
          region: 2, hint: [-5.5, -5.2, 3.8], side: "left", lane: 1,
          title: "Dağınık Ham Ara Faz", badge: "Yetersiz Sıvı Faz Islatması",
          copy: "Yüksek silikat modülü (SM) ve düşük sıcaklık nedeniyle kristal sınırlarını tam ıslatamayan ara faz kanalları.",
          processLink: "Silikat modülü (SM) veya demir cevheri dozajı gözden geçirilmeli"
        },
        {
          region: 4, hint: [-10.5, -3.0, 4.0], side: "left", lane: 2,
          title: "Periklaz (MgO) Kristalleri", badge: "Oktahedral Geç Genleşme",
          copy: "Klinkerde çözünmeyen serbest MgO oktahedralleri aylar süren yavaş Mg(OH)₂ genleşmesine yol açabilir.",
          processLink: "TS EN 197-1 %5.0 MgO sınırı & ani soğutma ile MgO'yu küçük tutma"
        },
        {
          region: 5, hint: [4.0, -9.2, -2.5], side: "right", lane: 2,
          title: "Yüksek Açık Porozite (%24)", badge: "Tozumalı Klinker (Dusty)",
          copy: "Tam sinterlenememiş klinker kolay öğütülse de fırında aşırı tozuma ve düşük dayanım üretir.",
          processLink: "Fırın içi yanma ve farin silo homojenizasyonu iyileştirilmeli"
        }
      ],
      [
        {
          region: 0, hint: [-4.5, 4.2, 2.0], side: "left", lane: 0,
          title: "Hidrate Olmamış Çekirdek", badge: "Kalan C₃S / C₂S Rezervi",
          copy: "İç ürün C-S-H kabuğu içinde hapsolmuş anhidröz klinker çekirdeği; aylar boyunca yavaş difüzyonla dayanım vermeye devam eder.",
          processLink: "Blaine inceliği (TS EN 196-6, cm²/g) çekirdek tüketim hızını belirler"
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
          processLink: "Asit/sülfat saldırısına açık faz · Puzolan/SCM ile tüketilebilir"
        },
        {
          region: 4, hint: [3.2, -8.5, 2.8], side: "right", lane: 2,
          title: "Sülfat / Alçı Rezervi", badge: "Çözünen SO₄²⁻ Kaynağı",
          copy: "Değirmen sıcaklığı >115 °C'ye çıkarsa alçıtaşı hemihidrata dönüşüp erken su tutarak yalancı priz (false set) oluşturabilir.",
          processLink: "Değirmen çıkış sıcaklığı & iç su soğutma kontrolü"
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
          title: "SCM Puzolan Taneleri", badge: "Kalsine Kil (Q) · Cüruf (S) · Uçucu Kül (V)",
          copy: "Küresel uçucu kül, köşeli cüruf ve katmanlı metakaolin plakaları yüksek yüzey alanıyla ikincil çekirdeklenme noktaları sunar.",
          processLink: "TS EN 197-5 CEM II/C-M ile -%35 CO₂ azaltımı"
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
          copy: "Kalsine kil (Q) + ince kalker (LL) birlikte kullanıldığında oluşan hemi/monokarboalüminat fazları gözenek hacmini doldurur.",
          processLink: "TS EN 197-5 CEM II/C-M (Q-LL) LC³ mekanizması"
        },
        {
          region: 0, hint: [1.5, -8.5, 3.2], side: "right", lane: 2,
          title: "Klinker Çekirdeği", badge: "Hızlanan Erken Hidratasyon",
          copy: "SCM tanelerinin sağladığı dolgu (filler) etkisi, azalan klinker miktarına rağmen kalan Alitin daha hızlı hidrate olmasını sağlar.",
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
        { id: 3, code: "C₄AF", name: "Alüminoferrit (C₄AF)", color: "#94a3b8", desc: "1450 °C sıvı faz & fırın kabuğu (anzast) matrisi" },
        { id: 4, code: "S.CaO", name: "S.CaO & MgO", color: "#ef4444", desc: "Genleşme / pişme kalitesi göstergesi" },
        { id: 5, code: "Gözenek", name: "Gözenek", color: "#2dd4bf", desc: "Öğütülebilirlik mikro gözenek ağı" }
      ],
      hydration: [
        { id: 0, code: "Klinker", name: "Klinker Çekirdeği", color: "#f59e0b", desc: "Kalan C₃S / C₂S anhidröz çekirdeği" },
        { id: 1, code: "C-S-H", name: "C-S-H Jeli", color: "#14b8a6", desc: "Dayanım sağlayan lifli bağlayıcı ağ" },
        { id: 2, code: "AFt", name: "Etrenjit (AFt)", color: "#7dd3fc", desc: "Işınsal priz düzenleyici iğneler" },
        { id: 3, code: "Ca(OH)₂", name: "Portlandit", color: "#eab308", desc: "Altıgen kalsiyum hidroksit plakaları" },
        { id: 4, code: "SCM/SO₄", name: "SCM / Sülfat", color: "#c084fc", desc: "Puzolanik taneler / sülfat rezervi" },
        { id: 5, code: "Kapiler", name: "Kapiler Ağ", color: "#3b82f6", desc: "İyon difüzyon kanalları" }
      ]
    },
    simulator: {
      title: "Proses, Kimya & Kalite Simülatörü",
      subtitle: "Gerçek zamanlı Bogue + Ono/Campbell + fabrika KPI öngörüsü",
      tabModuli: "Modüller (LSF · SM · ALM)",
      tabOxides: "XRF Oksit %",
      presetsLabel: "Hızlı Fabrika Reçeteleri",
      presets: {
        cem1_ideal: "CEM I Referans",
        overburned_slow_cool: "Aşırı Pişme + Yavaş Soğuma",
        coarse_raw_meal: "İri Farin / Yüksek S.CaO",
        sr_low_c3a: "Sülfata Dayanıklı (SR)",
        high_alkali_flash: "Yüksek Alkali / Ani Priz",
        lc3_green: "LC³ Yeşil Çimento (EN 197-5)"
      },
      chemSection: "Klinker Kimyası",
      processSection: "Fırın & Soğutucu Rejimi",
      hydrationSection: "Hidratasyon & Yeşil Çimento",
      fields: {
        lsf: "LSF (Kireç Doygunluk Faktörü)",
        sm: "SM (Silikat Modülü)",
        am: "ALM / AM (Alüminyum Modülü)",
        cao: "Toplam CaO (%)",
        sio2: "SiO₂ (%)",
        al2o3: "Al₂O₃ (%)",
        fe2o3: "Fe₂O₃ (%)",
        freeCaO: "Serbest Kireç — S.CaO (%)",
        mgo: "MgO (%)",
        so3: "Klinker SO₃ (%)",
        na2oeq: "Eşdeğer Alkali Na₂Oeq (%)",
        heatingRate: "Ön Isıtma / Sinter Hızı",
        burningTemp: "Sinter Bölgesi Sıcaklığı (°C)",
        coolingRate: "Soğutucu Ani Soğutma Hızı",
        reducingLevel: "İndirgeyici Atmosfer (CO)",
        rawMealCoarseness: "Farin 90/200 µm Elek Bakiyesi",
        hydrationStage: "Hidratasyon Süresi (0 → 28 Gün)",
        sulfateBalance: "Alçıtaşı / Sülfat Dengesi",
        scmPercent: "SCM İkame Oranı (%)"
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
      kpiDisclaimer: "Yarı-ampirik eğitim modeli (Bogue + Lea-Parker + Ono/Campbell prensipleri)",
      kpis: {
        c3s: "Alit (C₃S)",
        c2s: "Belit (C₂S)",
        c3a: "Alüminat (C₃A)",
        c4af: "Alüminoferrit (C₄AF)",
        liquid: "1450°C Sıvı Faz",
        aliteUm: "Alit Boyutu",
        str2d: "2 Gün Dayanım",
        str28d: "28 Gün Dayanım",
        grind: "Öğütme (BWi Tahmini)",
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
        OPTIMAL_CLINKER: "Kimya, sıvı faz ve ani soğutma dengeli — referans klinker kalitesi.",
        HIGH_FREE_CAO: "Yüksek Serbest Kireç S.CaO ({fcao}%)! Le Chatelier genleşmesi {lch} mm sınırında; pişme veya farin inceliğini kontrol edin.",
        MODERATE_FREE_CAO: "Orta düzeyde Serbest Kireç S.CaO ({fcao}%) — brülör ısısı veya kireçtaşı tane boyutunu izleyin.",
        LOW_LIQUID: "Düşük 1450 °C sıvı fazı ({liq}%) — zor pişen farin ve kararsız fırın kabuğu (anzast) riski.",
        HIGH_LIQUID: "Aşırı 1450 °C sıvı fazı ({liq}%) — döner fırında ring, snowman ve refrakter aşınma riski.",
        COARSE_ALITE: "Aşırı iri Alit ({size} µm) — öğütme enerjisi {kwh} kWh/t seviyesine tırmanıyor.",
        SLOW_COOLING: "Yavaş soğutma — Alit bozunumu ve prizmatik C₃A ({c3a}%) nedeniyle ani kıvam (slump) kaybı riski.",
        REDUCING_ATMOSPHERE: "İndirgeyici CO atmosferi (%{co}) — Fe³⁺ → Fe²⁺ indirgenmesi Aliti bozundurarak dayanımı düşürür.",
        FLASH_SET: "Yetersiz sülfat veya yüksek prizmatik C₃A — beton santralinde ani priz (flash set) tehlikesi!",
        FALSE_SET: "Değirmen aşırı sıcak (>115 °C) — dehidrate alçı nedeniyle yalancı priz (false set) riski!",
        COARSE_RAW_MEAL: "Yüksek farin 90/200 µm elek bakiyesi — mikroskopta Belit & Serbest Kireç kümeleri oluşuyor."
      }
    },
    academy: {
      title: "Fabrika Arıza Teşhis Akademisi",
      subtitle: "Gerçek vardiya verisini 3D & 2D Parlatılmış Kesitte incele, kök nedeni bul",
      scoreLabel: "Tamamlanan Vaka",
      telemetryTitle: "Vardiya Laboratuvar & Proses Verisi",
      inspectHint: "Üstteki araçlarla 2D Parlatılmış Kesit veya Faz Ayrıştırmayı açıp kristalleri inceleyebilirsiniz.",
      correctBadge: "Doğru Teşhis!",
      wrongBadge: "Tekrar Değerlendir",
      nextCase: "Sonraki Vaka →"
    },
    ACADEMY_CASES: [
      {
        id: "case1",
        specimenIndex: 1,
        presetKey: "overburned_slow_cool",
        title: "Vaka 01 · Dayanım Düşüşü & Yüksek Değirmen kWh/t",
        telemetry: "LSF: 95.5 · S.CaO: %0.5 · Blaine: 3500 cm²/g (TS EN 196-6) · 2g Dayanım: -4.1 MPa · Değirmen: +9 kWh/t",
        prompt: "Serbest Kireç (S.CaO) çok düşük (%0.5) olmasına rağmen 2 günlük dayanım 4 MPa düştü ve çimento değirmeni özgül enerjisi 41 kWh/t'a çıktı. 2D Parlatılmış Kesitte dev (58 µm) Alit ve kemirilmiş kenarlar görülüyor. Kök neden ve aksiyon nedir?",
        options: [
          {
            label: "A) Aşırı pişme + yavaş soğutma: Alev boyu kısaltılıp yakıt düşürülmeli, 1. soğutucu bölme ani hava soğutması (quench) artırılmalı.",
            correct: true,
            feedback: "Kesinlikle doğru! %0.5 S.CaO çoğu mühendisi 'harika pişmiş' diye yanıltır; oysa aşırı sıcak (1505 °C) Alitleri dev boyutlara büyütüp gözenekleri kapatarak Bond İş İndeksini (BWi) yükseltir, yavaş soğutma ise C₃S yüzeyini bozundurarak 2g dayanımını düşürür."
          },
          {
            label: "B) Farin kireç oranı düşük: LSF 96'dan 102'ye çıkarılmalı ve fırın sıcaklığı daha da yükseltilmeli.",
            correct: false,
            feedback: "Yanlış! LSF'i 102'ye çekmek ve fırını daha da ısıtmak aşırı pişmeyi ve öğütme enerjisi sorununu ağırlaştırır, ayrıca serbest kireç patlamasına yol açar."
          },
          {
            label: "C) Alçıtaşı yetersiz: Çimentoya %2 ekstra doğal alçı ilave edilmeli.",
            correct: false,
            feedback: "Yanlış! Sorun priz değil; 58 µm iri Alit kristalleri ve %11'e düşmüş porozite kaynaklı mekanik sertlik ve düşük Alit yüzey reaktivitesidir."
          }
        ]
      },
      {
        id: "case2",
        specimenIndex: 2,
        presetKey: "coarse_raw_meal",
        title: "Vaka 02 · LSF Normal ama Le Chatelier > 11 mm!",
        telemetry: "LSF: 93.0 · S.CaO: %3.1 · 90 µm Elek Bakiyesi: %18.5 · Le Chatelier: 11.4 mm (TS EN 196-3 RED)",
        prompt: "Kimyasal modüller (LSF 93) tamamen normalken klinker Serbest Kireci %3.1 çıktı ve 3D/2D kesitte sıkı Belit kümeleri ile S.CaO adacıkları var. Ne yapılmalı?",
        options: [
          {
            label: "A) Çimento değirmeninde Blaine değerini 4500 cm²/g'a çıkarmak.",
            correct: false,
            feedback: "Yanlış! Çimentoyu daha ince öğütmek kümelenmiş S.CaO genleşme riskini ortadan kaldırmaz, sadece değirmen maliyetini artırır."
          },
          {
            label: "B) Farin değirmeni seperatörünü sıkarak >90 µm ve >200 µm kuvars/kalsit kalıntısını düşürmek.",
            correct: true,
            feedback: "Doğru teşhis! İri kuvars Belit yuvalarına, iri kalsit ise Serbest Kireç adacıklarına dönüşür. Fırını aşırı yakmak yerine farini inceltmek hem yakıtı korur hem Le Chatelier genleşmesini TS EN 197-1 sınırının (<10 mm, ideal <2 mm) altına indirir."
          },
          {
            label: "C) Soğutucu hızını %50 yavaşlatmak.",
            correct: false,
            feedback: "Yanlış! Yavaş soğutma C₃S'i C₂S + S.CaO'ya bozundurarak serbest kireç sorununu daha da büyütür."
          }
        ]
      },
      {
        id: "case3",
        specimenIndex: 3,
        presetKey: "high_alkali_flash",
        title: "Vaka 03 · Beton Santralinden Ani Kıvam (Slump) Kaybı Şikayeti",
        telemetry: "ALM: 2.20 · Na₂Oeq: %1.25 · Klinker SO₃: %0.40 · Soğutucu çıkış: Yavaş · Vicat İlk Priz: 25 dk!",
        prompt: "Mikser kamyonu şantiyeye varmadan beton sertleşiyor. Klinker yüksek alkalili ve sülfatça fakir; 2D Parlatılmış Kesitte iri prizmatik/ortorombik C₃A çıtaları görülüyor. Hidratasyon mekanizmasında ne eksik?",
        options: [
          {
            label: "A) Prizmatik/ortorombik C₃A çok hızlı su çekiyor; klinker SO₃/alkali dengesi ve çözünür alçı/hemihidrat optimizasyonu ile hızlı Etrenjit kalkanı kurulmalı.",
            correct: true,
            feedback: "Tam isabet! Düşük sülfatizasyon + yavaş soğuma ortorombik/prizmatik C₃A oluşturur. Çözünür sülfat hızı yetersiz kalınca C₃A hemen hidrate olup ani prize (flash set) yol açar. Ani soğutma iyileştirilmeli ve optimum sülfat dengesi sağlanmalıdır."
          },
          {
            label: "B) Alit oranı çok düşük; fırın sıcaklığı 1520 °C'ye çıkarılmalı.",
            correct: false,
            feedback: "Yanlış! Ani prizin sorumlusu C₃S değil, C₃A–sülfat dengesizliğidir."
          },
          {
            label: "C) Çimento değirmeni sıcaklığı 145 °C'ye çıkarılarak alçının tamamı anhidrite yakılmalı.",
            correct: false,
            feedback: "Yanlış! Aşırı dehidrate alçı yalancı priz (false set) yaratır ve çözünürlük dengesini daha da bozar."
          }
        ]
      },
      {
        id: "case4",
        specimenIndex: 4,
        presetKey: "lc3_green",
        title: "Vaka 04 · TS EN 197-5 CEM II/C-M (%40 SCM / LC³) ile 28g Dayanımı Korumak",
        telemetry: "Klinker %55 · Kalsine Kil (Q) %30 · İnce Kalker (LL) %15 · Hedef: 42.5 MPa @ 28 gün · -%35 CO₂",
        prompt: "TS EN 197-5 kapsamında klinker %40 azaltıldığında 28 gün dayanımı ve klorür direncini koruyan mikro yapı mekanizması Numune 05'te nasıl gerçekleşir?",
        options: [
          {
            label: "A) Kalsine kildeki (metakaolin) reaktif alümina ve silika, Portlandit Ca(OH)₂'yi tüketip ikincil C-(A)-S-H ve karboalüminat üreterek kapiler gözenekleri tıkar.",
            correct: true,
            feedback: "Mükemmel! LC³ kimyasında kalsine kil + kireçtaşı sinerjisi zayıf Ca(OH)₂ plakalarını yoğun ikincil C-A-S-H ve monokarboalüminatlara dönüştürerek kapiler ağı keser ve klinker tasarrufuna rağmen TS EN 197-5 42.5 sınıfı dayanımı yakalar."
          },
          {
            label: "B) Kalsine kil klinkerin yerine doğrudan Alite dönüşür.",
            correct: false,
            feedback: "Yanlış! Kalsine kil bir puzolandır; Alit gibi doğrudan suyla değil, Alit hidratasyonundan çıkan Ca(OH)₂ ile reaksiyona girer."
          },
          {
            label: "C) Portlandit miktarını iki katına çıkarmak için sisteme serbest kireç eklenir.",
            correct: false,
            feedback: "Yanlış! Yüksek miktarda serbest CaO hacim genleşmesi (Le Chatelier) hatasına yol açar."
          }
        ]
      }
    ],
    METHODOLOGY: {
      title: "Bilimsel Metodoloji, Standartlar & Lisans",
      disclaimer: "Bu kokpit; çimento prosesi, kalite kontrol ve akademik eğitim için geliştirilmiş yarı-ampirik bir görselleştirme ve simülasyon aracıdır. Dayanım, öğütme enerjisi (BWi) ve genleşme değerleri tesis hammaddesi ve değirmen devresine bağlı olarak değişebilir; TS EN 196 fiziksel deneyleri ve XRD analizlerinin yerine değil, kök-neden yorumlama desteği olarak kullanılmalıdır.",
      equations: [
        "LSF (Kireç Doygunluk Faktörü — Lea & Parker): 100 · CaO / (2.8 · SiO₂ + 1.18 · Al₂O₃ + 0.65 · Fe₂O₃)",
        "Bogue Etkin CaO: CaO_eff = CaO_toplam − S.CaO − 0.700 · max(0, SO₃ − 1.292 · Na₂Oeq)",
        "1450 °C Sıvı Faz (Taylor %2 MgO Çözünürlük Sınırı): 3.00 · Al₂O₃ + 2.25 · Fe₂O₃ + min(MgO, 2.0) + Na₂Oeq (Optimum: %23–27)",
        "Ono (Geçirimli Işık) vs. Campbell (Parlatılmış Kesit): Ono yöntemi polarize ışıkta Alit boyutu/çift kırılımı (Δn) ve Belit boyutu/rengini ölçer; Campbell/Hofmänner ise HF buharı veya %1 Nital dağlanmış parlatılmış kesitte reflekte ışıkla faz dokusunu inceler."
      ],
      references: [
        "Türkçimento (TÇMB) & ÇEİS — Çimento Üretim Teknolojisi ve Kalite Kontrol Terimleri",
        "TS EN 197-1 (Genel Çimentolar) · TS EN 197-5:2021 (CEM II/C-M & CEM VI Düşük Klinkerli Çimentolar)",
        "TS EN 196-1 (Dayanım) · TS EN 196-3 (Priz & Le Chatelier ≤ 10 mm) · TS EN 196-6 (Blaine İnceliği)",
        "H.F.W. Taylor (1997) Cement Chemistry · D.H. Campbell (1999) Microscopical Examination · Y. Ono (1981) · Bogue (1929) & GCCA GNR"
      ],
      credit: "Orijinal 3D WebGL parçacık/morphing motoru: iamtechartist/human-cell-visualizer (MIT Lisansı). Çimento mineralojisi, parlatılmış kesit / Ono mikroskopisi ve proses motoru uyarlaması: akaslan/clinker-mineralogy-atlas."
    }
  },

  en: {
    brand: {
      name: "Clinker & Cement Mineralogy Atlas",
      edition: "Process · Quality · Petrography & Ono",
      centerTag: "Microstructure ⇄ Kiln ⇄ Performance Bridge",
      loaderTitle: "Assembling Mineralogy Cockpit",
      loaderSub: "Building 108,000-particle crystal & phase field"
    },
    status: {
      live: "Simulation live",
      paused: "Motion paused",
      anatomy: "Petrographic callouts active",
      ono: "2D Polished Section Microscope",
      morphing: "Phase morphing in progress",
      activeMotion: "Crystal field motion active",
      suspendedMotion: "Crystal motion suspended",
      customSpecimen: "Custom Simulated Clinker",
      customCopy: "C₃S {c3s}% · C₂S {c2s}% · C₃A {c3a}% · C₄AF {c4af}% · f-CaO {fcao}%.",
      customMorph: "Alite {alite} µm · Birefringence Δn {biref} · Porosity {por}%",
      customProc: "1450 °C Melt: {liq}% · SCM Replacement: {scm}%",
      customQual: "2d {s2} MPa · 28d {s28} MPa · Grind {kwh} kWh/t"
    },
    controls: {
      view3D: "3D Particles",
      viewOno: "2D Polished Section",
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
      hint: "Drag: orbit · Scroll: zoom<br />← →: morph · M: Section · E: explode · Space: pause"
    },
    info: {
      phaseFilterTitle: "Phase Isolation (Click)",
      morphologyLabel: "Petrography",
      processLabel: "Process Trace",
      qualityLabel: "Plant Impact",
      phaseShareLabel: "Phase Composition",
      allPhases: "All"
    },
    ono: {
      sliceLabel: "Section Depth (Z)",
      scaleText: "50 µm · Polished Section (HF-Vapor / Nital Etched)",
      legendTitle: "Reflected-Light Etch Key",
      legendItems: [
        { name: "Alite (C₃S)", color: "#7690a8", note: "Tan/blue euhedral hexagons" },
        { name: "Belite (C₂S)", color: "#a37038", note: "Amber twin-striated ovoids" },
        { name: "Aluminate (C₃A)", color: "#524d57", note: "Medium-dark interstitial laths" },
        { name: "Aluminoferrite (C₄AF)", color: "#e0e5f0", note: "Bright high-reflectance matrix" },
        { name: "Free CaO (f-CaO)", color: "#d98547", note: "Iridescent amber spheroids" },
        { name: "Pores", color: "#12151d", note: "Dark resin-filled voids" }
      ]
    },
    SPECIMENS: [
      {
        tag: "Specimen • 01 / Reference",
        title: "Ideal Portland Clinker",
        subtitle: "CEM I 42.5 R · Optimized Kiln & Rapid Quench",
        copy: "Reference clinker burned at 1450 °C (LSF 96, SM 2.45, AM 1.55) and quenched rapidly on the grate cooler. Sharp 24 µm pseudo-hexagonal Alite (C₃S) drives early strength while finely divided C₃A/C₄AF interstitials ensure balanced setting and easy grinding.",
        morphology: "24 µm euhedral Alite (birefringence Δn 0.008), isolated striated β-Belite, micro-crystalline C₃A/C₄AF, < 0.9% dispersed f-CaO",
        process: "Fast preheating (>30 °C/min), optimal liquid phase (~25.2%), oxidizing burn (>2% O₂), rapid grate quench",
        quality: "2d 27–30 MPa, 28d >56 MPa (EN 196-1), low Bond Work Index (~32 kWh/t), Le Chatelier < 1.5 mm (EN 196-3)",
        accent: "rgba(56, 189, 248, 0.96)",
        accentSoft: "rgba(56, 189, 248, 0.16)"
      },
      {
        tag: "Specimen • 02 / Kiln Fault",
        title: "Overburned & Slow-Cooled",
        subtitle: "1505 °C Long Burning Zone · Hard Grinding & Slump Loss",
        copy: "Excessive flame temperature and slow preheating coalesce Alite into giant 55–65 µm crystals. Slow initial cooling resorbs Alite rims back into secondary Belite + Free CaO and crystallizes coarse prismatic C₃A laths.",
        morphology: "58 µm cannibalistic Alite with resorbed rims, ragged-edge Belite, coarse prismatic C₃A laths, low porosity (11%)",
        process: "Long 1505 °C burning zone, slow heating rate and slow initial cooling (<15 °C/min)",
        quality: "+8–11 kWh/t Bond Work Index (BWi) penalty, -4 MPa early strength drop, rapid concrete slump loss",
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
        quality: "Le Chatelier > 10 mm soundness failure hazard (EN 197-1 / EN 196-3), dusty clinker, low 2d and 28d strength",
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
        quality: "Ettringite controls Vicat setting (EN 196-3); C-S-H density governs compressive strength and impermeability",
        accent: "rgba(45, 212, 191, 0.96)",
        accentSoft: "rgba(45, 212, 191, 0.16)"
      },
      {
        tag: "Specimen • 05 / Low-Carbon",
        title: "Low-Carbon Pozzolanic / LC³",
        subtitle: "EN 197-5 CEM II/C-M · 40% SCM (Calcined Clay · Slag · Fly Ash)",
        copy: "Next-generation blended cement under EN 197-5:2021 (CEM II/C-M Q-LL & CEM VI) reducing clinker factor to 50–64% using calcined clay (Q), slag (S), and fly ash (V). Weak Portlandite plates are pozzolanically consumed into dense secondary C-(A)-S-H and carboaluminates.",
        morphology: "Fly-ash cenospheres, angular slag, metakaolin platelets, etched Ca(OH)₂ remnants, dense secondary C-A-S-H",
        process: "Filler nucleation boosts early clinker reaction; pozzolanic reaction later segments capillary pores (LC³ synergy)",
        quality: "~35% lower kg CO₂/t cement (aligned with GCCA GNR), superior chloride/sulfate resistance, strong 28–90d strength",
        accent: "rgba(52, 211, 153, 0.96)",
        accentSoft: "rgba(52, 211, 153, 0.16)"
      }
    ],
    ANNOTATIONS: [
      [
        {
          region: 0, hint: [4.2, 6.4, 3.8], side: "right", lane: 0,
          title: "Alite (C₃S) Crystal", badge: "24 µm · Pseudo-Hexagonal",
          copy: "Sharp-edged hexagonal prismatic Alite crystals with clean birefringence (Δn = 0.008) indicate rapid heating and optimal burning.",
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
          title: "Aluminoferrite (C₄AF)", badge: "High Reflectance · Flux",
          copy: "Forms the 1450 °C melt (~23–27%) enabling Alite formation and stable rotary kiln coating.",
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
          processLink: "Low Bond Work Index BWi (~32 kWh/t)"
        }
      ],
      [
        {
          region: 0, hint: [5.5, 5.8, 3.0], side: "right", lane: 0,
          title: "Giant Coalesced Alite", badge: "58 µm · Overburning Signature",
          copy: "Prolonged peak temperature coalesces Alite into giant crystals, reducing early reactivity and increasing fracture toughness.",
          processLink: "Primary root cause of +8–11 kWh/t mill BWi spikes"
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
          processLink: "Critical Le Chatelier > 10 mm soundness failure (EN 196-3)"
        },
        {
          region: 0, hint: [2.5, 6.8, 4.2], side: "right", lane: 1,
          title: "Underdeveloped Alite", badge: "Low Burn / Low Δn",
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
          processLink: "Cement Blaine fineness (EN 196-6) controls early core consumption"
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
          title: "SCM Pozzolan Grains", badge: "Calcined Clay (Q) · Slag (S) · Fly Ash (V)",
          copy: "Fly-ash cenospheres, angular slag shards, and metakaolin platelets provide high-area nucleation sites.",
          processLink: "EN 197-5 CEM II/C-M cuts CO₂ footprint by ~35%"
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
          copy: "Calcined clay (Q) alumina reacts with fine limestone (LL) and Portlandite to form space-filling carboaluminates.",
          processLink: "Core EN 197-5 CEM II/C-M (Q-LL) LC³ reaction pathway"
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
        { id: 3, code: "C₄AF", name: "Aluminoferrite (C₄AF)", color: "#94a3b8", desc: "1450 °C liquid phase & kiln coating matrix" },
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
      subtitle: "Real-time Bogue + Ono/Campbell + plant KPI prediction",
      tabModuli: "Moduli (LSF · SM · AM)",
      tabOxides: "XRF Oxides %",
      presetsLabel: "Plant Recipes & Scenarios",
      presets: {
        cem1_ideal: "CEM I Ideal",
        overburned_slow_cool: "Overburned + Slow Cool",
        coarse_raw_meal: "Coarse Meal / High f-CaO",
        sr_low_c3a: "Sulfate-Resistant (SR)",
        high_alkali_flash: "High Alkali / Flash Set",
        lc3_green: "LC³ Green Cement (EN 197-5)"
      },
      chemSection: "Clinker Chemistry",
      processSection: "Kiln & Cooler Regime",
      hydrationSection: "Hydration & Green Cement",
      fields: {
        lsf: "LSF (Lime Saturation Factor)",
        sm: "SM (Silica Modulus)",
        am: "AM (Alumina Modulus)",
        cao: "Total CaO (%)",
        sio2: "SiO₂ (%)",
        al2o3: "Al₂O₃ (%)",
        fe2o3: "Fe₂O₃ (%)",
        freeCaO: "Free CaO — f-CaO (%)",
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
      kpiDisclaimer: "Semi-empirical educational model (Bogue + Lea-Parker + Ono/Campbell principles)",
      kpis: {
        c3s: "Alite (C₃S)",
        c2s: "Belite (C₂S)",
        c3a: "Aluminate (C₃A)",
        c4af: "Aluminoferrite (C₄AF)",
        liquid: "1450°C Melt",
        aliteUm: "Alite Size",
        str2d: "2d Strength",
        str28d: "28d Strength",
        grind: "Grind (BWi Est.)",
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
      title: "Plant Troubleshooting Academy",
      subtitle: "Inspect live shift telemetry in 3D & 2D Polished Section and diagnose the root cause",
      scoreLabel: "Solved Cases",
      telemetryTitle: "Shift Lab & Process Telemetry",
      inspectHint: "Use the top bar to toggle 2D Polished Section or Explode Phases while inspecting crystal habits.",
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
        telemetry: "LSF: 95.5 · f-CaO: 0.5% · Blaine: 3500 cm²/g (EN 196-6) · 2d Strength: -4.1 MPa · Mill: +9 kWh/t",
        prompt: "Despite ultra-low Free CaO (0.5%), 2-day strength dropped 4 MPa and finish mill power jumped to 41 kWh/t. 2D Polished Section reveals giant 58 µm Alite with corroded rims. What is the root cause and fix?",
        options: [
          {
            label: "A) Overburning + slow cooling: shorten flame / trim fuel and increase 1st cooler grate quench air.",
            correct: true,
            feedback: "Spot on! Ultra-low f-CaO often fools operators into thinking burning is 'great', while 1505 °C grows hard-to-grind 58 µm Alite (higher BWi) and slow cooling resorbs Alite rims, hurting 2-day strength."
          },
          {
            label: "B) Raw mix is under-limed: push LSF from 96 to 102 and raise burning temperature further.",
            correct: false,
            feedback: "Incorrect! Raising LSF to 102 and heating harder worsens grinding energy and triggers free-lime soundness failure."
          },
          {
            label: "C) Gypsum starvation: add 2% extra natural dihydrate gypsum.",
            correct: false,
            feedback: "Incorrect! The root cause is physical/mineralogical crystal size and collapsed porosity (11%), not sulfate setting control."
          }
        ]
      },
      {
        id: "case2",
        specimenIndex: 2,
        presetKey: "coarse_raw_meal",
        title: "Case 02 · Normal LSF Yet Le Chatelier > 11 mm!",
        telemetry: "LSF: 93.0 · f-CaO: 3.1% · >90 µm Residue: 18.5% · Le Chatelier: 11.4 mm (EN 196-3 FAIL)",
        prompt: "LSF is a mild 93.0, yet Free CaO hits 3.1% with tight Belite nests and Free CaO islands in polished-section microscopy. What action fixes this?",
        options: [
          {
            label: "A) Grind cement finer to 4500 cm²/g Blaine.",
            correct: false,
            feedback: "Incorrect! Finer cement grinding does not eliminate uncombined CaO nests and wastes finish mill power."
          },
          {
            label: "B) Tighten raw mill classifier to cut coarse >90 µm quartz and >200 µm calcite.",
            correct: true,
            feedback: "Correct! Coarse quartz yields Belite nests and coarse calcite yields Free CaO islands. Improving raw meal fineness brings Le Chatelier back under EN 197-1 (<10 mm, ideally <2 mm) without overheating the kiln."
          },
          {
            label: "C) Slow down cooler grates by 50%.",
            correct: false,
            feedback: "Incorrect! Slower cooling promotes C₃S → C₂S + f-CaO decomposition, worsening Free CaO."
          }
        ]
      },
      {
        id: "case3",
        specimenIndex: 3,
        presetKey: "high_alkali_flash",
        title: "Case 03 · Rapid Concrete Slump Loss in Transit",
        telemetry: "AM: 2.20 · Na₂Oeq: 1.25% · Clinker SO₃: 0.40% · Slow Cool · Vicat Initial Set: 25 min!",
        prompt: "Concrete stiffens rapidly in transit mixers. High alkali / low SO₃ combined with slow cooling produced prismatic/orthorhombic C₃A blades. What failed in hydration?",
        options: [
          {
            label: "A) Fast-reacting prismatic C₃A outpaces sulfate dissolution; restore quench cooling & balance soluble SO₃/hemihydrate for Ettringite shielding.",
            correct: true,
            feedback: "Exactly! Low sulfatization + slow cooling forms reactive orthorhombic/prismatic C₃A that flashes without enough dissolved sulfate to form protective Ettringite."
          },
          {
            label: "B) Alite is too low; raise kiln temperature to 1520 °C.",
            correct: false,
            feedback: "Incorrect! Flash set is driven by C₃A-sulfate kinetics, not low Alite."
          },
          {
            label: "C) Heat finish mill to 145 °C to burn all gypsum into dead-burned anhydrite.",
            correct: false,
            feedback: "Incorrect! Anhydrite dissolves even slower and hemihydrate at high temp triggers false set."
          }
        ]
      },
      {
        id: "case4",
        specimenIndex: 4,
        presetKey: "lc3_green",
        title: "Case 04 · Sustaining 28d Strength in EN 197-5 CEM II/C-M (40% SCM / LC³)",
        telemetry: "Clinker 55% · Calcined Clay (Q) 30% · Limestone (LL) 15% · Target: 42.5 MPa @ 28d · -35% CO₂",
        prompt: "Under EN 197-5, how does Specimen 05 maintain 28-day strength and high durability despite cutting clinker by 40%?",
        options: [
          {
            label: "A) Reactive silica & alumina in calcined clay consume Portlandite Ca(OH)₂ to form dense secondary C-(A)-S-H and carboaluminates, sealing capillaries.",
            correct: true,
            feedback: "Spot on! LC³ clay-limestone synergy transforms weak Ca(OH)₂ plates into space-filling C-A-S-H and carboaluminates, segmenting capillary pores to achieve EN 197-5 42.5 strength while cutting CO₂ by ~35%."
          },
          {
            label: "B) Calcined clay converts directly into Alite in concrete.",
            correct: false,
            feedback: "Incorrect! Pozzolans require Ca(OH)₂ released by clinker hydration to form secondary C-S-H."
          },
          {
            label: "C) Free CaO is added intentionally to double Portlandite crystals.",
            correct: false,
            feedback: "Incorrect! Excess Free CaO causes destructive expansion and fails soundness tests."
          }
        ]
      }
    ],
    METHODOLOGY: {
      title: "Scientific Methodology, Standards & License",
      disclaimer: "This cockpit is a semi-empirical educational and process-visualization tool. Predicted strengths, grindability (BWi), and soundness reflect industry trends and vary with local raw mix mineralogy and mill circuits; it supports petrographic and root-cause reasoning alongside XRD and EN 196 physical testing.",
      equations: [
        "LSF (Lime Saturation Factor — Lea & Parker): 100 · CaO / (2.8 · SiO₂ + 1.18 · Al₂O₃ + 0.65 · Fe₂O₃)",
        "Bogue Effective CaO: CaO_eff = CaO_total − f-CaO − 0.700 · max(0, SO₃ − 1.292 · Na₂Oeq)",
        "1450 °C Melt (Taylor 2.0% MgO Solubility Cap): 3.00 · Al₂O₃ + 2.25 · Fe₂O₃ + min(MgO, 2.0) + Na₂Oeq (Target: 23–27%)",
        "Ono (Transmitted Light) vs. Campbell (Polished Section): Ono's method measures Alite size/birefringence (Δn) & Belite size/color in polarized transmitted light; Campbell/Hofmänner examine HF-vapor or 1% Nital etched polished sections in reflected light."
      ],
      references: [
        "Türkçimento (TÇMB) & ÇEİS — Cement Production & Quality Control Terminology",
        "EN 197-1 (Common Cements) · EN 197-5:2021 (CEM II/C-M & CEM VI Low-Clinker Cements)",
        "EN 196-1 (Strength) · EN 196-3 (Setting & Le Chatelier ≤ 10 mm) · EN 196-6 (Blaine Fineness)",
        "H.F.W. Taylor (1997) Cement Chemistry · D.H. Campbell (1999) Microscopical Examination · Y. Ono (1981) · Bogue (1929) & GCCA GNR"
      ],
      credit: "Original 3D WebGL particle/morphing engine by iamtechartist/human-cell-visualizer (MIT License). Clinker mineralogy, polished-section / Ono microscopy & cement process engine adapted in akaslan/clinker-mineralogy-atlas."
    }
  }
};

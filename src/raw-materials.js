/**
 * 16 Cement Raw Materials, Correctives & Supplementary Cementitious Materials (SCMs)
 * - Bilingual (TR / EN) scientific microstructure catalog with verified Tier-1 references
 * - Procedural 3D particle geometry builders (pure JS, no Three.js dependency)
 */

import {
  mulberry32,
  normalize3,
  cross3,
  randomDirection,
  makeShapeData,
  semanticSpatialSort,
  buildClinkerSpecimen
} from "./geometries.js";

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export const RAW_MATERIAL_CATEGORIES = {
  tr: [
    { id: "all", label: "Tümü (16)" },
    { id: "core", label: "Klinker & Karbonat" },
    { id: "scm", label: "Puzolan & SCM" },
    { id: "iron_slag", label: "Demir, Cüruf & Grit" },
    { id: "clay_corrector", label: "Kil, Marn & Düzeltici" }
  ],
  en: [
    { id: "all", label: "All (16)" },
    { id: "core", label: "Clinker & Carbonate" },
    { id: "scm", label: "Pozzolans & SCMs" },
    { id: "iron_slag", label: "Iron, Slags & Grit" },
    { id: "clay_corrector", label: "Clay, Marl & Correctives" }
  ]
};

export const RAW_MATERIALS = [
  {
    id: "gypsum",
    category: "core",
    styleId: 3,
    accent: "rgba(56, 189, 248, 0.96)",
    accentSoft: "rgba(56, 189, 248, 0.16)",
    phaseColors: ["#38bdf8", "#7dd3fc", "#f59e0b", "#c084fc", "#94a3b8", "#1e293b"],
    tr: {
      name: "Alçı (Jips / Basanit / Anhidrit)",
      formula: "CaSO₄·2H₂O → CaSO₄·0.5H₂O → CaSO₄",
      tag: "Priz Düzenleyici · Sülfat",
      subtitle: "Monoklinik prizmatik/iğnemsi kristaller ve termal dehidrasyon dizisi",
      summary: "Çimento öğütmesinde C₃A ile etrenjit oluşturarak ani prizi önleyen sülfat kaynağı. >95 °C üzerinde jips → basanit (hemihidrat) → γ/β-anhidrit dönüşümü geçirir.",
      morphology: "Levhasal, prizmatik, iğnemsi ağ ve 'kırlangıç kuyruğu' (dovetail) ikizleri; kısa sütunsu α-hemihidrat (düşük en/boy oranı) daha az gözenekli, uzun iğnemsi kristaller (yüksek en/boy oranı) daha gözenekli bir yapı verir.",
      opticsSem: "SEM-BSE'de klinker silikatlarına göre koyu gri; dehidrasyonla oluşan basanit iğneleri jips matrisinde daha parlak kontrast ve açık gözenek oluşturur.",
      particleSize: "10–150 µm (iğne boyu) · Mohs 2",
      cementRole: "C₃A yüzeyinde koruyucu etrenjit (AFt) oluşturarak işlenebilirlik süresini düzenler (%2–4,5 SO₃).",
      riskAlert: "Değirmen sıcaklığı >115 °C olursa basanitleşme ve yalancı priz (false set) riski doğar; singenit oluşumu da buna katkı verebilir.",
      phases: ["Jips Prizmaları", "İğnemsi Ağ", "Basanit (Hemihidrat)", "Anhidrit II/III", "İkizlenme Düzlemi", "Gözenek"],
      references: [
        { label: "Mindat — Gypsum Crystal Habit", url: "https://www.mindat.org/min-1784.html" },
        { label: "RSC PCCP (2020) — Gypsum–Anhydrite Dehydration", url: "https://pubs.rsc.org/cp/article/22/47/27713/680876/Evidence-of-a-new-phase-in-gypsum-anhydrite" },
        { label: "Leclère et al. (EPSL, 2016) — Gypsum-to-Bassanite BSE", url: "https://livrepository.liverpool.ac.uk/3000996/1/Leclere_et_al_EPSL2016.pdf" },
        { label: "MDPI Minerals (2019) — Hemihydrate Aspect Ratio & Porosity", url: "https://www.mdpi.com/2075-163x/9/12/733" }
      ]
    },
    en: {
      name: "Gypsum (Bassanite / Anhydrite)",
      formula: "CaSO₄·2H₂O → CaSO₄·0.5H₂O → CaSO₄",
      tag: "Set Regulator · Sulfate",
      subtitle: "Monoclinic prismatic/acicular crystals & thermal dehydration series",
      summary: "Primary calcium sulfate set regulator reacting with C₃A to form ettringite. Above 95 °C it dehydrates along gypsum → bassanite (hemihydrate) → γ/β-anhydrite.",
      morphology: "Tabular, prismatic, acicular interlocking networks and dovetail twins; stubby α-hemihydrate (low aspect ratio) gives a less porous structure than long needles (high aspect ratio).",
      opticsSem: "Dark gray in SEM-BSE relative to clinker silicates; dehydrated bassanite needles appear brighter with surrounding open shrinkage pores.",
      particleSize: "10–150 µm (needle length) · Mohs 2",
      cementRole: "Passivates C₃A via ettringite (AFt) shielding to prevent flash set (2–4.5% SO₃).",
      riskAlert: "Finish mill >115 °C dehydrates gypsum to bassanite, causing false set risk; syngenite formation can contribute.",
      phases: ["Gypsum Prisms", "Acicular Mesh", "Bassanite (Hemihydrate)", "Anhydrite II/III", "Twin Planes", "Pores"],
      references: [
        { label: "Mindat — Gypsum Crystal Habit", url: "https://www.mindat.org/min-1784.html" },
        { label: "RSC PCCP (2020) — Gypsum–Anhydrite Dehydration", url: "https://pubs.rsc.org/cp/article/22/47/27713/680876/Evidence-of-a-new-phase-in-gypsum-anhydrite" },
        { label: "Leclère et al. (EPSL, 2016) — Gypsum-to-Bassanite BSE", url: "https://livrepository.liverpool.ac.uk/3000996/1/Leclere_et_al_EPSL2016.pdf" },
        { label: "MDPI Minerals (2019) — Hemihydrate Aspect Ratio & Porosity", url: "https://www.mdpi.com/2075-163x/9/12/733" }
      ]
    }
  },
  {
    id: "limestone",
    category: "core",
    styleId: 0,
    accent: "rgba(148, 163, 184, 0.96)",
    accentSoft: "rgba(148, 163, 184, 0.16)",
    phaseColors: ["#cbd5e1", "#94a3b8", "#38bdf8", "#f59e0b", "#a855f7", "#334155"],
    tr: {
      name: "Kalker (Kireçtaşı)",
      formula: "CaCO₃ (+ eser CaMg(CO₃)₂)",
      tag: "Ana Hammadde & Mineral Katkı",
      subtitle: "Rombohedral kalsit, mikritik/sparitik dokular ve dolomitik geçişler",
      summary: "Klinker farininin ana CaO kaynağı ve CEM II/L, LL ile LC³ çimentolarında çekirdeklenme/karboalüminat katkısı.",
      morphology: "Keskin rombohedral dilinim basamaklı kalsit (Mohs 3); petrografide <4 µm mikrit, 5–15 µm mikrosparit ve iri berrak sparit dokuları. Dolomit eyer biçimli (saddle) rombohedronlar verir.",
      opticsSem: "İnce kesitte yüksek çift kırılma; Alizarin-Kırmızısı boyaması kalsit ile dolomiti ayırır. Mikritik kalker yoğun, sparitik/dolomitik doku interkristalin gözeneklidir.",
      particleSize: "Mikrit <4 µm · Sparit >15 µm · Farinde <125 µm hedef",
      cementRole: "Farin pişebilirliğini ve kalsine CaO reaktivitesini belirler; katkı olarak hemikarboalüminat/monokarboalüminat ile etrenjiti stabilize eder.",
      riskAlert: ">125 µm iri kalsit klinkerde f-CaO adacıkları oluşturur; yüksek dolomit/MgO periklaz genleşmesi ve ACR riski taşır.",
      phases: ["Rombohedral Kalsit", "Mikrit Matrisi", "Sparit Damarları", "Dolomit Rombları", "Biyoklast / Ooid", "Gözenek"],
      references: [
        { label: "Mindat — Calcite Crystal Structure", url: "https://www.mindat.org/min-859.html" },
        { label: "Mindat — Dolomite Mineral Data", url: "https://www.mindat.org/min-1304.html" },
        { label: "MDPI Materials (2024) — Limestone Filler & Carboaluminate", url: "https://www.mdpi.com/1996-1944/17/3/617" }
      ]
    },
    en: {
      name: "Limestone (Calcite / Dolomite)",
      formula: "CaCO₃ (+ minor CaMg(CO₃)₂)",
      tag: "Primary Raw Material & Filler",
      subtitle: "Rhombohedral calcite, micritic/sparitic textures & dolomitic phases",
      summary: "Primary CaO source for clinker raw meal and nucleation/carboaluminate mineral addition in CEM II/L, LL and LC³ cements.",
      morphology: "Stepped rhombohedral cleavage calcite (Mohs 3); petrographically divided into micrite (<4 µm), microsparite (5–15 µm) and coarse sparite. Dolomite forms saddle rhombs.",
      opticsSem: "Extreme birefringence in thin section; Alizarin Red S staining separates calcite from dolomite. Micritic textures are dense while sparitic/dolomitic types show intercrystalline voids.",
      particleSize: "Micrite <4 µm · Sparite >15 µm · Raw meal target <125 µm",
      cementRole: "Controls raw meal burnability and lime reactivity; as SCM it stabilizes ettringite via hemi-/monocarboaluminate.",
      riskAlert: "Coarse calcite (>125 µm) yields free-lime nests in clinker; high MgO/dolomite raises periclase expansion and ACR risk.",
      phases: ["Rhombohedral Calcite", "Micrite Matrix", "Sparite Veins", "Dolomite Rhombs", "Bioclast / Ooid", "Pores"],
      references: [
        { label: "Mindat — Calcite Crystal Structure", url: "https://www.mindat.org/min-859.html" },
        { label: "Mindat — Dolomite Mineral Data", url: "https://www.mindat.org/min-1304.html" },
        { label: "MDPI Materials (2024) — Limestone Filler & Carboaluminate", url: "https://www.mdpi.com/1996-1944/17/3/617" }
      ]
    }
  },
  {
    id: "clinker",
    category: "core",
    styleId: 0,
    accent: "rgba(56, 189, 248, 0.96)",
    accentSoft: "rgba(56, 189, 248, 0.16)",
    phaseColors: ["#38bdf8", "#f59e0b", "#a855f7", "#94a3b8", "#ef4444", "#2dd4bf"],
    tr: {
      name: "Portland Klinkeri",
      formula: "C₃S · β-C₂S · C₃A · C₄AF (+ f-CaO, MgO)",
      tag: "Ana Hidrolik Bağlayıcı",
      subtitle: "1450 °C sinterleşmiş alit, belit ve alüminoferrit ara faz mimarisi",
      summary: "Döner fırında 1400–1500 °C'de sinterlenip hızla soğutulan ana hidrolik faz sistemi; mekanik dayanım ve öğütülebilirlik mikro yapıdan okunur.",
      morphology: "yaklaşık 20–30 µm keskin yalancı-altıgen alit, 5–40 µm yuvarlak lamelli belit, prizmatik/dendritik C₃A–C₄AF ara fazı ve yuvarlak kapalı gözenekler.",
      opticsSem: "ASTM C1356 yansımalı ışıkta ferrit parlak beyaz; SEM-BSE parlaklık sırası: f-CaO (en parlak) > C₄AF > C₃S > C₃A ≈ C₂S > MgO > gözenek (siyah).",
      particleSize: "Alit ≈ 20–30 µm (iyi pişmiş) · Granül 3–20 mm",
      cementRole: "Alit erken (1–7g), belit geç (28g+) dayanımı; C₃A/C₄AF ise 1450 °C sıvı fazını ve priz kinetiğini belirler.",
      riskAlert: "Yavaş soğutma C₃S → ikincil C₂S + f-CaO ayrışmasına ve iri prizmatik C₃A çıtalarına yol açar.",
      phases: ["Alit (C₃S)", "Belit (β-C₂S)", "Alüminat (C₃A)", "Ferrit (C₄AF)", "f-CaO & Periklaz", "Gözenek"],
      references: [
        { label: "Stutzman (2012, RiMG) — Microscopy of Clinker (doi:10.2138/rmg.2012.74.3)", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/101/140922/Microscopy-of-Clinker-and-Hydraulic-Cements" },
        { label: "NIST SP 260-195 — Clinker SEM-BSE Reference", url: "https://www.nist.gov/system/files/documents/2019/05/14/sp260-195.pdf" },
        { label: "VDZ (2015) — Alite Decomposition & Cooling", url: "https://www.vdz-online.de/fileadmin/wissensportal/publikationen/chemie_und_mineralogie/Boehm_Lipus_2015.pdf" },
        { label: "ASTM C1356-07(2020) — Microscopical Point-Count", url: "https://standards.iteh.ai/catalog/standards/astm/8f311e07-6184-4a21-9da9-1633e3539c12/astm-c1356-07-2020" }
      ]
    },
    en: {
      name: "Portland Cement Clinker",
      formula: "C₃S · β-C₂S · C₃A · C₄AF (+ f-CaO, MgO)",
      tag: "Primary Hydraulic Binder",
      subtitle: "1450 °C sintered alite, belite & interstitial aluminoferrite matrix",
      summary: "High-temperature rotary kiln product whose crystal size, rim integrity and porosity directly govern strength, grindability and setting.",
      morphology: "about 20–30 µm sharp pseudo-hexagonal alite, 5–40 µm twin-striated ovoid belite, fine interstitial C₃A/C₄AF and rounded closed pores.",
      opticsSem: "Bright white ferrite in reflected light (ASTM C1356); SEM-BSE brightness order: f-CaO > C₄AF > C₃S > C₃A ≈ C₂S > MgO > pores (black).",
      particleSize: "Alite ≈ 20–30 µm (well burned) · Nodule 3–20 mm",
      cementRole: "Alite drives early strength, belite late strength; C₃A/C₄AF form the 1450 °C sintering melt.",
      riskAlert: "Slow cooling triggers C₃S → secondary C₂S + f-CaO resorption and coarse prismatic C₃A laths.",
      phases: ["Alite (C₃S)", "Belite (β-C₂S)", "Aluminate (C₃A)", "Ferrite (C₄AF)", "f-CaO & Periclase", "Pores"],
      references: [
        { label: "Stutzman (2012, RiMG) — Microscopy of Clinker (doi:10.2138/rmg.2012.74.3)", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/101/140922/Microscopy-of-Clinker-and-Hydraulic-Cements" },
        { label: "NIST SP 260-195 — Clinker SEM-BSE Reference", url: "https://www.nist.gov/system/files/documents/2019/05/14/sp260-195.pdf" },
        { label: "VDZ (2015) — Alite Decomposition & Cooling", url: "https://www.vdz-online.de/fileadmin/wissensportal/publikationen/chemie_und_mineralogie/Boehm_Lipus_2015.pdf" },
        { label: "ASTM C1356-07(2020) — Microscopical Point-Count", url: "https://standards.iteh.ai/catalog/standards/astm/8f311e07-6184-4a21-9da9-1633e3539c12/astm-c1356-07-2020" }
      ]
    }
  },
  {
    id: "trass",
    category: "scm",
    styleId: 4,
    accent: "rgba(52, 211, 153, 0.96)",
    accentSoft: "rgba(52, 211, 153, 0.16)",
    phaseColors: ["#34d399", "#10b981", "#7dd3fc", "#f59e0b", "#cbd5e1", "#1e293b"],
    tr: {
      name: "Tras (Doğal Puzolan / Volkanik Tüf)",
      formula: "Amorf Al–Si Volkanik Cam + Zeolitler",
      tag: "Doğal Puzolan (P / Q)",
      subtitle: "Süngerimsi volkanik cam, levhamsı klinoptilolit zeolitleri ve fenokristaller",
      summary: "Volkanik cam ve diyajenetik zeolit kafesi sayesinde portlanditi tüketip düşük Ca/(Si+Al) oranlı yoğun C-A-S-H ve strätlingit üreten doğal puzolan.",
      morphology: "Köşeli, pürüzlü, yoğun mikro gözenekli süngerimsi parçacıklar; boşluk içlerinde tabular/levhamsı klinoptilolit, mordenit veya analsim demetleri.",
      opticsSem: "Polarize ışıkta izotropik (karanlık) volkanik cam hamuru içinde çift kırılımlı kuvars ve sanidin/plajiyoklaz fenokristalleri.",
      particleSize: "Blaine 430–460+ m²/kg · Yoğunluk 2,29–2,51 g/cm³",
      cementRole: "Portlanditi tüketerek ikincil C-A-S-H oluşturur ve ITZ'yi güçlendirir; ortamda alümina varsa strätlingit de görülebilir.",
      riskAlert: "Yüksek iç gözeneklilik ve aşırı killeşme (arjilizasyon) karışımın su ihtiyacını belirgin biçimde artırır.",
      phases: ["Volkanik Cam", "Klinoptilolit Zeolit", "Opal-CT / Reaktif Silika", "Kuvars Fenokristal", "Feldispat (Sanidin)", "Mikro Gözenek"],
      references: [
        { label: "Snellings et al. (2012, RiMG) — SCMs (doi:10.2138/rmg.2012.74.6)", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/211/140929/Supplementary-Cementitious-Materials" },
        { label: "Jackson et al. (PNAS, 2014) — Strätlingite & C-A-S-H", url: "https://www.pnas.org/doi/10.1073/pnas.1417456111" },
        { label: "PMC9985639 — Volcanic Tuff Petrography", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9985639/" }
      ]
    },
    en: {
      name: "Trass (Natural Pozzolan / Tuff)",
      formula: "Amorphous Volcanic Glass + Zeolites",
      tag: "Natural Pozzolan (P / Q)",
      subtitle: "Spongy volcanic glass, platy clinoptilolite zeolites & phenocrysts",
      summary: "Volcanic tuff rich in reactive glass and microporous zeolites that consume portlandite to build low-Ca/(Si+Al) C-A-S-H and strätlingite.",
      morphology: "Angular, rough, highly microporous spongy grains; cavities lined with tabular/platy clinoptilolite, mordenite or analcime clusters.",
      opticsSem: "Isotropic volcanic glass groundmass in cross-polarized light enclosing birefringent quartz and sanidine/plagioclase phenocrysts.",
      particleSize: "Blaine 430–460+ m²/kg · Density 2.29–2.51 g/cm³",
      cementRole: "Refines capillary porosity and strengthens the ITZ with secondary C-A-S-H; strätlingite may also form where alumina is available.",
      riskAlert: "High internal porosity and excessive clay alteration (argillization) raise concrete water demand.",
      phases: ["Volcanic Glass", "Clinoptilolite Zeolite", "Opal-CT Silica", "Quartz Phenocrysts", "Feldspar (Sanidine)", "Micro-pores"],
      references: [
        { label: "Snellings et al. (2012, RiMG) — SCMs (doi:10.2138/rmg.2012.74.6)", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/211/140929/Supplementary-Cementitious-Materials" },
        { label: "Jackson et al. (PNAS, 2014) — Strätlingite & C-A-S-H", url: "https://www.pnas.org/doi/10.1073/pnas.1417456111" },
        { label: "PMC9985639 — Volcanic Tuff Petrography", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9985639/" }
      ]
    }
  },
  {
    id: "ggbfs",
    category: "scm",
    styleId: 4,
    accent: "rgba(168, 85, 247, 0.96)",
    accentSoft: "rgba(168, 85, 247, 0.16)",
    phaseColors: ["#c084fc", "#a855f7", "#38bdf8", "#34d399", "#f59e0b", "#1e293b"],
    tr: {
      name: "YFC (Yüksek Fırın Cürufu / GGBFS)",
      formula: "Amorf CaO–SiO₂–Al₂O₃–MgO Camı (>%90)",
      tag: "Gizli Hidrolik Katkı (S)",
      subtitle: "Ani su soğutmalı keskin konkoidal cam kırıkları ve hidrotalsit halkaları",
      summary: "Erimiş cürufun basınçlı suyla ani granülasyonu sonucu >%90–98 amorf cam kazanan gizli hidrolik bağlayıcı; CEM II/S ve CEM III'ün ana bileşeni.",
      morphology: "Pürüzsüz konkoidal kırılma yüzeyli, düzensiz ve keskin kenarlı cam parçacıkları; devitrifikasyon bölgelerinde eser melilit (akermanit–gehlenit) ve mervinit.",
      opticsSem: "Çapraz nikolde tamamen izotropik; BSE'de homojen açık gri (Si/Ca ≈ 0,85–0,90). Hidratasyonda tane sınırında >0,5 µm hidrotalsit (Mg–Al LDH) ve içte lifsi C-(A)-S-H halkaları gelişir.",
      particleSize: "Tipik 5–45 µm · XRD amorf kambur 22–38° 2θ",
      cementRole: "Düşük Ca/Si (~1,10) C-(A)-S-H ve hidrotalsit oluşturarak klorür ve sülfat direncini belirgin biçimde yükseltir.",
      riskAlert: "Yavaş soğuma kristalleşmeyi (melilit/mervinit) artırarak hidrolik aktiviteyi hızla düşürür.",
      phases: ["Amorf Cam Kırıkları", "Konkoidal Yüzeyler", "Melilit / Mervinit İzi", "Hidrotalsit Halkası", "İç Ürün C-(A)-S-H", "Boşluk"],
      references: [
        { label: "TU Delft / CCR (2023) — GGBFS Inner Product Hydrotalcite & C-(A)-S-H", url: "https://research.tudelft.nl/files/169532272/1_s2.0_S0008884623003101_main.pdf" },
        { label: "Snellings et al. (2012, RiMG) — Blast Furnace Slag", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/211/140929/Supplementary-Cementitious-Materials" },
        { label: "FHWA-HRT-04-150 — Slag Petrography Manual", url: "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/04150/04150.pdf" }
      ]
    },
    en: {
      name: "GGBFS (Blast Furnace Slag)",
      formula: "Amorphous CaO–SiO₂–Al₂O₃–MgO Glass (>90%)",
      tag: "Latent Hydraulic SCM (S)",
      subtitle: "Water-quenched sharp conchoidal glass shards & hydrotalcite rims",
      summary: "Rapidly water-granulated slag achieving >90–98% amorphous glass content; core latent hydraulic constituent of CEM II/S and CEM III.",
      morphology: "Angular, sharp-edged shards with smooth conchoidal fractures; trace melilite (akermanite–gehlenite) and merwinite relics where cooling slowed.",
      opticsSem: "Isotropic under crossed polars; uniform light-gray in BSE (Si/Ca ≈ 0.85–0.90). Hydrated rims zone into >0.5 µm hydrotalcite (Mg–Al LDH) and fibrillar inner C-(A)-S-H.",
      particleSize: "Typical 5–45 µm · XRD amorphous hump 22–38° 2θ",
      cementRole: "Generates low-Ca/Si (~1.10) C-(A)-S-H and hydrotalcite, dramatically boosting chloride and sulfate resistance.",
      riskAlert: "Slow cooling induces melilite/merwinite crystallization, sharply reducing hydraulic reactivity.",
      phases: ["Amorphous Glass Shards", "Conchoidal Surfaces", "Melilite / Merwinite", "Hydrotalcite Rim", "Inner C-(A)-S-H", "Voids"],
      references: [
        { label: "TU Delft / CCR (2023) — GGBFS Inner Product Hydrotalcite & C-(A)-S-H", url: "https://research.tudelft.nl/files/169532272/1_s2.0_S0008884623003101_main.pdf" },
        { label: "Snellings et al. (2012, RiMG) — Blast Furnace Slag", url: "https://pubs.geoscienceworld.org/msa/rimg/article/74/1/211/140929/Supplementary-Cementitious-Materials" },
        { label: "FHWA-HRT-04-150 — Slag Petrography Manual", url: "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/04150/04150.pdf" }
      ]
    }
  },
  {
    id: "fly_ash",
    category: "scm",
    styleId: 4,
    accent: "rgba(251, 146, 60, 0.96)",
    accentSoft: "rgba(251, 146, 60, 0.16)",
    phaseColors: ["#fb923c", "#38bdf8", "#f59e0b", "#ef4444", "#64748b", "#1e293b"],
    tr: {
      name: "Uçucu Kül (F ve C Sınıfı)",
      formula: "Al–Si / Ca–Al Camı + Müllit + Kuvars",
      tag: "Puzolanik / Hidrolik Katkı (V / W)",
      subtitle: "Küresel camsı tanecikler: senosfer, plerosfer, ferrosfer ve karbon",
      summary: "Termik santral kazanlarında ergimiş külün hızla soğuyarak küreselleşmesiyle oluşan katkı; F sınıfı (<%10 CaO) puzolanik, C sınıfı (>%10 CaO) kısmen hidroliktir.",
      morphology: "Pürüzsüz küresel taneler, içi boş ince cidarlı senosferler (0,4–0,6 t/m³), içi küçük küre dolu plerosferler, dendritik demirli ferrosferler ve süngerimsi yanmamış karbon.",
      opticsSem: "Geçirgen ışıkta saydam izotropik küreler; BSE'de ferrosferler parlak, hidratasyonda küre yüzeyinde aşınma ve C-A-S-H reaksiyon halkaları ile iğnemsi müllit iskeleti.",
      particleSize: "0,01–100 µm (çoğunlukla silt boyutu)",
      cementRole: "Bilye etkisiyle işlenebilirliği artırır, hidratasyon ısısını düşürür ve 28–90 gün dayanımını destekler.",
      riskAlert: "Yüksek yanmamış karbon (KK) akışkanlaştırıcı ve hava sürükleyici katkıları adsorbe eder; C sınıfında yüksek Ca-alüminat sülfat direncini azaltabilir.",
      phases: ["Camsı Küreler", "İçi Boş Senosfer", "Dolu Plerosfer", "Manyetik Ferrosfer", "Yanmamış Karbon", "Müllit İskeleti"],
      references: [
        { label: "Kutchko & Kim (2006, Fuel) — Fly Ash SEM-EDS (doi:10.1016/j.fuel.2006.05.016)", url: "https://www.semanticscholar.org/paper/Fly-ash-characterization-by-SEM%E2%80%93EDS-Kutchko-Kim/ff7bda349224d784d59ef41e1dc39147eab5c617" },
        { label: "PMC8272018 — Class F vs. Class C Fly Ash", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8272018/" },
        { label: "Deschner (EMPA, 2014) — Reaction of Siliceous Fly Ash", url: "https://www.dora.lib4ri.ch/empa/dload/empa%3A12350/PDF/Deschner-2014-Reaction_of_siliceous_fly_ash-(published_version).pdf" }
      ]
    },
    en: {
      name: "Fly Ash (Class F & Class C)",
      formula: "Al–Si / Ca–Al Glass + Mullite + Quartz",
      tag: "Pozzolanic / Hydraulic SCM (V / W)",
      subtitle: "Glassy spheres: cenospheres, plerospheres, ferrospheres & carbon",
      summary: "Coal-combustion byproduct quenched into spherical glass; Class F (<10% CaO) is pozzolanic while Class C (>10% CaO) exhibits self-hydraulic behavior.",
      morphology: "Smooth glass spheres, thin-walled hollow cenospheres (0.4–0.6 t/m³), sphere-packed plerospheres, dendritic iron ferrospheres and spongy unburned carbon.",
      opticsSem: "Isotropic glassy spheres in optical microscopy; bright iron spinels on ferrospheres in BSE, etched C-A-S-H rims and residual mullite needles after dissolution.",
      particleSize: "0.01–100 µm (predominantly silt fraction)",
      cementRole: "Ball-bearing effect improves workability, lowers hydration heat and builds 28–90d strength.",
      riskAlert: "Unburned carbon (LOI) adsorbs admixtures; high Ca-aluminate in Class C reduces sulfate resistance.",
      phases: ["Glassy Spheres", "Hollow Cenospheres", "Packed Plerospheres", "Ferrospheres", "Unburned Carbon", "Mullite Relics"],
      references: [
        { label: "Kutchko & Kim (2006, Fuel) — Fly Ash SEM-EDS (doi:10.1016/j.fuel.2006.05.016)", url: "https://www.semanticscholar.org/paper/Fly-ash-characterization-by-SEM%E2%80%93EDS-Kutchko-Kim/ff7bda349224d784d59ef41e1dc39147eab5c617" },
        { label: "PMC8272018 — Class F vs. Class C Fly Ash", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8272018/" },
        { label: "Deschner (EMPA, 2014) — Reaction of Siliceous Fly Ash", url: "https://www.dora.lib4ri.ch/empa/dload/empa%3A12350/PDF/Deschner-2014-Reaction_of_siliceous_fly_ash-(published_version).pdf" }
      ]
    }
  },
  {
    id: "silica_fume",
    category: "scm",
    styleId: 4,
    accent: "rgba(45, 212, 191, 0.96)",
    accentSoft: "rgba(45, 212, 191, 0.16)",
    phaseColors: ["#2dd4bf", "#5eead4", "#38bdf8", "#94a3b8", "#f59e0b", "#1e293b"],
    tr: {
      name: "Silis Dumanı (Mikro Silika)",
      formula: "Amorf SiO₂ (>%85–98)",
      tag: "Ultra İnce Puzolan (D)",
      subtitle: "0,1–0,15 µm amorf küreler, BET 15.000–30.000 m²/kg ve DSF aglomeratları",
      summary: "Silikon/ferrosilikon fırın bacalarından toplanan, Portland çimentosundan ~100 kat küçük ultra ince amorf silika küreleri.",
      morphology: "Pürüzsüz sub-mikron küreler ve taşıma için yoğunlaştırılmış (DSF) türde medyan ~28 µm boyutlu küresel aglomeratlar.",
      opticsSem: "XRD'de geniş amorf halo; BSE'de gri tonu kuvars ve C-S-H'a yakın olduğundan dağılmamış DSF aglomeratları reaksiyon halkalarıyla ayırt edilir.",
      particleSize: "Birincil 0,1–0,15 µm · DSF aglomerat ~28 µm",
      cementRole: "Agrega–hamur geçiş bölgesinde (ITZ) portlanditi hızla tüketip yoğun ikincil C-S-H oluşturarak geçirimsizliği maksimize eder.",
      riskAlert: "Yetersiz karıştırmada dağılmayan DSF aglomeratları reaktiviteyi düşürür ve yerel ASR odağı oluşturabilir.",
      phases: ["Birincil Nano Küreler", "DSF Aglomeratları", "ITZ Reaksiyon Halkası", "İkincil C-S-H", "Eser Kuvars/SiC", "Mikro Boşluk"],
      references: [
        { label: "EN 13263-1 — Silica Fume for Concrete", url: "https://standards.iteh.ai/catalog/standards/cen/503d9622-7c15-4d83-95c7-c6bbbdfc941a/en-13263-1-2005a1-2009" },
        { label: "Silica Fume Association / FHWA — User's Manual", url: "https://www.silicafume.org/pdf/silicafume-users-manual.pdf" }
      ]
    },
    en: {
      name: "Silica Fume (Microsilica)",
      formula: "Amorphous SiO₂ (>85–98%)",
      tag: "Ultra-Fine Pozzolan (D)",
      subtitle: "0.1–0.15 µm amorphous spheres, BET 15,000–30,000 m²/kg & DSF agglomerates",
      summary: "Byproduct of silicon/ferrosilicon electric arc furnaces consisting of ultra-fine amorphous SiO₂ spheres ~100× smaller than cement grains.",
      morphology: "Smooth sub-micron primary spheres clustered into hard ~28 µm median agglomerates in densified silica fume (DSF).",
      opticsSem: "Broad amorphous XRD halo; BSE gray level resembles quartz/C-S-H, so undispersed DSF lumps are spotted via reaction rims.",
      particleSize: "Primary 0.1–0.15 µm · DSF agglomerate ~28 µm",
      cementRole: "Eliminates weak oriented Ca(OH)₂ at the aggregate ITZ, creating ultra-dense impermeable concrete.",
      riskAlert: "Poor dispersion leaves intact DSF agglomerates that reduce pozzolanic efficiency.",
      phases: ["Primary Nano-spheres", "DSF Agglomerates", "ITZ Reaction Rim", "Secondary C-S-H", "Trace Quartz/SiC", "Micro-voids"],
      references: [
        { label: "EN 13263-1 — Silica Fume for Concrete", url: "https://standards.iteh.ai/catalog/standards/cen/503d9622-7c15-4d83-95c7-c6bbbdfc941a/en-13263-1-2005a1-2009" },
        { label: "Silica Fume Association / FHWA — User's Manual", url: "https://www.silicafume.org/pdf/silicafume-users-manual.pdf" }
      ]
    }
  },
  {
    id: "iron_ore",
    category: "iron_slag",
    styleId: 1,
    accent: "rgba(239, 68, 68, 0.96)",
    accentSoft: "rgba(239, 68, 68, 0.16)",
    phaseColors: ["#ef4444", "#94a3b8", "#f59e0b", "#cbd5e1", "#38bdf8", "#1e293b"],
    tr: {
      name: "Demir Cevheri",
      formula: "α-Fe₂O₃ · Fe₃O₄ · α-FeO(OH)",
      tag: "Birincil Demir Düzeltici",
      subtitle: "Hematit, manyetit, götit/limonit ve martitleşme psödomorfları",
      summary: "Farinin alümin modülünü (AM) dengelemek ve 1450 °C'de C₄AF sıvı fazını oluşturmak için kullanılan doğal demir oksit hammaddesi.",
      morphology: "Manyetit oktahedronlarının {111} düzlemleri boyunca hematitçe ornatıldığı martit dokusu, mikroplakalı hematit (MPH), oolitik kabuklar ve BIF bantları.",
      opticsSem: "Yansımalı ışıkta hematit parlak beyaz/anizotropik, manyetit pembemsi-gri/izotropik, götit koyu mavi-gri; SEM-EDS'de koyu kontrastlı kuvars ve kaolinit gangı ayrılır.",
      particleSize: "BIF serbestleşme 32–45 µm · Yoğunluk 4,27–5,26 g/cm³",
      cementRole: "C₄AF oluşumunu ve klinker ergime sıcaklığının düşürülmesini sağlar.",
      riskAlert: "Kaba kuvars gangı farin pişebilirliğini zorlaştırır; götitçe zengin cevherler yüksek rutubet, Al₂O₃ ve P₂O₅ getirebilir.",
      phases: ["Hematit (MPH)", "Manyetit Oktahedron", "Martit Lamelleri", "Götit / Limonit", "Kuvars / Kil Gangı", "Mikro Gözenek"],
      references: [
        { label: "Mindat — Hematite & Magnetite", url: "https://www.mindat.org/min-1856.html" },
        { label: "MDPI Minerals (2023) — Microplaty Hematite & Martite", url: "https://www.mdpi.com/2075-163x/13/9/1194" },
        { label: "PMC11802750 (2025) — Oolitic Ironstone Microstructure", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11802750/" }
      ]
    },
    en: {
      name: "Iron Ore",
      formula: "α-Fe₂O₃ · Fe₃O₄ · α-FeO(OH)",
      tag: "Primary Iron Corrective",
      subtitle: "Hematite, magnetite, goethite/limonite & martitization pseudomorphs",
      summary: "Natural iron oxide raw material used to tune alumina modulus (AM) and promote 1450 °C C₄AF melt formation during clinkerization.",
      morphology: "Martite pseudomorphs (hematite replacing magnetite along {111}), microplaty hematite (MPH), concentric oolites and banded iron formations (BIF).",
      opticsSem: "In reflected light: bright anisotropic hematite, pinkish-gray isotropic magnetite, darker blue-gray goethite; dark quartz/kaolinite gangue in SEM-BSE.",
      particleSize: "BIF liberation 32–45 µm · Density 4.27–5.26 g/cm³",
      cementRole: "Supplies Fe₂O₃ for C₄AF liquid phase and stable kiln coating.",
      riskAlert: "Coarse quartz gangue hurts burnability; goethitic ores add moisture, Al₂O₃ and P₂O₅.",
      phases: ["Hematite (MPH)", "Magnetite Octahedra", "Martite Lamellae", "Goethite / Limonite", "Quartz / Clay Gangue", "Micro-pores"],
      references: [
        { label: "Mindat — Hematite & Magnetite", url: "https://www.mindat.org/min-1856.html" },
        { label: "MDPI Minerals (2023) — Microplaty Hematite & Martite", url: "https://www.mdpi.com/2075-163x/13/9/1194" },
        { label: "PMC11802750 (2025) — Oolitic Ironstone Microstructure", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11802750/" }
      ]
    }
  },
  {
    id: "steel_slag",
    category: "iron_slag",
    styleId: 1,
    accent: "rgba(244, 63, 94, 0.96)",
    accentSoft: "rgba(244, 63, 94, 0.16)",
    phaseColors: ["#f59e0b", "#38bdf8", "#e2e8f0", "#a855f7", "#ef4444", "#1e293b"],
    tr: {
      name: "Çelik Cürufu (BOF/LD & EAF)",
      formula: "β/γ-C₂S · C₃S · RO (Fe,Mn,Mg)O · C₂F · f-CaO",
      tag: "Metalürjik Yan Ürün",
      subtitle: "Kristalli ovoid larnit, parlak dendritik RO fazı ve f-CaO/MgO riski",
      summary: "Yavaş soğutulduğu için YFC'nin aksine yoğun kristalli yapıya sahip çelikhane yan ürünü; BOF yüksek CaO (%40–55), EAF yüksek Fe (%22–35) içerir.",
      morphology: "Yuvarlatılmış β-C₂S (larnit) taneleri, ara fazda parlak dendritik/damlacıksı RO katı çözeltisi, lamelsi srebrodolskit (C₂F) ve çözünmemiş f-CaO/periklaz kümeleri.",
      opticsSem: "SEM-BSE'de RO fazı ve ferrit en parlak kontrastı verir. Yavaş soğumada 400–500 °C'de β→γ-C₂S dönüşümü yaklaşık %12 (kaynaklara göre %11–14) hacim genleşmesiyle tozlaşma (dusting) yaratır.",
      particleSize: "Heterojen kristalli · düşük R³ reaktivitesi",
      cementRole: "Farinde CaO/Fe₂O₃ kaynağı olarak veya ince öğütme/karbonatlaşma sonrası mineral katkı olarak değerlendirilir.",
      riskAlert: "f-CaO hidratasyonu +%98, f-MgO (periklaz) hidratasyonu kaynağa göre yaklaşık +%117–148 hacim genleşmesiyle betonda geç dönem çatlamaya yol açar.",
      phases: ["Larnit (β/γ-C₂S)", "Trikalsiyum Silikat (C₃S)", "RO Fazı (Wüstit)", "Srebrodolskit (C₂F)", "f-CaO & Periklaz", "Mikro Çatlak"],
      references: [
        { label: "Euroslag — Ferrous Slags Overview", url: "https://www.euroslag.com/ferrous-slags/" },
        { label: "Mindat — Larnite & Wüstite", url: "https://www.mindat.org/min-2333.html" },
        { label: "DNB — f-CaO (+98%) & f-MgO (+148%) Expansion", url: "https://d-nb.info/1400537495/34" },
        { label: "ICT Report 14-015 — Steel Slag Volume Stability", url: "https://rosap.ntl.bts.gov/view/dot/27893/dot_27893_DS1.pdf" }
      ]
    },
    en: {
      name: "Steel Slag (BOF/LD & EAF)",
      formula: "β/γ-C₂S · C₃S · RO (Fe,Mn,Mg)O · C₂F · f-CaO",
      tag: "Metallurgical Byproduct",
      subtitle: "Crystalline ovoid larnite, bright dendritic RO phase & f-CaO/MgO risk",
      summary: "Slowly cooled crystalline steelmaking slag; BOF carries higher CaO (40–55%) while EAF carries higher Fe (22–35%) and better volume stability.",
      morphology: "Ovoid β-C₂S (larnite) grains, bright dendritic/globular RO solid solution, lamellar srebrodolskite (C₂F) matrix and unassimilated f-CaO/periclase islands.",
      opticsSem: "RO phase and ferrite shine brightest in SEM-BSE. Slow cooling triggers β→γ-C₂S inversion (about +12% volume, 11–14% in the literature, causing dusting) at 400–500 °C.",
      particleSize: "Coarse crystalline · Low R³ reactivity",
      cementRole: "Used as raw meal CaO/Fe₂O₃ corrective or finely ground/carbonated SCM.",
      riskAlert: "f-CaO hydration (+98% vol) and f-MgO hydration (+117–148% vol, depending on source) cause severe delayed concrete expansion.",
      phases: ["Larnite (β/γ-C₂S)", "Tricalcium Silicate (C₃S)", "RO Phase (Wüstite)", "Srebrodolskite (C₂F)", "f-CaO & Periclase", "Micro-cracks"],
      references: [
        { label: "Euroslag — Ferrous Slags Overview", url: "https://www.euroslag.com/ferrous-slags/" },
        { label: "Mindat — Larnite & Wüstite", url: "https://www.mindat.org/min-2333.html" },
        { label: "DNB — f-CaO (+98%) & f-MgO (+148%) Expansion", url: "https://d-nb.info/1400537495/34" },
        { label: "ICT Report 14-015 — Steel Slag Volume Stability", url: "https://rosap.ntl.bts.gov/view/dot/27893/dot_27893_DS1.pdf" }
      ]
    }
  },
  {
    id: "grit",
    category: "iron_slag",
    styleId: 1,
    accent: "rgba(14, 165, 233, 0.96)",
    accentSoft: "rgba(14, 165, 233, 0.16)",
    phaseColors: ["#38bdf8", "#94a3b8", "#f59e0b", "#ef4444", "#a855f7", "#1e293b"],
    tr: {
      name: "Grit (Raspa / Aşındırıcı Grit)",
      formula: "Amorf Fe-Silikat Camı / Martensitik Çelik / Granat",
      tag: "Endüstriyel Raspa Atığı",
      subtitle: "Keskin çok yüzlü köşeli kırık: bakır cürufu, çelik (GP/GL/GH) ve granat",
      summary: "Yüzey raspa sonrası 'spent grit' olarak çimento farininde demir/silika kaynağı veya betonda ince agrega olarak değerlendirilen aşındırıcı taneler.",
      morphology: "Bakır cürufu gritinde keskin konkoidal camsı kırıklar (Mohs 6,5–7,5, < %1 serbest SiO₂); çelik gritinde ince temperlenmiş martensit (GP/GL/GH sertlik sınıfları).",
      opticsSem: "SEM'de keskin çok yüzlü köşeli kırık yüzeyleri; bakır gritinde vitröz amorf matriks, çelik gritinde homojen martensit–alt bainit metalografisi.",
      particleSize: "0,2–2,5 mm (raspa sınıfı) · Yoğunluk 3,4–7,6 g/cm³",
      cementRole: "Kullanılmış bakır cürufu griti farinde demir düzenleyici; betonda %20–40 ince agrega ikamesinde klorür direncinde iyileşme bildiren çalışmalar vardır (sonuçlar karışıma bağlıdır).",
      riskAlert: "Kullanılmış raspa gritinde boya/ağır metal (Zn, Pb, Cu) ve klorür kontaminasyonu giriş kabulünde izlenmelidir.",
      phases: ["Bakır Cürufu Camı", "Keskin Konkoidal Yüzey", "Martensitik Çelik (GH)", "Almandin Granat", "Eser Boya/Oksit Kalıntısı", "Kırık Boşluk"],
      references: [
        { label: "ISO 11124-3 — High-Carbon Cast-Steel Grit", url: "https://cdn.standards.iteh.ai/samples/19112/7645e6d9ca55491aa91ff92b91949384/ISO-11124-3-1993.pdf" },
        { label: "MDPI Materials (2022) — Copper Slag Grit in Cement & Concrete", url: "https://www.mdpi.com/1996-1944/15/23/8594" },
        { label: "USGS Bulletin 2209-L — Industrial Garnet", url: "https://pubs.usgs.gov/bul/b2209-l/" }
      ]
    },
    en: {
      name: "Grit (Abrasive / Blasting Grit)",
      formula: "Amorphous Fe-Silicate Glass / Martensitic Steel / Garnet",
      tag: "Spent Blasting Media",
      subtitle: "Sharp polyhedral angular fractures: copper slag, cast steel (GP/GL/GH) & garnet",
      summary: "Spent abrasive blasting media reused in cement raw meal as an iron/silica corrective or as fine aggregate in concrete.",
      morphology: "Conchoidal glassy angular shards in copper slag grit (Mohs 6.5–7.5, <1% free SiO₂); fine tempered martensite in cast-steel grit (GP/GL/GH hardness grades).",
      opticsSem: "Sharp multi-faceted cutting edges in SEM; vitreous amorphous matrix in water-granulated copper grit vs. homogeneous martensite in steel grit.",
      particleSize: "0.2–2.5 mm (blast grade) · Density 3.4–7.6 g/cm³",
      cementRole: "Spent copper slag grit supplies Fe₂O₃/SiO₂ to raw meal or replaces 20–40% fine aggregate (studies report improved chloride resistance; results are mix-dependent).",
      riskAlert: "Monitor spent grit for coating/heavy-metal (Zn, Pb, Cu) and chloride contamination at intake.",
      phases: ["Copper Slag Glass", "Conchoidal Edges", "Martensitic Steel (GH)", "Almandine Garnet", "Trace Coating/Oxide", "Intergranular Void"],
      references: [
        { label: "ISO 11124-3 — High-Carbon Cast-Steel Grit", url: "https://cdn.standards.iteh.ai/samples/19112/7645e6d9ca55491aa91ff92b91949384/ISO-11124-3-1993.pdf" },
        { label: "MDPI Materials (2022) — Copper Slag Grit in Cement & Concrete", url: "https://www.mdpi.com/1996-1944/15/23/8594" },
        { label: "USGS Bulletin 2209-L — Industrial Garnet", url: "https://pubs.usgs.gov/bul/b2209-l/" }
      ]
    }
  },
  {
    id: "iron_silicate",
    category: "iron_slag",
    styleId: 1,
    accent: "rgba(249, 115, 22, 0.96)",
    accentSoft: "rgba(249, 115, 22, 0.16)",
    phaseColors: ["#f97316", "#e2e8f0", "#64748b", "#facc15", "#38bdf8", "#1e293b"],
    tr: {
      name: "Demir Silikat (Fayalit / Bakır Cürufu)",
      formula: "Fe₂SiO₄ (Fayalit) + Fe₃O₄ + Silikat Camı",
      tag: "Alternatif Demir Düzeltici",
      subtitle: "İskeletsi/prizmatik fayalit, manyetit dendritleri ve eser Cu₂S damlacıkları",
      summary: "Bakır izabe fırınlarında 1200–1350 °C QFM dengesinde oluşan, ~%53–68 Fe₂O₃/FeO ve %26–35 SiO₂ içerikli yüksek verimli demir düzenleyici.",
      morphology: "Yavaş soğumada iri prizmatik/zonlu fayalit; orta–hızlı soğumada çıtamsı, iskeletsi ve spinifeks benzeri dendritik fayalit ile haç biçimli manyetit spinel dendritleri.",
      opticsSem: "SEM-BSE'de parlak beyaz manyetit dendritleri, orta gri fayalit çıtaları, koyu gri alümino-silikat camı ve ara boşluklarda <75 µm ultra parlak Cu₂S/Cu⁰ kürecikleri.",
      particleSize: "Yoğunluk: saf fayalit ≈ 4,4 g/cm³ (cüruf bunun altında) · Mohs 6,5–7 (Fayalit)",
      cementRole: "Düşük ergime sıcaklıklı fayalit/cam fazı klinker sıvı faz oluşumunu hızlandırır; 1450 °C'de f-CaO < %1,5 ile standart fazlar elde edilir.",
      riskAlert: "Yüksek sertlik (Mohs 6,5–7) farin değirmen aşınmasını artırabilir; eser Cu/Zn düzeyi klinker priz ve sızıntı limitleri için izlenmelidir.",
      phases: ["Fayalit Çıtaları (Fe₂SiO₄)", "Manyetit Dendritleri", "Silikat Cam Matrisi", "Cu₂S / Cu⁰ Damlacıkları", "Klinopiroksen", "Büzülme Boşluğu"],
      references: [
        { label: "GeoScienceWorld — Mineralogy of Copper Smelting Slags", url: "https://pubs.geoscienceworld.org/minersoc/books/edited-volume/2209/chapter/123362669/Mineralogy-of-slags-A-key-approach-for-our" },
        { label: "PMC12155639 (2025) — Copper Slag Iron Corrective in Clinkerization", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12155639/" },
        { label: "MDPI Minerals (2020) — Fayalite & Spinel Dendrites", url: "https://www.mdpi.com/2075-163x/10/4/321" },
        { label: "Mindat — Fayalite Mineral Data", url: "https://www.mindat.org/min-1458.html" }
      ]
    },
    en: {
      name: "Iron Silicate (Fayalite / Copper Slag)",
      formula: "Fe₂SiO₄ (Fayalite) + Fe₃O₄ + Silicate Glass",
      tag: "Alternative Iron Corrective",
      subtitle: "Skeletal/prismatic fayalite, magnetite dendrites & trace Cu₂S droplets",
      summary: "Pyrometallurgical copper smelting slag (~53–68% Fe₂O₃/FeO, 26–35% SiO₂) serving as a high-efficiency iron corrective in clinker raw meal.",
      morphology: "Coarse zoned prismatic fayalite on slow cooling; lath-like, skeletal and spinifex-like dendritic fayalite with cruciform magnetite spinel dendrites on faster cooling.",
      opticsSem: "In SEM-BSE: bright white magnetite dendrites, medium-gray fayalite laths, dark-gray silicate glass and ultra-bright <75 µm interstitial Cu₂S/Cu⁰ droplets.",
      particleSize: "Density: pure fayalite ≈ 4.4 g/cm³ (slag is lower) · Mohs 6.5–7 (Fayalite)",
      cementRole: "Low-melting fayalite/glass accelerates sintering melt formation, achieving f-CaO < 1.5% at 1450 °C.",
      riskAlert: "High hardness (Mohs 6.5–7) increases raw mill wear; trace Cu/Zn should be monitored for setting and leaching limits.",
      phases: ["Fayalite Laths (Fe₂SiO₄)", "Magnetite Dendrites", "Silicate Glass Matrix", "Cu₂S / Cu⁰ Droplets", "Clinopyroxene", "Shrinkage Pores"],
      references: [
        { label: "GeoScienceWorld — Mineralogy of Copper Smelting Slags", url: "https://pubs.geoscienceworld.org/minersoc/books/edited-volume/2209/chapter/123362669/Mineralogy-of-slags-A-key-approach-for-our" },
        { label: "PMC12155639 (2025) — Copper Slag Iron Corrective in Clinkerization", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12155639/" },
        { label: "MDPI Minerals (2020) — Fayalite & Spinel Dendrites", url: "https://www.mdpi.com/2075-163x/10/4/321" },
        { label: "Mindat — Fayalite Mineral Data", url: "https://www.mindat.org/min-1458.html" }
      ]
    }
  },
  {
    id: "pyrite_cinder",
    category: "iron_slag",
    styleId: 1,
    accent: "rgba(220, 38, 38, 0.96)",
    accentSoft: "rgba(220, 38, 38, 0.16)",
    phaseColors: ["#dc2626", "#94a3b8", "#f59e0b", "#cbd5e1", "#fb7185", "#1e293b"],
    tr: {
      name: "Pirit Külü (Pyrite Cinder)",
      formula: "Fe₂O₃ (%63–86,5) + Fe₃O₄ + Gang Kuvars",
      tag: "Kavrulmuş Demir Düzeltici",
      subtitle: "500–850 °C kavurma kaynaklı süngerimsi/gözenekli hematit–manyetit",
      summary: "Sülfürik asit tesislerinde piritin (FeS₂) oksidatif kavrulmasıyla oluşan, <60 µm incelikte demir oksitçe zengin endüstriyel yan ürün.",
      morphology: "Kavurma sırasında SO₂ gaz çıkışı nedeniyle yoğun mikro-kanallı, süngerimsi/gözenekli ve yüksek sıcaklıkta kısmen sinterleşmiş pürüzlü agregatlar.",
      opticsSem: "XRD'de baskın hematit ve manyetit + gang kuvars; SEM'de yüksek yüzey alanlı gözenekli demir oksit iskeleti izlenir.",
      particleSize: "Çoğunlukla <60 µm (doğrudan farin beslemeye uygun)",
      cementRole: "Sıvı faz oluşum sıcaklığını düşürerek C₄AF gelişimini destekler; endüstriyel denemelerde CEM I dayanımının doğal cevherle benzer kaldığı bildirilmiştir (tesise özgü doğrulama gerekir).",
      riskAlert: "Ham pirit külündeki kalıntı SO₃ (~%1,38) ve eser ağır metaller (As, Pb, Zn) klinkerleşmede büyük oranda tutulabilir; TCLP/SPLP testleriyle ayrıca doğrulanmalıdır.",
      phases: ["Gözenekli Hematit", "Manyetit Fazı", "Sinterleşmiş Kabuk", "Gang Kuvars", "Eser Sülfat Kalıntısı", "SO₂ Gaz Kanalları"],
      references: [
        { label: "Alp et al. (2009, J. Hazard. Mater., doi:10.1016/j.jhazmat.2008.10.129)", url: "https://pubmed.ncbi.nlm.nih.gov/19100685/" },
        { label: "MDPI Metals (2016) — Pyrite Roasting Microstructure", url: "https://www.mdpi.com/2075-4701/6/4/88" }
      ]
    },
    en: {
      name: "Pyrite Cinder",
      formula: "Fe₂O₃ (63–86.5%) + Fe₃O₄ + Quartz Gangue",
      tag: "Roasted Iron Corrective",
      subtitle: "Spongy porous sintered hematite–magnetite from 500–850 °C roasting",
      summary: "Iron-rich industrial byproduct (<60 µm) from oxidative roasting of pyrite (FeS₂) in sulfuric acid plants, substituting natural iron ore.",
      morphology: "Highly porous, spongy iron oxide skeleton perforated by SO₂ escape micro-channels and partially sintered rough aggregates.",
      opticsSem: "Dominant hematite and magnetite with minor quartz in XRD; high-surface-area porous sintered grains in SEM.",
      particleSize: "Predominantly <60 µm (ready for raw meal feed)",
      cementRole: "Lowers melt onset temperature and supports C₄AF formation; industrial trials report CEM I strength similar to natural iron ore (verify plant-specifically).",
      riskAlert: "Residual SO₃ (~1.38%) and trace heavy metals (As, Pb, Zn) can largely be retained in clinker; confirm with TCLP/SPLP leaching tests.",
      phases: ["Porous Hematite", "Magnetite Phase", "Sintered Crust", "Quartz Gangue", "Trace Sulfate", "SO₂ Escape Channels"],
      references: [
        { label: "Alp et al. (2009, J. Hazard. Mater., doi:10.1016/j.jhazmat.2008.10.129)", url: "https://pubmed.ncbi.nlm.nih.gov/19100685/" },
        { label: "MDPI Metals (2016) — Pyrite Roasting Microstructure", url: "https://www.mdpi.com/2075-4701/6/4/88" }
      ]
    }
  },
  {
    id: "clay",
    category: "clay_corrector",
    styleId: 4,
    accent: "rgba(16, 185, 129, 0.96)",
    accentSoft: "rgba(16, 185, 129, 0.16)",
    phaseColors: ["#10b981", "#38bdf8", "#f59e0b", "#a855f7", "#cbd5e1", "#1e293b"],
    tr: {
      name: "Kil & Kalsine Kil (Metakaolin)",
      formula: "Kaolinit (1:1) · İllit / Smektit (2:1) · Klorit",
      tag: "SiO₂/Al₂O₃ Kaynağı & LC³ Katkısı",
      subtitle: "Psödo-hekzagonal kaolinit kitapçıkları, kıvrımlı smektit ve amorf metakaolin",
      summary: "Klinker farininin ana alüminosilikat kaynağı; 600–800 °C kalsinasyonla dehidroksile olarak LC³ çimentolarında en yüksek puzolanik aktiviteyi sağlar.",
      morphology: "Kaolinit (7,13–7,2 Å) 1–5 µm psödo-hekzagonal plakacık/kitapçıklar; illit (~10 Å) ince çıtamsı/lifsi; smektit kıvrımlı bal peteği (<0,2 µm'ye ayrışabilir); klorit (~14 Å) bıçaksı/rozet kümeleri.",
      opticsSem: "Kalsinasyonda kaolinit 7,16 Å pikini kaybedip amorf metakaoline döner; ²⁷Al NMR ve BSE gözlemleri kaolinitin illit ve smektitten çok daha reaktif olduğu sonucunu destekler.",
      particleSize: "0,1–5 µm (smektit <0,2 µm'ye dağılabilir)",
      cementRole: "LC³ (%50 klinker, %30 kalsine kil, %15 kalker, %5 alçı) sisteminde %30–40 CO₂ azaltımı ve üstün klorür direnci sağlar.",
      riskAlert: "Kalsine kaolinitin hızlı Al çözünmesi sülfat dengesini kaydırır; yüksek smektit ise hamur su ihtiyacını ve büzülmeyi artırır.",
      phases: ["Kaolinit Kitapçıkları", "Kıvrımlı Smektit", "İllit Çıtaları", "Klorit Rozetleri", "Amorf Metakaolin", "Tabakalar Arası Boşluk"],
      references: [
        { label: "Fernandez, Martirena & Scrivener (2011, CCR, doi:10.1016/j.cemconres.2010.09.013)", url: "https://infoscience.epfl.ch/entities/publication/6af66905-b4a9-4a29-9e0a-a9de0575e4f8" },
        { label: "Scrivener et al. (2018, CCR) — LC³ (doi:10.1016/j.cemconres.2017.08.017)", url: "https://infoscience.epfl.ch/entities/publication/c401bbef-6490-4e05-aa20-39ebce08b198" },
        { label: "Wilson et al. (2014, Clay Minerals) — Clay SEM Morphologies", url: "https://pubs.geoscienceworld.org/minersoc/claymin/article/49/2/147/56802/The-influence-of-individual-clay-minerals-on" }
      ]
    },
    en: {
      name: "Clay & Calcined Clay (Metakaolin)",
      formula: "Kaolinite (1:1) · Illite / Smectite (2:1) · Chlorite",
      tag: "Aluminosilicate Source & LC³ SCM",
      subtitle: "Pseudo-hexagonal kaolinite booklets, curled smectite & amorphous metakaolin",
      summary: "Primary aluminosilicate raw meal feed; thermal dehydroxylation at 600–800 °C creates highly reactive amorphous metakaolin for LC³ cements.",
      morphology: "Kaolinite (7.13–7.2 Å) forms 1–5 µm pseudo-hexagonal booklets; illite (~10 Å) lath/filamentous plates; smectite curled honeycomb flakes (<0.2 µm); chlorite (~14 Å) bladed rosettes.",
      opticsSem: "Calcination collapses kaolinite's 7.16 Å peak into disordered metakaolin; ²⁷Al NMR and BSE observations support far higher pozzolanic reactivity than illite or montmorillonite.",
      particleSize: "0.1–5 µm (smectite disperses <0.2 µm)",
      cementRole: "Enables 30–40% CO₂ reduction in LC³-50 (50% clinker, 30% calcined clay, 15% limestone, 5% gypsum).",
      riskAlert: "Rapid Al dissolution from metakaolin requires sulfate rebalancing; high smectite increases water demand.",
      phases: ["Kaolinite Booklets", "Curled Smectite", "Illite Laths", "Chlorite Rosettes", "Amorphous Metakaolin", "Interlayer Voids"],
      references: [
        { label: "Fernandez, Martirena & Scrivener (2011, CCR, doi:10.1016/j.cemconres.2010.09.013)", url: "https://infoscience.epfl.ch/entities/publication/6af66905-b4a9-4a29-9e0a-a9de0575e4f8" },
        { label: "Scrivener et al. (2018, CCR) — LC³ (doi:10.1016/j.cemconres.2017.08.017)", url: "https://infoscience.epfl.ch/entities/publication/c401bbef-6490-4e05-aa20-39ebce08b198" },
        { label: "Wilson et al. (2014, Clay Minerals) — Clay SEM Morphologies", url: "https://pubs.geoscienceworld.org/minersoc/claymin/article/49/2/147/56802/The-influence-of-individual-clay-minerals-on" }
      ]
    }
  },
  {
    id: "marl",
    category: "clay_corrector",
    styleId: 0,
    accent: "rgba(234, 179, 8, 0.96)",
    accentSoft: "rgba(234, 179, 8, 0.16)",
    phaseColors: ["#eab308", "#10b981", "#cbd5e1", "#38bdf8", "#f59e0b", "#1e293b"],
    tr: {
      name: "Marn (Marl)",
      formula: "%35–65 Mikritik CaCO₃ + Kil Mineralleri",
      tag: "Doğal Homojen Farin Hammaddesi",
      subtitle: "Mikritik kalsit, illit/smektit/kaolinit matrisi ve foraminifer fosilleri",
      summary: "Kalsiyum karbonat ile kil minerallerinin mikron altı ölçekte doğal olarak iç içe geçtiği sedimanter kayaç; en yüksek pişebilirliğe sahip farin hammaddelerinden biri.",
      morphology: "<4 µm mikritik kalsit ile <2 µm kil yaprakçıklarının homojen matrisi, kırıklarda sparik kalsit damarları, silt boyutlu kuvars ve planktonik foraminifer kavkıları.",
      opticsSem: "İnce kesitte koyu ince taneli mikrit-kil hamuru içinde parlak bioklastlar ve ikincil sparik damarlar kolayca ayırt edilir.",
      particleSize: "Mikrit <4 µm · Kil <2 µm · Silt kuvars 10–60 µm",
      cementRole: "Kısa katı hal difüzyon mesafesiyle düşük enerjiyle pişer; kalsine marnlarda kalan CaCO₃ + CAH sinerjisi karboalüminat üreterek klorür girişini azaltır.",
      riskAlert: "Ocak basamakları arasında CaCO₃/kil oranı hızla değişebileceğinden online analizör (PGNAA) ile harman takibi gerekir.",
      phases: ["Mikritik Kalsit", "Kil Matrisi", "Sparik Kalsit Damarı", "Foraminifer Bioklast", "Silt Kuvars", "Mikro Gözenek"],
      references: [
        { label: "Justnes et al. (2014, Adv. Cem. Res., doi:10.1680/adcr.13.00040)", url: "https://www.emerald.com/jadcr/article/26/6/344/461739/Durability-of-mortar-with-calcined-marl-as" },
        { label: "MDPI Minerals (2025) — Marl Microtexture & Sparry Calcite", url: "https://www.mdpi.com/2075-163X/15/11/1135" }
      ]
    },
    en: {
      name: "Marl (Calcareous Claystone)",
      formula: "35–65% Micritic CaCO₃ + Clay Minerals",
      tag: "Natural Homogeneous Raw Mix",
      subtitle: "Micritic calcite, illite/smectite/kaolinite matrix & microfossils",
      summary: "Sedimentary rock intimately mixing fine micritic calcite and clay minerals at sub-micron scale, offering superior kiln burnability.",
      morphology: "Homogeneous <4 µm micritic calcite + <2 µm clay matrix, secondary sparry calcite veins, silt quartz and planktonic foraminifer shells.",
      opticsSem: "Fine dark micrite-clay groundmass in thin section hosting bright bioclasts and diagenetic sparite veinlets.",
      particleSize: "Micrite <4 µm · Clay <2 µm · Silt quartz 10–60 µm",
      cementRole: "Short diffusion paths ease clinkerization; calcined marl forms carboaluminates that cut chloride ingress.",
      riskAlert: "Rapid CaCO₃/clay shifts across quarry benches require online analyzer (PGNAA) blending control.",
      phases: ["Micritic Calcite", "Clay Matrix", "Sparry Calcite Veins", "Foraminifer Bioclasts", "Silt Quartz", "Micro-pores"],
      references: [
        { label: "Justnes et al. (2014, Adv. Cem. Res., doi:10.1680/adcr.13.00040)", url: "https://www.emerald.com/jadcr/article/26/6/344/461739/Durability-of-mortar-with-calcined-marl-as" },
        { label: "MDPI Minerals (2025) — Marl Microtexture & Sparry Calcite", url: "https://www.mdpi.com/2075-163X/15/11/1135" }
      ]
    }
  },
  {
    id: "bauxite",
    category: "clay_corrector",
    styleId: 1,
    accent: "rgba(234, 88, 12, 0.96)",
    accentSoft: "rgba(234, 88, 12, 0.16)",
    phaseColors: ["#ea580c", "#f59e0b", "#dc2626", "#10b981", "#cbd5e1", "#1e293b"],
    tr: {
      name: "Boksit (Alümina Düzeltici)",
      formula: "Gibsit Al(OH)₃ · Böhmit/Diyaspor AlO(OH)",
      tag: "Alümina Modülü (AM) Düzelticisi",
      subtitle: "Konsantrik pisolitik (>2 mm) / oolitik (<2 mm) yumrular ve demir oksit matrisi",
      summary: "Farinde alümina modülünü (AM) yükseltmek ve CAC/CSA çimentoları üretmek için kullanılan temel alüminyum hidroksit/oksihidroksit cevheri.",
      morphology: "Lateritik yataklarda gibsit, karstik yataklarda (Seydişehir, Toroslar) böhmit ve diyaspor; kırmızımsı hematit/götit ve kaolinit matrisi içinde konsantrik pisolit ve oolitler.",
      opticsSem: "İnce kesitte koyu demir oksit halkalı pisolitik/oolitik yumrular; ısıtmada diyaspor doğrudan korunda (α-Al₂O₃), gibsit/böhmit geçiş alüminalarına dönüşür.",
      particleSize: "Oolit <2 mm · Pisolit >2 mm",
      cementRole: "C₃A ve C₄AF sıvı faz dengesini yönetir; hematit/götit matrisi aynı zamanda akı (flux) katkısı sunar.",
      riskAlert: "Karstik/diyasporik boksitler yüksek sertlikle öğütme enerjisini artırır; kalker karışımlı düşük tenörlü boksit AM'yi saptırır.",
      phases: ["Pisolit Çekirdeği", "Oolitik Kabuklar", "Hematit/Götit Matrisi", "Kaolinit Dolgusu", "Böhmit/Diyaspor", "Gözenek"],
      references: [
        { label: "MDPI Minerals (2025) — Pisolitic/Oolitic Bauxite Petrography", url: "https://www.mdpi.com/2075-163X/15/8/798" },
        { label: "Indian Bureau of Mines — Bauxite Mineralogy Monograph", url: "https://www.scribd.com/document/673272557/07172017165741Monograph-Bauxite-Ch3" }
      ]
    },
    en: {
      name: "Bauxite (Alumina Corrective)",
      formula: "Gibbsite Al(OH)₃ · Boehmite/Diaspore AlO(OH)",
      tag: "Alumina Modulus (AM) Corrective",
      subtitle: "Concentric pisolitic (>2 mm) / oolitic (<2 mm) nodules in Fe-oxide matrix",
      summary: "Primary alumina corrective raising raw meal AM and supplying Al₂O₃ for calcium aluminate/sulfoaluminate (CAC/CSA) cements.",
      morphology: "Gibbsite in lateritic ores; boehmite and diaspore in karstic deposits; concentric oolites and pisolites cemented by reddish hematite/goethite and kaolinite.",
      opticsSem: "Concentric iron-rich rings in thin section; on heating, diaspore dehydrates directly to corundum while gibbsite/boehmite form transition aluminas.",
      particleSize: "Oolite <2 mm · Pisolite >2 mm",
      cementRole: "Controls C₃A/C₄AF melt ratio; iron-oxide matrix provides natural fluxing assistance.",
      riskAlert: "Hard diasporic bauxites raise grinding power; calcareous low-grade batches depress raw meal AM.",
      phases: ["Pisolite Cores", "Oolitic Shells", "Hematite/Goethite Matrix", "Kaolinite Fill", "Boehmite/Diaspore", "Pores"],
      references: [
        { label: "MDPI Minerals (2025) — Pisolitic/Oolitic Bauxite Petrography", url: "https://www.mdpi.com/2075-163X/15/8/798" },
        { label: "Indian Bureau of Mines — Bauxite Mineralogy Monograph", url: "https://www.scribd.com/document/673272557/07172017165741Monograph-Bauxite-Ch3" }
      ]
    }
  },
  {
    id: "silica_sand",
    category: "clay_corrector",
    styleId: 2,
    accent: "rgba(250, 204, 21, 0.96)",
    accentSoft: "rgba(250, 204, 21, 0.16)",
    phaseColors: ["#facc15", "#38bdf8", "#f59e0b", "#ef4444", "#cbd5e1", "#1e293b"],
    tr: {
      name: "Silis Kumu / Kuvarsit",
      formula: "α-SiO₂ (Kuvars)",
      tag: "Silis Modülü (SM) Düzelticisi",
      subtitle: "Testere dişli kuvarsit sınırları, dalgalı sönme ve 45 µm pişebilirlik sınırı",
      summary: "Farinde silis modülünü (SM) yükseltmek için kullanılan yüksek saflıktaki silis kaynağı; klinker pişebilirliğine en hassas hammadde.",
      morphology: "Silis kumunda yuvarlak-yarı köşeli monokristalin taneler; metamorfik kuvarsitte sıkı kenetlenmiş testere dişli (serrated) polikristalin mozaik doku.",
      opticsSem: "Çapraz nikolde (XPL) tektonik deformasyonlu kuvars taneleri kademeli gölge dalgasıyla karakteristik dalgalı sönme (undulose extinction) gösterir.",
      particleSize: "Kritik farin sınırı: <45 µm (bazı tesislerde <32 µm)",
      cementRole: "Silikat fazlarını (C₃S + C₂S) destekler; <45 µm incelikte CaO ile sorunsuz tepkimeye girer.",
      riskAlert: ">45 µm iri serbest kuvars etrafında kalın belit kabuğu örerek sıkı belit yuvaları (belite clusters) ve yüksek sCaO doğurur.",
      phases: ["Monokristalin Kuvars", "Testere Dişli Sınır", "Dalgalı Sönme Zonu", ">45 µm Riskli Tane", "Eser Feldispat/Mika", "Taneler Arası Boşluk"],
      references: [
        { label: "MDPI Materials (2024) — Free Quartz >45 µm & Belite Clusters", url: "https://www.mdpi.com/1996-1944/17/14/3601" },
        { label: "Eur. J. Mineral. (2025) — Quartz Undulose Extinction", url: "https://ejm.copernicus.org/articles/37/151/2025/" },
        { label: "ASTM STP — Ono's Method & Belite Nests", url: "https://dl.astm.org/books/chapter-pdf/50216/10_1520_stp12642s.pdf" }
      ]
    },
    en: {
      name: "Silica Sand / Quartzite",
      formula: "α-SiO₂ (Quartz)",
      tag: "Silica Modulus (SM) Corrective",
      subtitle: "Serrated quartzite boundaries, undulose extinction & 45 µm burnability limit",
      summary: "High-purity silica corrective raising raw meal SM; the single most particle-size-sensitive raw material for kiln burnability.",
      morphology: "Rounded-to-subangular monocrystalline grains in silica sand; interlocking polycrystalline mosaic with serrated boundaries in metamorphic quartzite.",
      opticsSem: "Strained quartz grains display sweeping shadow bands (undulose extinction) under cross-polarized light (XPL).",
      particleSize: "Critical raw meal limit: <45 µm (or <32 µm)",
      cementRole: "Boosts silicate phase potential (C₃S + C₂S) when ground finely below 45 µm.",
      riskAlert: "Coarse free quartz (>45 µm) forms thick belite shells that block CaO diffusion, creating tight belite nests and high f-CaO.",
      phases: ["Monocrystalline Quartz", "Serrated Boundaries", "Undulose Strain Zone", ">45 µm Risk Grain", "Trace Feldspar/Mica", "Intergranular Void"],
      references: [
        { label: "MDPI Materials (2024) — Free Quartz >45 µm & Belite Clusters", url: "https://www.mdpi.com/1996-1944/17/14/3601" },
        { label: "Eur. J. Mineral. (2025) — Quartz Undulose Extinction", url: "https://ejm.copernicus.org/articles/37/151/2025/" },
        { label: "ASTM STP — Ono's Method & Belite Nests", url: "https://dl.astm.org/books/chapter-pdf/50216/10_1520_stp12642s.pdf" }
      ]
    }
  }
];

function makeBasis(axis, rng) {
  const w = normalize3(axis[0], axis[1], axis[2]);
  const ref = Math.abs(w[1]) < 0.88 ? [0, 1, 0] : [1, 0, 0];
  let u = cross3(w[0], w[1], w[2], ref[0], ref[1], ref[2]);
  u = normalize3(u[0], u[1], u[2]);
  const v = normalize3(...cross3(w[0], w[1], w[2], u[0], u[1], u[2]));
  if (rng) {
    const rot = rng() * Math.PI * 2;
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    return {
      u: [u[0] * c + v[0] * s, u[1] * c + v[1] * s, u[2] * c + v[2] * s],
      v: [-u[0] * s + v[0] * c, -u[1] * s + v[1] * c, -u[2] * s + v[2] * c],
      w
    };
  }
  return { u, v, w };
}

function writePt(data, idx, p, region, t, phase, extra, flow, normal = flow) {
  const p3 = idx * 3;
  const p4 = idx * 4;
  data.position[p3] = Number.isFinite(p[0]) ? p[0] : 0;
  data.position[p3 + 1] = Number.isFinite(p[1]) ? p[1] : 0;
  data.position[p3 + 2] = Number.isFinite(p[2]) ? p[2] : 0;
  data.meta[p4] = region;
  data.meta[p4 + 1] = t;
  data.meta[p4 + 2] = phase;
  data.meta[p4 + 3] = extra;
  data.flow[p3] = flow[0];
  data.flow[p3 + 1] = flow[1];
  data.flow[p3 + 2] = flow[2];
  data.normal[p3] = normal[0];
  data.normal[p3 + 1] = normal[1];
  data.normal[p3 + 2] = normal[2];
}

function finalizeShape(data, targetExtent = 21.5) {
  const p = data.position;
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (let i = 0; i < p.length; i += 3) {
    const x = p[i], y = p[i + 1], z = p[i + 2];
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (z < minZ) minZ = z;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
    if (z > maxZ) maxZ = z;
  }
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  const maxExt = Math.max(
    Math.max(Math.abs(minX - cx), Math.abs(maxX - cx)),
    Math.max(Math.abs(minY - cy), Math.abs(maxY - cy)),
    Math.max(Math.abs(minZ - cz), Math.abs(maxZ - cz)),
    0.001
  );
  const scale = targetExtent / maxExt;
  for (let i = 0; i < p.length; i += 3) {
    p[i] = (p[i] - cx) * scale;
    p[i + 1] = (p[i + 1] - cy) * scale;
    p[i + 2] = (p[i + 2] - cz) * scale;
  }
  const count = data.role.length;
  for (let i = 0; i < count; i++) {
    const p4 = i * 4;
    const reg = Math.round(data.meta[p4]);
    data.role[i] = reg;
    data.hierarchy[p4] = reg;
    data.hierarchy[p4 + 1] = -1;
    data.hierarchy[p4 + 2] = reg % 3;
    data.hierarchy[p4 + 3] = reg + 0.05;
  }
  return semanticSpatialSort(data);
}

function sampleBox(center, basis, hx, hy, hz, rng, shellBias = 0.72) {
  let lx = (rng() * 2 - 1) * hx;
  let ly = (rng() * 2 - 1) * hy;
  let lz = (rng() * 2 - 1) * hz;
  let ln = [0, 0, 1];
  if (rng() < shellBias) {
    const face = Math.floor(rng() * 6);
    const s = face % 2 === 0 ? 1 : -1;
    if (face < 2) { lx = s * hx; ln = [s, 0, 0]; }
    else if (face < 4) { ly = s * hy; ln = [0, s, 0]; }
    else { lz = s * hz; ln = [0, 0, s]; }
  }
  const p = [
    center[0] + basis.u[0] * lx + basis.v[0] * ly + basis.w[0] * lz,
    center[1] + basis.u[1] * lx + basis.v[1] * ly + basis.w[1] * lz,
    center[2] + basis.u[2] * lx + basis.v[2] * ly + basis.w[2] * lz
  ];
  const n = normalize3(
    basis.u[0] * ln[0] + basis.v[0] * ln[1] + basis.w[0] * ln[2],
    basis.u[1] * ln[0] + basis.v[1] * ln[1] + basis.w[1] * ln[2],
    basis.u[2] * ln[0] + basis.v[2] * ln[1] + basis.w[2] * ln[2]
  );
  return { p, n };
}

function sampleHexPlate(center, basis, radius, halfH, rng) {
  const sector = Math.PI / 3;
  const theta = rng() * Math.PI * 2;
  const sIdx = Math.floor(theta / sector);
  const localT = theta - sIdx * sector - Math.PI / 6;
  const hexB = Math.cos(Math.PI / 6) / Math.max(0.5, Math.cos(localT));
  const onCap = rng() < 0.62;
  const rNorm = onCap ? Math.sqrt(rng()) : 0.88 + 0.12 * rng();
  const hNorm = onCap ? (rng() < 0.5 ? 1 : -1) * (0.9 + 0.1 * rng()) : (rng() * 2 - 1);
  const lx = Math.cos(theta) * hexB * rNorm * radius;
  const ly = Math.sin(theta) * hexB * rNorm * radius;
  const lz = hNorm * halfH;
  const p = [
    center[0] + basis.u[0] * lx + basis.v[0] * ly + basis.w[0] * lz,
    center[1] + basis.u[1] * lx + basis.v[1] * ly + basis.w[1] * lz,
    center[2] + basis.u[2] * lx + basis.v[2] * ly + basis.w[2] * lz
  ];
  return { p, n: basis.w, rNorm };
}

/**
 * Builds a dedicated 3D procedural particle microstructure for any of the 16 raw materials.
 */
export function buildRawMaterialSpecimen(materialId, count, seed = 0x51a90001) {
  if (materialId === "clinker") {
    return buildClinkerSpecimen(count, seed, { c3s: 60, c2s: 17, c3a: 8.5, c4af: 9.5, freeCaO: 0.9, aliteSizeUm: 24 });
  }

  const rng = mulberry32(seed);
  const data = makeShapeData(count);

  if (materialId === "gypsum") {
    // Interlocking monoclinic prisms, acicular needles & dovetail twins
    const prisms = Array.from({ length: 28 }, () => ({
      c: randomDirection(rng).map(v => v * lerp(1.5, 11.5, rng())),
      b: makeBasis(randomDirection(rng), rng),
      hx: lerp(0.55, 1.45, rng()),
      hy: lerp(0.45, 1.15, rng()),
      hz: lerp(3.2, 6.8, rng())
    }));
    const needles = Array.from({ length: 160 }, () => ({
      c: randomDirection(rng).map(v => v * lerp(1.0, 13.0, rng())),
      d: randomDirection(rng),
      len: lerp(3.2, 7.2, rng())
    }));
    for (let i = 0; i < count; i++) {
      const f = i / count;
      if (f < 0.34) {
        const g = prisms[Math.floor(rng() * prisms.length)];
        const s = sampleBox(g.c, g.b, g.hx, g.hy, g.hz, rng, 0.78);
        writePt(data, i, s.p, 0, rng(), rng(), 0.7, g.b.w, s.n);
      } else if (f < 0.62) {
        const n = needles[Math.floor(rng() * needles.length)];
        const t = rng();
        const off = randomDirection(rng);
        const p = [n.c[0] + n.d[0] * (t - 0.5) * n.len + off[0] * 0.14, n.c[1] + n.d[1] * (t - 0.5) * n.len + off[1] * 0.14, n.c[2] + n.d[2] * (t - 0.5) * n.len + off[2] * 0.14];
        writePt(data, i, p, 1, t, rng(), 0.9, n.d, off);
      } else if (f < 0.76) {
        // Bassanite stubby columns
        const g = prisms[Math.floor(rng() * 10)];
        const s = sampleBox(g.c, g.b, g.hx * 0.85, g.hy * 0.85, g.hz * 0.38, rng, 0.82);
        writePt(data, i, s.p, 2, rng(), rng(), 0.85, g.b.w, s.n);
      } else if (f < 0.86) {
        const g = prisms[Math.floor(rng() * prisms.length)];
        const s = sampleBox(g.c, g.b, g.hx * 0.7, g.hy * 0.7, g.hx * 0.7, rng, 0.85);
        writePt(data, i, s.p, 3, rng(), rng(), 0.5, g.b.u, s.n);
      } else if (f < 0.94) {
        // Dovetail twin V-blade
        const side = rng() < 0.5 ? 1 : -1;
        const u = (rng() * 2 - 1) * 5.2;
        const v = rng() * 6.5;
        const p = [side * (0.8 + v * 0.42) + (rng() - 0.5) * 0.45, v - 3.2, u * 0.45];
        writePt(data, i, p, 4, v / 6.5, rng(), 0.9, [side * 0.4, 0.9, 0], [0, 0, 1]);
      } else {
        const d = randomDirection(rng);
        const rr = lerp(4, 14, rng());
        writePt(data, i, [d[0] * rr, d[1] * rr, d[2] * rr], 5, rng(), rng(), 0.3, d, d);
      }
    }
    return finalizeShape(data);
  }

  if (materialId === "fly_ash") {
    // Smooth glass spheres, cracked hollow cenospheres, packed plerospheres, ferrospheres, spongy carbon
    const spheres = Array.from({ length: 24 }, (_, idx) => ({
      c: idx === 0 ? [0, 0, 0] : randomDirection(rng).map(v => v * lerp(4.2, 13.8, rng())),
      r: lerp(1.5, 4.4, rng()),
      kind: idx < 10 ? 0 : idx < 15 ? 1 : idx < 19 ? 2 : 3
    }));
    for (let i = 0; i < count; i++) {
      const f = i / count;
      if (f < 0.32) {
        const s = spheres[Math.floor(rng() * 10)];
        const d = randomDirection(rng);
        const rr = s.r * (rng() < 0.78 ? lerp(0.92, 1.0, rng()) : Math.pow(rng(), 0.45));
        writePt(data, i, [s.c[0] + d[0] * rr, s.c[1] + d[1] * rr, s.c[2] + d[2] * rr], 0, rng(), 0.15, 0.2, d, d);
      } else if (f < 0.54) {
        // Cracked hollow cenosphere (cut-away cap reveals hollow interior)
        const s = spheres[10 + Math.floor(rng() * 5)];
        const d = randomDirection(rng);
        if (d[2] > 0.55) d[2] = -d[2];
        const rr = s.r * lerp(0.90, 1.0, rng());
        writePt(data, i, [s.c[0] + d[0] * rr, s.c[1] + d[1] * rr, s.c[2] + d[2] * rr], 1, rng(), 0.3, 0.8, d, d);
      } else if (f < 0.72) {
        // Plerosphere: outer shell + small inner sub-spheres
        const s = spheres[15 + Math.floor(rng() * 4)];
        if (rng() < 0.45) {
          const d = randomDirection(rng);
          if (d[0] > 0.45) d[0] = -d[0];
          const rr = s.r * lerp(0.93, 1.0, rng());
          writePt(data, i, [s.c[0] + d[0] * rr, s.c[1] + d[1] * rr, s.c[2] + d[2] * rr], 2, rng(), 0.5, 0.6, d, d);
        } else {
          const subIdx = Math.floor(rng() * 7);
          const ang = (subIdx / 7) * Math.PI * 2;
          const off = [Math.cos(ang) * s.r * 0.45, Math.sin(ang) * s.r * 0.45, ((subIdx % 3) - 1) * s.r * 0.32];
          const d = randomDirection(rng);
          const rr = s.r * 0.24 * lerp(0.7, 1.0, rng());
          writePt(data, i, [s.c[0] + off[0] + d[0] * rr, s.c[1] + off[1] + d[1] * rr, s.c[2] + off[2] + d[2] * rr], 2, rng(), 0.55, 0.75, d, d);
        }
      } else if (f < 0.86) {
        // Ferrosphere with dendritic surface ridges
        const s = spheres[19 + Math.floor(rng() * 5)];
        const d = randomDirection(rng);
        const ridge = 1.0 + 0.09 * Math.sin(d[0] * 18) * Math.cos(d[1] * 18);
        const rr = s.r * ridge * lerp(0.88, 1.0, rng());
        writePt(data, i, [s.c[0] + d[0] * rr, s.c[1] + d[1] * rr, s.c[2] + d[2] * rr], 3, rng(), 0.85, 0.9, d, d);
      } else if (f < 0.95) {
        // Spongy irregular unburned carbon
        const d = randomDirection(rng);
        const rr = lerp(2.0, 5.2, rng());
        const pore = 0.65 * Math.sin(d[0] * 9 + d[1] * 11);
        writePt(data, i, [-9.5 + d[0] * rr + pore, 5.5 + d[1] * rr, -4.5 + d[2] * rr], 4, rng(), 0.95, 0.4, d, d);
      } else {
        // Mullite needle relics
        const s = spheres[Math.floor(rng() * 10)];
        const d = randomDirection(rng);
        const t = rng();
        writePt(data, i, [s.c[0] + d[0] * s.r * t, s.c[1] + d[1] * s.r * t, s.c[2] + d[2] * s.r * t], 5, t, rng(), 0.8, d, d);
      }
    }
    return finalizeShape(data);
  }

  if (materialId === "ggbfs" || materialId === "grit") {
    // Sharp angular conchoidal glass shards / multi-faceted abrasive grit grains
    const shards = Array.from({ length: 24 }, () => ({
      c: randomDirection(rng).map(v => v * lerp(1.5, 13.0, rng())),
      b: makeBasis(randomDirection(rng), rng),
      hx: lerp(1.4, 3.6, rng()),
      hy: lerp(1.0, 2.8, rng()),
      hz: lerp(0.9, 2.5, rng())
    }));
    for (let i = 0; i < count; i++) {
      const f = i / count;
      const g = shards[Math.floor(rng() * shards.length)];
      const reg = f < 0.42 ? 0 : f < 0.68 ? 1 : f < 0.80 ? 2 : f < 0.90 ? 3 : f < 0.96 ? 4 : 5;
      if (reg === 0 || reg === 1) {
        // Conchoidal bevelled shard
        const s = sampleBox(g.c, g.b, g.hx, g.hy, g.hz, rng, 0.82);
        const curve = 0.28 * Math.sin((s.p[0] - g.c[0]) * 1.9 + (s.p[1] - g.c[1]) * 1.4);
        s.p[2] += curve;
        writePt(data, i, s.p, reg, rng(), 0.55, reg === 1 ? 0.9 : 0.5, g.b.w, s.n);
      } else if (reg === 2) {
        // Melilite laths (GGBFS) or martensite facets (steel grit)
        const s = sampleBox(g.c, g.b, g.hx * 0.25, g.hy * 0.25, g.hz * 1.35, rng, 0.8);
        writePt(data, i, s.p, 2, rng(), 0.7, 0.85, g.b.w, s.n);
      } else if (reg === 3 || reg === 4) {
        const d = randomDirection(rng);
        const r = Math.max(g.hx, g.hy) * lerp(1.02, 1.25, rng());
        writePt(data, i, [g.c[0] + d[0] * r, g.c[1] + d[1] * r, g.c[2] + d[2] * r], reg, rng(), 0.4, 0.7, d, d);
      } else {
        const d = randomDirection(rng);
        const rr = lerp(5, 14, rng());
        writePt(data, i, [d[0] * rr, d[1] * rr, d[2] * rr], 5, rng(), rng(), 0.3, d, d);
      }
    }
    return finalizeShape(data);
  }

  if (materialId === "clay") {
    // Stacked pseudo-hexagonal kaolinite booklets, curled honeycomb smectite flakes, illite laths
    const booklets = Array.from({ length: 16 }, () => ({
      c: randomDirection(rng).map(v => v * lerp(2.0, 12.2, rng())),
      b: makeBasis(randomDirection(rng), rng),
      r: lerp(2.0, 3.8, rng())
    }));
    for (let i = 0; i < count; i++) {
      const f = i / count;
      if (f < 0.38) {
        // Kaolinite booklet stacks (6 stacked hexagonal platelets)
        const bk = booklets[Math.floor(rng() * booklets.length)];
        const layer = (Math.floor(rng() * 6) - 2.5) * 0.42;
        const s = sampleHexPlate(bk.c, bk.b, bk.r, 0.14, rng);
        const p = [s.p[0] + bk.b.w[0] * layer, s.p[1] + bk.b.w[1] * layer, s.p[2] + bk.b.w[2] * layer];
        writePt(data, i, p, 0, s.rNorm, 0.85, 0.9, bk.b.w, s.n);
      } else if (f < 0.66) {
        // Curled honeycomb smectite sheets
        const bk = booklets[Math.floor(rng() * booklets.length)];
        const u = (rng() * 2 - 1) * 3.4;
        const v = (rng() * 2 - 1) * 3.4;
        const curl = 1.15 * Math.sin(u * 1.4) * Math.cos(v * 1.2);
        const p = [
          bk.c[0] + bk.b.u[0] * u + bk.b.v[0] * v + bk.b.w[0] * curl,
          bk.c[1] + bk.b.u[1] * u + bk.b.v[1] * v + bk.b.w[1] * curl,
          bk.c[2] + bk.b.u[2] * u + bk.b.v[2] * v + bk.b.w[2] * curl
        ];
        writePt(data, i, p, 1, rng(), 0.5, 0.8, bk.b.u, bk.b.w);
      } else if (f < 0.80) {
        // Illite filamentous laths
        const bk = booklets[Math.floor(rng() * booklets.length)];
        const s = sampleBox(bk.c, bk.b, 0.24, 0.08, 3.1, rng, 0.75);
        writePt(data, i, s.p, 2, rng(), 0.4, 0.85, bk.b.w, s.n);
      } else if (f < 0.89) {
        // Chlorite rosette blades
        const ang = (Math.floor(rng() * 8) / 8) * Math.PI * 2;
        const rad = lerp(0.5, 3.2, rng());
        const h = (rng() - 0.5) * 1.2;
        writePt(data, i, [8.5 + Math.cos(ang) * rad, -5.5 + h, 4.0 + Math.sin(ang) * rad], 3, rad / 3.2, 0.6, 0.7, [Math.cos(ang), 0, Math.sin(ang)], [0, 1, 0]);
      } else if (f < 0.96) {
        // Disordered amorphous metakaolin halo
        const bk = booklets[Math.floor(rng() * booklets.length)];
        const d = randomDirection(rng);
        const rr = bk.r * lerp(0.9, 1.5, rng());
        writePt(data, i, [bk.c[0] + d[0] * rr, bk.c[1] + d[1] * rr, bk.c[2] + d[2] * rr], 4, rng(), 0.9, 0.6, d, d);
      } else {
        const d = randomDirection(rng);
        const rr = lerp(3, 14, rng());
        writePt(data, i, [d[0] * rr, d[1] * rr, d[2] * rr], 5, rng(), rng(), 0.3, d, d);
      }
    }
    return finalizeShape(data);
  }

  if (materialId === "iron_silicate" || materialId === "steel_slag") {
    // Skeletal/lath fayalite + cruciform magnetite dendrites OR ovoid larnite + dendritic RO phase
    const isFayalite = materialId === "iron_silicate";
    const crystals = Array.from({ length: 30 }, () => ({
      c: randomDirection(rng).map(v => v * lerp(1.5, 13.0, rng())),
      b: makeBasis(randomDirection(rng), rng),
      r: lerp(1.4, 3.2, rng()),
      len: lerp(3.4, 7.2, rng())
    }));
    const dendrites = Array.from({ length: 24 }, () => ({
      c: randomDirection(rng).map(v => v * lerp(2.0, 13.0, rng())),
      b: makeBasis(randomDirection(rng), rng),
      arm: lerp(2.2, 4.4, rng())
    }));
    for (let i = 0; i < count; i++) {
      const f = i / count;
      if (f < 0.40) {
        const g = crystals[Math.floor(rng() * crystals.length)];
        if (isFayalite) {
          // Skeletal / lath-like fayalite prism
          const s = sampleBox(g.c, g.b, 0.55, 0.35, g.len * 0.5, rng, 0.85);
          writePt(data, i, s.p, 0, rng(), rng(), 0.8, g.b.w, s.n);
        } else {
          // Ovoid larnite (C2S)
          const d = randomDirection(rng);
          const rr = g.r * (rng() < 0.65 ? lerp(0.82, 1.0, rng()) : Math.pow(rng(), 0.45));
          writePt(data, i, [g.c[0] + d[0] * rr * 1.1, g.c[1] + d[1] * rr * 0.9, g.c[2] + d[2] * rr], 0, rng(), rng(), 0.7, d, d);
        }
      } else if (f < 0.64) {
        // Cruciform / tree-like magnetite or RO phase dendrites
        const dn = dendrites[Math.floor(rng() * dendrites.length)];
        const axisPick = Math.floor(rng() * 3);
        const dir = axisPick === 0 ? dn.b.u : axisPick === 1 ? dn.b.v : dn.b.w;
        const sideDir = axisPick === 0 ? dn.b.v : dn.b.u;
        const t = (rng() * 2 - 1) * dn.arm;
        const branch = rng() < 0.35 ? (rng() * 2 - 1) * dn.arm * 0.38 : 0;
        const p = [
          dn.c[0] + dir[0] * t + sideDir[0] * branch,
          dn.c[1] + dir[1] * t + sideDir[1] * branch,
          dn.c[2] + dir[2] * t + sideDir[2] * branch
        ];
        writePt(data, i, p, isFayalite ? 1 : 2, Math.abs(t) / dn.arm, 0.85, 0.95, dir, sideDir);
      } else if (f < 0.82) {
        // Glassy silicate matrix (fayalite) or lamellar ferrite / C3S (steel slag)
        const g = crystals[Math.floor(rng() * crystals.length)];
        const d = randomDirection(rng);
        const rr = g.r * lerp(1.05, 1.65, rng());
        writePt(data, i, [g.c[0] + d[0] * rr, g.c[1] + d[1] * rr, g.c[2] + d[2] * rr], isFayalite ? 2 : 3, rng(), 0.4, 0.6, d, d);
      } else if (f < 0.93) {
        // Bright Cu2S/Cu0 droplets (fayalite) or f-CaO/periclase hazard nests (steel slag)
        const anchor = dendrites[Math.floor(rng() * 8)];
        const d = randomDirection(rng);
        const rr = lerp(0.3, 1.15, rng());
        writePt(data, i, [anchor.c[0] + d[0] * rr, anchor.c[1] + d[1] * rr, anchor.c[2] + d[2] * rr], isFayalite ? 3 : 4, rng(), 0.25, 0.95, d, d);
      } else {
        const d = randomDirection(rng);
        const rr = lerp(3, 14, rng());
        writePt(data, i, [d[0] * rr, d[1] * rr, d[2] * rr], 5, rng(), rng(), 0.3, d, d);
      }
    }
    return finalizeShape(data);
  }

  if (materialId === "bauxite" || materialId === "iron_ore") {
    // Concentric pisolitic/oolitic nodules OR martitized octahedra + banded layers
    const isBauxite = materialId === "bauxite";
    const nodules = Array.from({ length: 18 }, () => ({
      c: randomDirection(rng).map(v => v * lerp(1.8, 13.0, rng())),
      r: lerp(1.8, 4.2, rng()),
      b: makeBasis(randomDirection(rng), rng)
    }));
    for (let i = 0; i < count; i++) {
      const f = i / count;
      const g = nodules[Math.floor(rng() * nodules.length)];
      if (f < 0.44) {
        const d = randomDirection(rng);
        if (isBauxite) {
          // Concentric shells (pisolite/oolite rings)
          const ring = (1 + Math.floor(rng() * 4)) / 4;
          const rr = g.r * ring * lerp(0.95, 1.0, rng());
          writePt(data, i, [g.c[0] + d[0] * rr, g.c[1] + d[1] * rr, g.c[2] + d[2] * rr], ring < 0.55 ? 0 : 1, ring, rng(), 0.8, d, d);
        } else {
          // Martitized magnetite octahedron (L1 projection)
          const n1 = Math.abs(d[0]) + Math.abs(d[1]) + Math.abs(d[2]) || 1;
          const rr = g.r * lerp(0.7, 1.15, rng());
          writePt(data, i, [g.c[0] + (d[0] / n1) * rr, g.c[1] + (d[1] / n1) * rr, g.c[2] + (d[2] / n1) * rr], rng() < 0.5 ? 0 : 1, rng(), rng(), 0.85, d, d);
        }
      } else if (f < 0.72) {
        // Hematite/goethite matrix or microplaty hematite lamellae
        const s = sampleHexPlate(g.c, g.b, g.r * 0.9, 0.16, rng);
        writePt(data, i, s.p, 2, s.rNorm, rng(), 0.75, g.b.w, s.n);
      } else if (f < 0.90) {
        const d = randomDirection(rng);
        const rr = g.r * lerp(1.05, 1.6, rng());
        writePt(data, i, [g.c[0] + d[0] * rr, g.c[1] + d[1] * rr, g.c[2] + d[2] * rr], rng() < 0.5 ? 3 : 4, rng(), rng(), 0.5, d, d);
      } else {
        const d = randomDirection(rng);
        const rr = lerp(3, 14, rng());
        writePt(data, i, [d[0] * rr, d[1] * rr, d[2] * rr], 5, rng(), rng(), 0.3, d, d);
      }
    }
    return finalizeShape(data);
  }

  // Remaining materials: limestone, marl, trass, silica_fume, pyrite_cinder, silica_sand
  const centers = Array.from({ length: 24 }, () => ({
    c: randomDirection(rng).map(v => v * lerp(1.4, 13.2, rng())),
    b: makeBasis(randomDirection(rng), rng),
    r: lerp(1.5, 3.6, rng())
  }));

  for (let i = 0; i < count; i++) {
    const f = i / count;
    const g = centers[Math.floor(rng() * centers.length)];

    if (materialId === "silica_fume") {
      // Ultra-fine clustered nano-spheres forming micron agglomerates
      const cluster = centers[Math.floor(rng() * 10)];
      const subDir = randomDirection(rng);
      const subR = cluster.r * Math.pow(rng(), 0.55);
      const nanoD = randomDirection(rng);
      const nanoR = 0.28 * lerp(0.6, 1.0, rng());
      const p = [
        cluster.c[0] + subDir[0] * subR + nanoD[0] * nanoR,
        cluster.c[1] + subDir[1] * subR + nanoD[1] * nanoR,
        cluster.c[2] + subDir[2] * subR + nanoD[2] * nanoR
      ];
      const reg = f < 0.48 ? 0 : f < 0.78 ? 1 : f < 0.90 ? 2 : f < 0.96 ? 3 : 5;
      writePt(data, i, p, reg, rng(), rng(), 0.7, nanoD, nanoD);
    } else if (materialId === "marl") {
      // Dense micrite-clay matrix + coiled foraminifer spiral bioclasts + sparite veins
      if (f < 0.18) {
        // Coiled microfossil spiral
        const t = rng() * Math.PI * 4.5;
        const rad = 0.45 * t;
        const tube = randomDirection(rng).map(v => v * (0.28 + 0.06 * t));
        const p = [Math.cos(t) * rad + tube[0], Math.sin(t) * rad + tube[1], tube[2]];
        writePt(data, i, p, 3, t / (Math.PI * 4.5), 0.75, 0.9, [-Math.sin(t), Math.cos(t), 0], tube);
      } else if (f < 0.30) {
        // Diagonal sparry calcite vein
        const t = (rng() * 2 - 1) * 14;
        const w = (rng() * 2 - 1) * 1.1;
        writePt(data, i, [t, t * 0.45 + w, (rng() * 2 - 1) * 3.5], 2, rng(), 0.6, 0.8, [0.9, 0.4, 0], [0, 1, 0]);
      } else {
        const d = randomDirection(rng);
        const rr = g.r * Math.pow(rng(), 0.45);
        const reg = f < 0.62 ? 0 : f < 0.86 ? 1 : f < 0.94 ? 4 : 5;
        writePt(data, i, [g.c[0] + d[0] * rr, g.c[1] + d[1] * rr, g.c[2] + d[2] * rr], reg, rng(), rng(), 0.5, d, d);
      }
    } else if (materialId === "limestone") {
      // Stepped rhombohedral calcite cleavage blocks + micrite matrix
      const shear = 0.34;
      const s = sampleBox(g.c, g.b, g.r * 0.85, g.r * 0.85, g.r * 0.85, rng, 0.8);
      s.p[0] += (s.p[1] - g.c[1]) * shear;
      const reg = f < 0.44 ? 0 : f < 0.68 ? 1 : f < 0.80 ? 2 : f < 0.90 ? 3 : f < 0.96 ? 4 : 5;
      writePt(data, i, s.p, reg, rng(), rng(), 0.75, g.b.w, s.n);
    } else if (materialId === "trass" || materialId === "pyrite_cinder") {
      // Spongy porous body with platy zeolite crystals (trass) or SO2 escape channels (pyrite cinder)
      if (f < 0.36 && materialId === "trass") {
        const s = sampleHexPlate(g.c, g.b, g.r * 0.55, 0.14, rng);
        writePt(data, i, s.p, 1, s.rNorm, 0.8, 0.85, g.b.w, s.n);
      } else {
        const d = randomDirection(rng);
        const rr = g.r * lerp(0.55, 1.15, rng());
        const cavity = 0.55 * Math.sin(d[0] * 10 + d[1] * 12) * Math.cos(d[2] * 9);
        const p = [g.c[0] + d[0] * (rr + cavity), g.c[1] + d[1] * (rr + cavity), g.c[2] + d[2] * (rr + cavity)];
        const reg = f < 0.42 ? 0 : f < 0.64 ? 1 : f < 0.78 ? 2 : f < 0.88 ? 3 : f < 0.94 ? 4 : 5;
        writePt(data, i, p, reg, rng(), rng(), 0.6, d, d);
      }
    } else {
      // silica_sand / quartzite: interlocking serrated polycrystalline mosaic + coarse >45 um risk grain
      const s = sampleHexPlate(g.c, g.b, g.r * 1.05, g.r * 0.78, rng);
      const serrate = 0.24 * Math.sin(s.p[0] * 3.5) * Math.cos(s.p[1] * 3.5);
      s.p[0] += serrate;
      const reg = f < 0.38 ? 0 : f < 0.58 ? 1 : f < 0.76 ? 2 : f < 0.90 ? 3 : f < 0.96 ? 4 : 5;
      writePt(data, i, s.p, reg, s.rNorm, rng(), reg === 3 ? 0.95 : 0.6, g.b.w, s.n);
    }
  }

  return finalizeShape(data);
}

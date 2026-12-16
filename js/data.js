/* ==========================================================================
   CMSL website content — edit this file to update the site.
   Everything marked "TODO" must be migrated from the old site
   (http://composite-moduli.org). Set SITE.draft = false before launch
   to hide the yellow migration notes.
   ========================================================================== */
window.SITE = {
  draft: true,
  labEn: "Composite Materials & Structures Laboratory",
  labShort: "CMSL",
  labKo: "복합재료 및 구조해석 연구실",
  dept: "Department of Mechanical Engineering, Sungkyunkwan University",
  address: "Natural Sciences Campus, Sungkyunkwan University, 2066 Seobu-ro, Jangan-gu, Suwon, Gyeonggi-do 16419, Korea",
  room: "TODO: 연구실 호실",
  email: "TODO: 대표 이메일",
  phone: "TODO: 연구실 전화번호",
  tagline: "Engineering the Interface between Materials Science and Mechanical Engineering",
  subTagline: "Tailoring Structural, Dynamic, and Electrochemical Performance for Future Mobility"
};

/* ---------- Research teams (hero diagram + home cards) ---------- */
window.TEAMS = [
  { id:"bsr", part:{name:"Tires & Weatherstrips", items:"Friction · Wear · Squeak noise", x:21, y:76, pos:"up"},
    name:"BSR (Buzz·Squeak·Rattle)", cls:"bsr", img:"assets/img/research/team-bsr.jpg",
    goal:"Friction, wear and noise of elastomers for quiet, durable vehicles",
    tasks:[{t:"Tire Friction & Wear", d:"Viscoelasticity-based friction master curves", img:"assets/img/research/bsr-1.jpg"},
           {t:"Friction & Noise", d:"Stick-slip mechanism and squeak noise reduction", img:"assets/img/research/bsr-2.jpg"}] },
  { id:"green", part:{name:"Interior", items:"Seats · Door trim · Panels", x:38, y:50, pos:"up"},
    name:"Green Composites", cls:"green", img:"assets/img/research/team-green.jpg",
    goal:"Sustainable, functional materials for lightweight vehicle interiors and structures",
    tasks:[{t:"Nature-derived & Eco-friendly Materials", d:"Natural-fiber (bamboo) composites for automotive parts", img:"assets/img/research/green-1.jpg"},
           {t:"Synthesis of Functional Materials", d:"Bio-PU foam + CNT for Joule-heating seats", img:"assets/img/research/green-2.jpg"}] },
  { id:"battery", part:{name:"Underfloor Battery Pack", items:"Energy source · Crash safety", x:60, y:84, pos:"up"},
    name:"Battery", cls:"bat", img:"assets/img/research/team-battery.jpg",
    goal:"Next-generation energy storage and crash-safe battery systems",
    tasks:[{t:"Refuelable Aluminum-Air Battery System", d:"Refuelable aluminum anode for UAM & EV", img:"assets/img/research/bat-1.jpg"},
           {t:"EV Battery Pack System", d:"Impact simulation & lightweight pack design", img:"assets/img/research/bat-2.jpg"}] },
  { id:"am", part:{name:"Body & Chassis", items:"Lightweight metal structures", x:86, y:44, pos:"up"},
    name:"Additive Manufacturing", cls:"am", img:"assets/img/research/team-am.jpg",
    goal:"AI- and simulation-driven metal 3D printing and architected metamaterials",
    tasks:[{t:"Process Design (Simulation & AI) & Metal 3DP", d:"Multi-scale DEM–CFD–FEM process modeling of LPBF", img:"assets/img/research/am-1.jpg"},
           {t:"Multiscale Structure Design", d:"AI-designed gyroid & lattice metamaterials", img:"assets/img/research/am-2.jpg"}] }
];

/* ---------- Research themes (Research page) ---------- */
window.THEMES = [
  { no:"I", team:"am", title:"Metal Additive Manufacturing",
    img:"assets/img/research/slide-7.jpg",
    desc:"Material-to-process design framework for laser powder bed fusion (LPBF): material characterization, microstructure design, defect mitigation, post-processing, and AI-aided process design.",
    points:["Metallic foam sandwich composites & layered metal-matrix composites for strength–ductility synergy",
            "In-situ TiC nanoparticle-reinforced CoCrFeNi medium-entropy alloy",
            "Physics-informed process–microstructure–property prediction model",
            "AI-aided discovery of stainless steels beyond the strength–ductility trade-off"],
    refs:"Acta Materialia (2026); Additive Manufacturing 85 (2024), 98 (2025); Mater. Sci. Eng. A 924 (2025); Optics & Laser Technology 190 (2025); Composites Part B 273 (2024)" },
  { no:"II", team:"am", title:"Metamaterials",
    img:"assets/img/research/slide-16.jpg",
    desc:"Material–structure engineering of architected metals, polymers and elastomers for impact absorption, cooling, acoustics and vibration damping, accelerated by AI-guided design.",
    points:["Impact energy-absorbing chiral architectures (TRIP-assisted metal lattices)",
            "Metamaterial-included conformal air-cooling for injection molds (48.47% better than water cooling, simulation)",
            "GF-infilled honeycombs & bone-inspired lattices for acoustic–mechanical–vibration performance",
            "AI-discovered broadband Helmholtz absorbers & damping architectures decoupling stiffness from damping"],
    refs:"Selected works under review / unpublished" },
  { no:"III", team:"battery", title:"Low-velocity Impact of Reinforced Polymers",
    img:"assets/img/research/slide-27.jpg",
    desc:"Energy-absorbing particulate and fiber-reinforced polymers, strain-rate dependent characterization, and validated impact simulation applied to EV battery pack design.",
    points:["PC/PA6 particulate composite: improved toughness while keeping modulus and strength",
            "Intermediate strain-rate tensile testing with digital image correlation",
            "Material-model optimization for woven GFRP under low-velocity impact",
            "EV battery pack design optimization (−5% weight, multi-performance)"],
    refs:"Polymer 254 (2022)" },
  { no:"IV", team:"bsr", title:"Friction and NVH of Elastomers",
    img:"assets/img/research/slide-40.jpg",
    desc:"Viscoelasticity-based modeling of rubber friction, wear and noise — from DMA master curves to FE analysis — for tires and automotive weatherstrips.",
    points:["Viscoelastic master curves (TTSP / WLF) and FRF-based NVH prediction",
            "Adhesion & hysteresis friction master curves; strain- and temperature-corrected friction–wear correlation",
            "Frequency-dependent loss modulus (ΔE″) as a material index for tire pattern noise",
            "TPE weatherstrip material design: squeak noise peak −58% — adopted in Hyundai·Kia mass production (2024~)"],
    refs:"Composites Part B 187 (2020); Advanced Composite Materials 32.4 (2023); Polymer Testing 116 (2022)" },
  { no:"V", team:"battery", title:"Refuelable Aluminum-Air Battery Research Center (ARC)",
    img:"assets/img/research/slide-50.jpg",
    desc:"A resource-circulating, ultra-high-energy-density aluminum-air battery recharged by refueling rather than mechanical swapping. NRF Innovation Challenge Project, 2026.04.01 – 2030.12.31 (57 months), 15 institutions, Director: Prof. Jonghwan Suhr.",
    points:["Aluminum alloy anode & electrolyte, refuelable fluidized anode, air-cathode catalysts, unit cell and stack/system",
            "Impinging-jet flow control to remove corrosion products",
            "Targets: 500 Wh/kg system energy density, 250 W/kg power density, ~1 cm/s high-speed refueling, ≥90% capacity after 10 cycles",
            "UAV demonstration; applications in mobility, defense, robotics and energy"],
    refs:"Theoretical energy density of Al-air: 8,100 Wh/kg" }
];

/* ---------- People ---------- */
window.PI = {
  name:"Jonghwan Suhr", nameKo:"서종환",
  title:"Professor, Department of Mechanical Engineering, Sungkyunkwan University",
  sub:"Director, Refuelable Aluminum-Air Battery Research Center",
  photo:"assets/img/prof-suhr.jpg",
  email:"TODO", office:"TODO", phone:"TODO",
  interests:["Green Composites","BSR (Buzz-Squeak-Rattle)","Additive Manufacturing","Refuelable Aluminum-Air Battery"],
  education:[
    ["2005","Ph.D., Mechanical Engineering, Rensselaer Polytechnic Institute, Troy, NY"],
    ["1997","M.S., Mechanical Engineering, Sungkyunkwan University, Korea"],
    ["1995","B.S., Mechanical Engineering, Sungkyunkwan University, Korea"]],
  positions:[
    ["2013 – present","Professor, Dept. of Mechanical Eng., Sungkyunkwan University"],
    ["2026 – present","Vice President, The Korean Society for Composite Materials (KSCM)"],
    ["2026 – present","Director, Center for Refuelable Aluminum-Air Battery Research, Innovation Challenge Project"],
    ["2016 – present","Technical Consulting Professor, Hyundai Motor Company"],
    ["2025 – present","Editor in Chief, Advanced Composite Materials"],
    ["2020 – 2025","Director, Center for Composite Materials and Concurrent Design"],
    ["2010 – 2013","Assistant Professor, Dept. of Mechanical Eng., University of Delaware, DE, USA"],
    ["2007 – 2010","Assistant Professor, Dept. of Mechanical Eng., University of Nevada, Reno, NV, USA"]],
  awards:[
    ["2010 – 2014","Technical Director, American Society of Mechanical Engineers (ASME)"],
    ["2020","Best Paper Award, Korean Society for Precision Engineering (KSPE)"],
    ["—","Best & Outstanding Paper Awards, Korean Society for Composite Materials (KSCM) (10 times)"],
    ["2007","Junior Faculty Award, University of Nevada"],
    ["2009","US National Science Foundation Early Faculty Career Award"],
    ["—","US Multidisciplinary University Research Initiative (MURI) Award, Air Force Office of Scientific Research (AFOSR)"],
    ["2016","Selected as an Overseas Distinguished Expert by the Chinese Government"],
    ["2010","Core Faculty Member, Center for Composite Materials (CCM), University of Delaware, USA"]]
};

/* group: "Researcher" | "Ph.D." | "M.S./Ph.D." | "M.S." | "Intern" | "Staff"
   TODO: migrate all members from the old People tab. */
window.MEMBERS = [
  // { name:"홍길동 (Gildong Hong)", group:"Ph.D.", email:"", interest:"", photo:"assets/img/people/hong.jpg" },
];
window.ALUMNI = [
  // { name:"", degree:"Ph.D. (2024)", now:"Hyundai Motor Company" },
];

/* ---------- Facilities (TODO: replace with the old Facilities tab list) ---------- */
window.FACILITIES = [
  // { name:"Dynamic Mechanical Analyzer (DMA)", model:"", category:"Material Characterization", desc:"", img:"assets/img/facilities/dma.jpg" },
];

/* ---------- Publications ----------
   type: "journal" | "conference" | "patent"
   Seeded with works cited in the 2026 seminar slides (venue/volume only;
   paper titles were not in the slides, "topic" is the slide caption). TODO: migrate the full list. */
window.PUBS = [
  { type:"journal", year:2026, authors:"T. Kim, et al.", title:"", topic:"Physics-informed process–microstructure–property prediction model", venue:"Acta Materialia", vol:"(2026)" },
  { type:"journal", year:2026, authors:"", title:"", topic:"Material-to-process design framework for metal additive manufacturing", venue:"Journal of Materials Research and Technology", vol:"(2026)" },
  { type:"journal", year:2025, authors:"Y. Fang, et al.", title:"", topic:"Metallic foam sandwich composites by LPBF", venue:"Materials Science and Engineering: A", vol:"924 (2025)" },
  { type:"journal", year:2025, authors:"Y. Fang, et al.", title:"", topic:"Layered metal matrix composites", venue:"Optics & Laser Technology", vol:"190 (2025)" },
  { type:"journal", year:2025, authors:"Y. Fang, et al.", title:"", topic:"Layered metal matrix composites", venue:"Additive Manufacturing", vol:"98 (2025)" },
  { type:"journal", year:2024, authors:"Y. Fang, et al.", title:"", topic:"Process design for overcoming strength–ductility trade-off", venue:"Additive Manufacturing", vol:"85 (2024)" },
  { type:"journal", year:2024, authors:"Y. Zhang, et al.", title:"", topic:"In-situ nanoparticle formation in CoCrFeNi/TiC medium-entropy alloy", venue:"Composites Part B: Engineering", vol:"273 (2024)" },
  { type:"journal", year:2024, authors:"", title:"", topic:"Mechanical properties of additively manufactured metals", venue:"Experimental Mechanics", vol:"64(8) (2024)" },
  { type:"journal", year:2023, authors:"", title:"", topic:"Material characterization & preparation for metal AM", venue:"Metals", vol:"13(9) (2023): 1550" },
  { type:"journal", year:2023, authors:"B. Yoon, et al.", title:"", topic:"Viscoelastic effects in finite element analysis of tire NVH (FRF)", venue:"Advanced Composite Materials", vol:"32(4) (2023)" },
  { type:"journal", year:2022, authors:"M.-K. Kim, et al.", title:"", topic:"PA6 reinforcement to improve impact energy absorption of polycarbonate", venue:"Polymer", vol:"254 (2022)" },
  { type:"journal", year:2022, authors:"B. Yoon, et al.", title:"", topic:"Viscoelasticity-based friction master curve", venue:"Polymer Testing", vol:"116 (2022)" },
  { type:"journal", year:2021, authors:"", title:"", topic:"Post-processing effects on additively manufactured metals", venue:"Surface & Coatings Technology", vol:"422 (2021)" },
  { type:"journal", year:2021, authors:"", title:"", topic:"Densification & deformation reduction in metal AM", venue:"Materials Research Express", vol:"8 (2021)" },
  { type:"journal", year:2020, authors:"B. Yoon, et al.", title:"", topic:"Viscoelastic master curves via time–temperature superposition", venue:"Composites Part B: Engineering", vol:"187 (2020)" },
  { type:"patent", year:2021, authors:"Hyundai Motor Co., Hwaseung Materials, SKKU (J. Suhr, S. H. Cho, B. Yoon)", title:"열가소성 탄성체 조성물 및 이에 의하여 제조된 열가소성 탄성체 (Thermoplastic elastomer composition and thermoplastic elastomer produced thereby)", venue:"Korean patent (registered); filed in US·China·Germany", vol:"2021.03.02" }
];

/* ---------- Event & News ---------- */
window.NEWS = [
  { date:"2026.09.22", cat:"Event", title:"Seminar: Engineering the Interface between Materials Science and Mechanical Engineering",
    body:"Prof. Jonghwan Suhr presented the lab's research on metal additive manufacturing, metamaterials, low-velocity impact, elastomer friction/NVH and the refuelable aluminum-air battery.", img:"" },
  { date:"2026.04.01", cat:"News", title:"Refuelable Aluminum-Air Battery Research Center (ARC) launched",
    body:"NRF Innovation Challenge Project (2026.04 – 2030.12, 57 months) with 15 institutions; Prof. Suhr serves as Director.", img:"assets/img/research/slide-53.jpg" },
  { date:"2026", cat:"News", title:"Prof. Suhr appointed Vice President of KSCM",
    body:"The Korean Society for Composite Materials.", img:"" },
  { date:"2025", cat:"News", title:"Prof. Suhr appointed Editor in Chief of Advanced Composite Materials", body:"", img:"" },
  { date:"2024", cat:"News", title:"TPE weatherstrip material adopted in Hyundai·Kia mass production",
    body:"SKKU–Hyundai Motor–Hwaseung Materials joint research on glass-friction noise reduction (acceleration amplitude −58%), applied to all Hyundai·Kia models from 2024 (North America from Feb. 2022).", img:"assets/img/research/slide-42.jpg" }
  // TODO: migrate all items from the old "Event & News" tab
];

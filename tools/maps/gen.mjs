/* Generates the two maps on network.html (collaborations, alumni).
   Usage: cd tools/maps && npm install && node gen.mjs
   Logos: assets/img/logos/<key>.png (a card shows the name until its logo file exists, e.g. kaist, gist, hit, dik, llnl). */
import * as d3 from 'd3-geo';
import {range} from 'd3-array';
import * as topo from 'topojson-client';
import fs from 'fs';
const world=JSON.parse(fs.readFileSync(new URL('./node_modules/world-atlas/countries-50m.json',import.meta.url)));
const land=topo.feature(world,world.objects.countries);
const W=1200,H=520;
const proj=d3.geoNaturalEarth1().rotate([-150,0]).scale(232).translate([W/2+10,H/2+52]);
// rotate so Korea is near center-left? Use rotate -150 keeps Pacific centered: Americas right, Europe left.
const path=d3.geoPath(proj);
const SKKU=[126.9759,37.2939];
const base=`<rect width="${W}" height="${H}" fill="#f4f8f9" rx="12"/>`+land.features.map(f=>`<path d="${path(f)}" fill="#dfe8eb" stroke="#fff" stroke-width=".6"/>`).join("");
const arc=(a,b)=>{const ip=d3.geoInterpolate(a,b);const pts=range(0,1.0001,.02).map(t=>proj(ip(t)));
  // lift the curve a little
  const [x0,y0]=pts[0],[x1,y1]=pts[pts.length-1];const L=Math.hypot(x1-x0,y1-y0);
  return "M"+pts.map(([x,y],i)=>{const t=i/(pts.length-1);return [x,y-Math.sin(Math.PI*t)*L*0.045]}).map(p=>p.map(v=>v.toFixed(1)).join(",")).join("L");};
const LOGO_DIR=new URL('../../assets/img/logos/',import.meta.url).pathname;
const logoWall=(items,title)=>`<div class="lw"><h4>${title}</h4><div class="lw-g">${items.map(([k,name,n])=>{const has=fs.existsSync(LOGO_DIR+k+'.png');
  return `<div class="lt" title="${name}">${has?`<img src="assets/img/logos/${k}.png" alt="${name}">`:`<b>${name}</b>`}</div>`}).join("")}</div></div>`;
function page(title,kicker,sub,svgInner,side,legend,wall=""){return `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/css/style.css">
<style>body{background:#fff}.mapsec{padding:44px 0 48px}.mh{text-align:center;margin-bottom:18px}.mk{font-size:13px;font-weight:800;letter-spacing:.18em;color:var(--teal-500)}
.mh h2{font-size:30px;margin:6px 0 8px;color:var(--teal-900)}.mh p{color:var(--muted);margin:0}
.mapwrap{display:grid;grid-template-columns:1fr;gap:16px}.mapbox{background:#fff;border:1px solid var(--line);border-radius:18px;padding:10px;box-shadow:0 10px 30px rgba(15,44,54,.06)}
.mapbox svg{width:100%;height:auto;display:block}.side{display:grid;grid-template-columns:repeat(3,1fr);gap:4px 28px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px 18px;box-shadow:0 10px 30px rgba(15,44,54,.06);font-size:13.5px}
.side h4{break-after:avoid;margin:0 0 6px;font-size:14px;color:var(--teal-900)}.side ul{list-style:none;margin:0 0 12px;padding:0}.side li{break-inside:avoid}.side>div{break-inside:avoid;margin-bottom:12px}.side li{display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px dashed var(--line);color:var(--ink-2)}
.side li b{color:var(--teal-700)}.lg{display:flex;gap:16px;justify-content:center;margin-top:10px;font-size:13px;color:var(--ink-2);flex-wrap:wrap}.lg span{display:inline-flex;align-items:center;gap:6px}.lg i{width:12px;height:12px;border-radius:50%;display:inline-block}
text{font-family:Pretendard,system-ui,sans-serif}
.lw{background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px 18px;box-shadow:0 10px 30px rgba(15,44,54,.06)}
.lw h4{margin:0 0 12px;font-size:14px;color:var(--teal-900)}
.lw-g{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
.lt{position:relative;height:74px;border:1px solid var(--line);border-radius:12px;display:grid;place-items:center;padding:10px 14px;background:#fff}
.lt img{max-width:100%;max-height:44px;object-fit:contain}
.lt b{font-size:13px;color:var(--teal-800);text-align:center;line-height:1.25}
.lt span{position:absolute;top:5px;right:7px;font-size:11px;font-weight:800;color:var(--teal-500)}</style></head><body><section class="mapsec"><div class="wrap">
<div class="mh"><div class="mk">${kicker}</div><h2>${title}</h2><p>${sub}</p></div>
<div class="mapwrap"><div class="mapbox"><svg viewBox="0 0 ${W} ${H}">${base}${svgInner}</svg><div class="lg">${legend}</div></div>${wall}<div class="side">${side}</div></div></div></section></body></html>`;}
const SITE=new URL('../../',import.meta.url).pathname;
function frag(id,title,kicker,sub,svgInner,side,legend,wall){return `<section class="block map-sec" id="${id}"><div class="wrap">
<div class="mh"><div class="mk">${kicker}</div><h2>${title}</h2><p>${sub}</p></div>
<div class="mapwrap"><div class="mapbox"><div class="map-scroll"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title} map">${base}${svgInner}</svg></div><div class="map-lg">${legend}</div></div>${wall}<div class="map-side">${side}</div></div></div></section>`;}
function inject(file,tag,html){const p=SITE+file;let t=fs.readFileSync(p,'utf8');const a=`<!--${tag}-->`,b=`<!--/${tag}-->`;
  t=t.replace(new RegExp(a+'[\\s\\S]*?'+b),a+'\n'+html.replace(/\$/g,'$$$$')+'\n'+b);fs.writeFileSync(p,t);}
const star=(x,y)=>{const p=[];for(let i=0;i<10;i++){const r=i%2?5:12,a=-Math.PI/2+i*Math.PI/5;p.push((x+r*Math.cos(a)).toFixed(1)+","+(y+r*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(" ")}" fill="#c62828" stroke="#fff" stroke-width="1.5"/>`;};
const label=(x,y,t,dx=10,dy=4,anchor="start")=>`<text x="${x+dx}" y="${y+dy}" font-size="12.5" font-weight="700" fill="#1d4b59" text-anchor="${anchor}" paint-order="stroke" stroke="#fff" stroke-width="3.5">${t}</text>`;

/* ---------- Collaborations ---------- */
const C=JSON.parse(fs.readFileSync(new URL('./geo.json',import.meta.url)));
C.epfl={name:'EPFL',cc:'CH',city:'Lausanne',country:'Switzerland',lat:46.519,lon:6.566,n:1,extra:true};
const drop=/State Key Laboratory|Laboratoire|Université de Toulouse|Hyundai Motor Group|Institut National Polytechnique|Centre National|CentraleSupélec|Xiamen City|Shanxi Normal/;
const regionCol={US:"#3d8fd1",CN:"#e0883b",FR:"#7b61c9",CH:"#7b61c9",DE:"#7b61c9",NO:"#7b61c9",GB:"#7b61c9",JP:"#26a69a",TH:"#26a69a",MY:"#26a69a",VN:"#26a69a",NG:"#8d6e63"};
const byCity={};const kr=[];
for(const v of Object.values(C)){if(drop.test(v.name))continue;if(v.cc==="KR"){kr.push(v);continue}
  const k=v.city+"|"+v.cc;(byCity[k]=byCity[k]||{city:v.city,cc:v.cc,lat:v.lat,lon:v.lon,n:0,names:[]});byCity[k].n+=v.n;byCity[k].names.push(v.name.replace(/ \(.*\)/,""));}
const nodes=Object.values(byCity).sort((a,b)=>a.n-b.n);
let g="";const sk=proj(SKKU);
for(const v of nodes){g+=`<path d="${arc(SKKU,[v.lon,v.lat])}" fill="none" stroke="${regionCol[v.cc]||'#888'}" stroke-opacity=".35" stroke-width="${Math.max(1,Math.sqrt(v.n)*.45).toFixed(1)}"/>`;}
for(const v of nodes){const [x,y]=proj([v.lon,v.lat]);const r=3.5+Math.sqrt(v.n)*1.6;g+=`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${regionCol[v.cc]||'#888'}" fill-opacity=".85" stroke="#fff" stroke-width="1.5"/>`;}
const lab={"Newark|US":["Univ. of Delaware",10,14],"Troy|US":["RPI",8,-8],"Reno|US":["UNR",-10,4,"end"],"Las Vegas|US":["UNLV",-9,12,"end"],"Houston|US":["Rice",8,10],"Evanston|US":["Northwestern",-8,-8,"end"],"Taiyuan|CN":["Shanxi Univ.",-10,-8,"end"],"Jinan|CN":["Shandong Univ.",-4,18,"end"],"Kongsberg|NO":["USN Norway",8,-6],"Chiang Mai|TH":["Chiang Mai Univ.",-10,4,"end"],"Kuala Lumpur|MY":["IIUM",-10,4,"end"],"Toulouse|FR":["Toulouse (CNRS)",8,14],"Lausanne|CH":["EPFL",-9,12,"end"],"Hanover|DE":["DIK",8,-4],"Matsumoto|JP":["Shinshu Univ.",8,10],"Ho Chi Minh City|VN":["VNU-HCM",-10,8,"end"],"Changsha|CN":["Central South Univ.",-10,8,"end"]};
for(const v of nodes){const k=v.city+"|"+v.cc;if(!lab[k])continue;const [x,y]=proj([v.lon,v.lat]);const [t,dx,dy,an]=lab[k];g+=label(x,y,t,dx,dy,an||"start");}
g+=star(sk[0],sk[1])+label(sk[0],sk[1],"SKKU · CMSL",12,-10);
const top=Object.values(byCity).sort((a,b)=>b.n-a.n).slice(0,6);
const cc={US:"USA",CN:"China",NO:"Norway",TH:"Thailand",MY:"Malaysia",VN:"Vietnam",JP:"Japan",FR:"France",CH:"Switzerland",DE:"Germany",NG:"Nigeria"};
const byCountry={};for(const v of Object.values(byCity))byCountry[v.cc]=(byCountry[v.cc]||0)+v.n;
const SH={"Korea Institute of Science and Technology":"KIST","Korea Institute of Industrial Technology":"KITECH","Korea Institute of Materials Science":"KIMS","Jeonbuk National University":"Jeonbuk Nat'l Univ.","Inha University":"Inha Univ.","Samsung Electronics Co., Ltd. (South Korea)":"Samsung Electronics","Hyundai Motor Company (South Korea)":"Hyundai Motor","LG Chem (South Korea)":"LG Chem"};const krTop=kr.sort((a,b)=>b.n-a.n).slice(0,8).map(v=>SH[v.name]||v.name.replace(/ \(South Korea\)/,""));
const side1=`<div><h4>Top international partners</h4><ul>${top.map(v=>`<li><span>${(v.cc==="VN"?"VNU-HCM · HCMUS":v.names[0]).replace("University","Univ.").replace("Rensselaer Polytechnic Institute","RPI")}</span><b>${v.n}</b></li>`).join("")}</ul></div>
<div><h4>By country (joint papers)</h4><ul>${Object.entries(byCountry).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([c,n])=>`<li><span>${cc[c]||c}</span><b>${n}</b></li>`).join("")}</ul></div>
<div><h4>Domestic partners</h4><p style="margin:0;color:var(--ink-2)">${krTop.join(" · ")} and ${kr.length-8} more</p></div>`;
const leg1=`<span><i style="background:#3d8fd1"></i>Americas</span><span><i style="background:#7b61c9"></i>Europe</span><span><i style="background:#e0883b"></i>China</span><span><i style="background:#26a69a"></i>Asia-Pacific</span><span>● size = joint papers</span>`;
const wall1=logoWall([["ud","Univ. of Delaware",42],["rpi","RPI",22],["shanxi","Shanxi Univ.",22],["unr","Univ. of Nevada, Reno",21],["unlv","UNLV",13],["usn","Univ. of South-Eastern Norway",13],["shandong","Shandong Univ.",12],["vnu","VNU-HCM",12],["cmu","Chiang Mai Univ.",11],["iium","IIUM",9],["rice","Rice Univ.",7],["epfl","EPFL"],["northwestern","Northwestern Univ.",7],["pennstate","Penn State",5],["xiamen","Xiamen Univ.",5],["arl","DEVCOM ARL",4],["upenn","Univ. of Pennsylvania",3],["kist","KIST"],["kitech","KITECH"],["hyundai","Hyundai Motor",12],["samsung","Samsung Electronics",7],["lg","LG Chem"]],"Partner institutions");
inject('network.html','MAP-COLLAB',frag('collaborations',"Global Research Collaborations","COLLABORATIONS",`${Object.keys(byCity).length} cities in ${Object.keys(byCountry).length} countries · ${Object.values(C).filter(v=>!drop.test(v.name)).length} partner institutions`,g,side1,leg1,wall1));

/* ---------- Alumni ---------- */
const A=[
 {p:"Seoul / Gyeonggi, Korea",lon:126.98,lat:37.45,n:36,sec:"mix",kr:true},
 {p:"Baotou, China",lon:109.84,lat:40.66,n:1,sec:"ind",who:"Inner Mongolia First Machinery Group"},
 {p:"Beijing, China",lon:116.40,lat:39.90,n:1,sec:"ind",who:"Chinalco Research Institute"},
 {p:"Qingdao, China",lon:120.38,lat:36.07,n:1,sec:"aca",who:"CAS Qingdao Institute (QIBEBT)"},
 {p:"Taiyuan, China",lon:112.55,lat:37.87,n:1,sec:"aca",who:"Shanxi University"},
 {p:"Changsha, China",lon:112.97,lat:28.20,n:1,sec:"aca",who:"Central South Univ."},
 {p:"Xiamen, China",lon:118.09,lat:24.48,n:1,sec:"aca",who:"Xiamen University"},
 {p:"Saarbrücken, Germany",lon:6.99,lat:49.24,n:1,sec:"aca",who:"Leibniz Institute for New Materials"},
 {p:"Tegucigalpa, Honduras",lon:-87.19,lat:14.07,n:1,sec:"aca",who:"UNAH"},
 {p:"Newark, DE, USA",lon:-75.75,lat:39.68,n:1,sec:"aca",who:"UD Center for Composite Materials"},
 {p:"Patuxent River, MD, USA",lon:-76.42,lat:38.27,n:1,sec:"gov",who:"NAVAIR"}];
const secCol={aca:"#26a69a",ind:"#e0883b",gov:"#3d8fd1",mix:"#1d4b59"};
let h="";
for(const v of A){if(v.kr)continue;h+=`<path d="${arc(SKKU,[v.lon,v.lat])}" fill="none" stroke="${secCol[v.sec]}" stroke-opacity=".4" stroke-width="1.4" stroke-dasharray="4 4"/>`;}
for(const v of A){const [x,y]=proj([v.lon,v.lat]);if(v.kr){h+=`<circle cx="${x}" cy="${y}" r="22" fill="#1d4b59" fill-opacity=".9" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${v.n}</text>`;continue}
  h+=`<circle cx="${x}" cy="${y}" r="7" fill="${secCol[v.sec]}" stroke="#fff" stroke-width="2"/>`;}
const al={"Baotou, China":["Baotou",-10,-4,"end"],"Beijing, China":["Beijing",6,-9],"Qingdao, China":["Qingdao",-4,18,"end"],"Changsha, China":["Changsha",-10,4,"end"],"Taiyuan, China":["Taiyuan",-10,10,"end"],"Saarbrücken, Germany":["Saarbrücken",10,4],"Tegucigalpa, Honduras":["Tegucigalpa",10,4],"Xiamen, China":["Xiamen",-10,8,"end"],"Newark, DE, USA":["Newark, DE",10,6],"Patuxent River, MD, USA":["NAVAIR",10,18]};
for(const v of A){if(!al[v.p])continue;const [x,y]=proj([v.lon,v.lat]);const [t,dx,dy,an]=al[v.p];h+=label(x,y,t,dx,dy,an||"start");}
const kk=proj([126.98,37.45]);h+=label(kk[0],kk[1],"Korea",26,-14);
const krList=[["Hyundai Motor Group","6"],["LG (LG Electronics · LG Energy Solution · LG Chem)","7"],["Samsung (Electronics · Electro-Mechanics)","3"],["SK (SK Chemicals · SK On)","3"],["Hanwha (Vision · Solutions · Corp.)","3"],["SKKU (postdoctoral researchers)","3"],["LIG D&A · ADD · ROK Army","3"],["KITECH · Nexen Tire · Kumho · DuPont Korea · Seoyon E-Hwa · Hyundai EP · Jeonbuk Nat'l Univ.","8"]];
const side2=`<div><h4>Korea (${krList.reduce((s,x)=>s+ +x[1],0)})</h4><ul>${krList.map(([a,b])=>`<li><span>${a}</span><b>${b}</b></li>`).join("")}</ul></div>
<div style="grid-column:span 2"><h4>Abroad (${A.filter(v=>!v.kr).length})</h4><ul>${A.filter(v=>!v.kr).map(v=>`<li><span>${v.who}</span><b style="font-weight:600;color:var(--muted);font-size:12px;white-space:nowrap">${v.p.split(",").slice(-1)[0].trim()}</b></li>`).join("")}</ul></div>`;
const leg2=`<span><i style="background:#26a69a"></i>Academia</span><span><i style="background:#e0883b"></i>Industry</span><span><i style="background:#3d8fd1"></i>Government · Defense</span>`;
const wall2=logoWall([["hyundai","Hyundai Motor Group",6],["lg","LG",7],["samsung","Samsung",3],["sk","SK",3],["hanwha","Hanwha",3],["skku","Sungkyunkwan Univ.",3],["lig","LIG D&A",1],["add","Agency for Defense Development",1],["dupont","DuPont",1],["kumho","Kumho",2],["csu","Central South Univ.",1],["shanxi","Shanxi Univ.",1],["cas","Chinese Academy of Sciences",1],["inm","Leibniz INM",1],["unah","UNAH",1],["kitech","KITECH",1],["xiamen","Xiamen Univ.",1],["ud","Univ. of Delaware",1],["navair","NAVAIR",1],["chinalco","Chinalco",1]],"Where they work");
inject('network.html','MAP-ALUMNI',frag('alumni-map',"Where Our Alumni Work","ALUMNI NETWORK","CMSL graduates and researchers in academia, industry and government around the world",h,side2,leg2,wall2).replace('class="block map-sec"','class="block alt map-sec"'));
console.log("ok",nodes.length);

const strip=(svg,names)=>svg.replace(/<text[^>]*>([^<]*)<\/text>/g,(m,t)=>names.includes(t)?"":m);
/* ---------- Maps with institution cards around them (PC) / above-below (phones) ---------- */
{
const SHORT={"Shanxi University":["shanxi"],"Shandong University":["shandong"],"Chinese Academy of Sciences":["cas"],"Donghua University":[0,"Donghua Univ."],"Xiamen University":["xiamen"],"Central South University":["csu"],"Harbin Institute of Technology":["hit","Harbin Inst. of","Technology"],"Qingdao Institute of Bioenergy and Bioprocess Technology":[0,"QIBEBT","(CAS Qingdao)"],"Shanghai Jiao Tong University":[0,"Shanghai Jiao","Tong Univ."],"Southeast University":[0,"Southeast Univ."],"Beihang University":[0,"Beihang Univ."],"Nanjing Tech University":[0,"Nanjing Tech","Univ."],"Suzhou Institute of Nano-tech and Nano-bionics":[0,"SINANO","(CAS Suzhou)"],"Aluminum Corporation of China (China)":["chinalco"],
"German Institute of Rubber Technology":["dik","DIK","(Rubber Tech.)"],"Université Toulouse III - Paul Sabatier":[0,"Univ. Toulouse III"],"Université Paris-Saclay":[0,"Univ. Paris-Saclay"],"Université de Lorraine":[0,"Univ. de Lorraine"],"Shinshu University":[0,"Shinshu Univ."],
"Korea Institute of Science and Technology":["kist"],"Korea Institute of Industrial Technology":["kitech"],"Korea Institute of Materials Science":[0,"KIMS"],"Jeonbuk National University":[0,"Jeonbuk Nat'l","Univ."],"Inha University":[0,"Inha Univ."],"Samsung Electronics Co., Ltd. (South Korea)":["samsung"],"Hyundai Motor Company (South Korea)":["hyundai"],"LG Chem (South Korea)":["lg"],"Korea Automotive Technology Institute":[0,"KATECH"],"Korea Advanced Institute of Science and Technology":["kaist","KAIST"],"Kyungpook National University":[0,"Kyungpook Nat'l","Univ."],"Gachon University":[0,"Gachon Univ."],"Gwangju Institute of Science and Technology":["gist","GIST"],"Institute for Basic Science":[0,"IBS"],"Induk University":[0,"Induk Univ."],"KIST Jeonbuk Institute of Advanced Composite Materials":[0,"KIST Jeonbuk"],
"International Islamic University Malaysia":["iium"],"Malaysian Agricultural Research and Development Institute":[0,"MARDI"],"Tai Solarin University of Education":[0,"Tai Solarin","Univ. of Educ."],"University of South-Eastern Norway":["usn"],"Chiang Mai University":["cmu"],"Rangsit University":[0,"Rangsit Univ."],
"University of Delaware":["ud"],"Rensselaer Polytechnic Institute":["rpi"],"University of Nevada, Reno":["unr"],"University of Nevada, Las Vegas":["unlv"],"Northwestern University":["northwestern"],"Rice University":["rice"],"Pennsylvania State University":["pennstate"],"DEVCOM Army Research Laboratory":["arl"],"University of Pennsylvania":["upenn"],"Lawrence Livermore National Laboratory":["llnl","Lawrence Livermore","Nat'l Lab"],
"Vietnam National University Ho Chi Minh City":["vnu"],"Ho Chi Minh City University of Science":[0,"HCMC Univ.","of Science"],"Vietnam Academy of Science and Technology":[0,"VAST"],"EPFL":["epfl"]};
const BW=100,BH=46,GP=8;
const P=v=>proj([v.lon,v.lat]);
const esc2=t=>t.replace(/&/g,"&amp;");
const card=(it,bx,by,w,h,fs)=>{let o=`<rect x="${bx}" y="${by}" width="${w}" height="${h}" rx="${h/5}" fill="#fff" stroke="${it.col}" stroke-opacity=".6" stroke-width="${fs>12?1.5:1}"/>`;
  if(it.key) o+=`<image href="assets/img/logos/${it.key}.png" x="${bx+w*.07}" y="${by+h*.13}" width="${w*.86}" height="${h*.74}" preserveAspectRatio="xMidYMid meet"/>`;
  else o+=it.text.map((ln,q)=>`<text x="${bx+w/2}" y="${by+h/2+fs*.35+(q-(it.text.length-1)/2)*fs*1.18}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="#1d4b59">${esc2(ln)}</text>`).join("");
  return o;};
function pcSvg(items,inner,label){
  /* cards sit inside the map frame: Europe left, Americas right, China top, Korea/Southeast Asia bottom */
  const CW=104,CH=42,CG=6;
  const S={L:[],R:[],T:[],B:[]};items.forEach(it=>S[it.side].push(it));
  const rowsOf=(a,per)=>{const r=[];a.forEach((v,i)=>{(r[Math.floor(i/per)]=r[Math.floor(i/per)]||[]).push(v)});return r;};
  const slots=[];
  const col=(a,x)=>{a.sort((p,q)=>P(p)[1]-P(q)[1]);const h=a.length*(CH+CG)-CG;a.forEach((v,i)=>slots.push([v,x,Math.max(10,260-h/2)+i*(CH+CG)]));};
  col(S.L,14);col(S.R,1200-14-CW);
  S.T.sort((p,q)=>P(p)[0]-P(q)[0]);S.B.sort((p,q)=>P(p)[0]-P(q)[0]);
  const rt=rowsOf(S.T,7),rb=rowsOf(S.B,8);
  rt.forEach((r,ri)=>{const w=r.length*(CW+CG)-CG;r.forEach((v,k)=>slots.push([v,520-w/2+k*(CW+CG),12+ri*(CH+CG)]))});
  rb.forEach((r,ri)=>{const w=r.length*(CW+CG)-CG;r.forEach((v,k)=>slots.push([v,600-w/2+k*(CW+CG),H-12-(rb.length-ri)*(CH+CG)+CG]))});
  let L="",B="";
  for(const [it,bx,by] of slots){const [x,y]=P(it);const cx=Math.min(Math.max(x,bx),bx+CW),cy=Math.min(Math.max(y,by),by+CH);
    L+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${cx.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${it.col}" stroke-width="1.1" stroke-opacity=".5"/>`;
    B+=`<g filter="url(#bs2)">${card(it,bx,by,CW,CH,11)}</g>`;}
  return `<svg class="map-full" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"><defs><filter id="bs2" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0f2c36" flood-opacity=".14"/></filter></defs>${base}${L}${inner}${B}</svg>`;}
function mobSvg(items,inner,label){
  const MW=720,PER=4,MBW=168,MBH=66,MG=8,MS=MW/1140,MX=60,MY=30;
  const byX=a=>a.sort((p,q)=>P(p)[0]-P(q)[0]);
  const top=byX(items.filter(i=>i.side==="L"||i.side==="R")),bot=[...byX(items.filter(i=>i.side==="T")),...byX(items.filter(i=>i.side==="B"))];
  const rowsN=a=>Math.ceil(a.length/PER);
  const topH=rowsN(top)*(MBH+MG)+(top.length?18:0)+10,mapH=400*MS,botY=topH+mapH+18;
  let L="",B="";
  const place=(arr,y0,above)=>arr.forEach((it,i)=>{const r=Math.floor(i/PER),k=i%PER,n=Math.min(PER,arr.length-r*PER);
    const bx=(MW-(n*MBW+(n-1)*MG))/2+k*(MBW+MG),by=y0+10*(above?1:0)+r*(MBH+MG);const [x0,y0b]=P(it);const x=(x0-MX)*MS,y=(y0b-MY)*MS+topH;
    L+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(bx+MBW/2).toFixed(1)}" y2="${above?by+MBH:by}" stroke="${it.col}" stroke-width="1.2" stroke-opacity=".4"/>`;
    B+=card(it,bx,by,MBW,MBH,17);});
  place(top,0,true);place(bot,botY,false);
  const H=botY+rowsN(bot)*(MBH+MG)+4;
  return `<svg viewBox="0 0 ${MW} ${H}" role="img" aria-label="${label}"><rect width="${MW}" height="${H}" rx="14" fill="#f4f8f9"/><svg x="0" y="${topH}" width="${MW}" height="${mapH}" viewBox="${MX} ${MY} 1140 400">${base}${inner}</svg>${L}${B}</svg>`;}
function build(id,title,kicker,sub,items,inner,legend,side){
  const html=frag(id,title,kicker,sub,"",side,legend,"");
  return html.replace(/<div class="map-scroll"><svg viewBox="0 0 \d+ \d+"[^>]*>[\s\S]*?<\/svg><\/div><div class="map-lg">[\s\S]*?<\/div>/,
    `<div class="map-scroll map-desk">${pcSvg(items,inner,title+" map")}</div><div class="map-lg map-desk">${legend}</div><div class="map-mobile">${mobSvg(items,inner,title+" map")}<div class="map-lg">${legend}</div></div>`);}

/* collaborations: overseas partners + Korean conglomerates and major universities; China: major universities only */
const KEEP_KR=["Samsung Electronics Co., Ltd. (South Korea)","Hyundai Motor Company (South Korea)","LG Chem (South Korea)","Korea Advanced Institute of Science and Technology","Gwangju Institute of Science and Technology"];
const KEEP_CN=["Shanxi University","Shandong University","Xiamen University","Central South University","Harbin Institute of Technology"];
const KEEP_AS=["Chiang Mai University","International Islamic University Malaysia","Vietnam National University Ho Chi Minh City"];
/* universities without a logo file are left out */
const NO_LOGO_UNIV=["Université Toulouse III - Paul Sabatier","Université Paris-Saclay","Université de Lorraine","Tai Solarin University of Education","Shinshu University"];
const rcc={US:"#3d8fd1",FR:"#7b61c9",DE:"#7b61c9",NO:"#7b61c9",CH:"#7b61c9",NG:"#8d6e63",CN:"#e0883b",JP:"#26a69a",KR:"#1d4b59",TH:"#26a69a",MY:"#26a69a",VN:"#26a69a"};
const items1=Object.values(C).filter(v=>!drop.test(v.name)&&(v.cc!=="KR"||KEEP_KR.includes(v.name))&&(v.cc!=="CN"||KEEP_CN.includes(v.name))&&(!["TH","MY","VN"].includes(v.cc)||KEEP_AS.includes(v.name))&&!NO_LOGO_UNIV.includes(v.name)).map(v=>{const t=SHORT[v.name]||[0,v.name];
  return {...v,key:t[0]&&fs.existsSync(LOGO_DIR+t[0]+".png")?t[0]:null,text:t.slice(1),col:rcc[v.cc]||"#888",side:v.cc==="US"?"R":["FR","DE","NO","CH","NG"].includes(v.cc)?"L":(v.cc==="CN"||v.cc==="JP")?"T":"B"};});
const nC=new Set(items1.map(v=>v.cc)).size;
const krDots=items1.filter(v=>v.cc==="KR").map(v=>{const [x,y]=P(v);return `<circle cx="${x}" cy="${y}" r="2.5" fill="#1d4b59"/>`}).join("");
const inner1=strip(g,Object.values(lab).map(a=>a[0]).concat(["EPFL"]))+krDots;
const leg1k=leg1+`<span><i style="background:#1d4b59"></i>Korea</span>`;
inject('network.html','MAP-COLLAB',build('collaborations',"Global Research Collaborations","COLLABORATIONS",`${items1.length} key partner institutions across ${nC} countries`,items1,inner1,leg1k,side1));

/* alumni: where they work */
const KR=[126.98,37.45],AC="#26a69a",IN="#e0883b",GV="#3d8fd1";
const al2=[
 ["inm",0,6.99,49.24,AC,"L"],
 ["unah",0,-87.19,14.07,AC,"R"],["ud",0,-75.75,39.68,AC,"R"],["navair",0,-76.42,38.27,GV,"R"],
 [0,["Inner Mongolia","First Machinery"],109.84,40.66,IN,"T"],["chinalco",0,116.40,39.90,IN,"T"],["shanxi",0,112.55,37.87,AC,"T"],["cas",0,120.38,36.07,AC,"T"],["csu",0,112.97,28.20,AC,"T"],["xiamen",0,118.09,24.48,AC,"T"],
 ["hyundai",0,...KR,IN,"B"],["lg",0,...KR,IN,"B"],["samsung",0,...KR,IN,"B"],["sk",0,...KR,IN,"B"],["hanwha",0,...KR,IN,"B"],["lig",0,...KR,IN,"B"],["kumho",0,...KR,IN,"B"],[0,["Nexen Tire"],...KR,IN,"B"],["dupont",0,...KR,IN,"B"],["skku",0,...KR,AC,"B"],["kitech",0,...KR,AC,"B"],["add",0,...KR,GV,"B"]
].map(([key,text,lon,lat,col,side],i)=>({key:key||null,text:text||[],lon,lat:lat+(side==="B"?0:0),col,side,n:1,_i:i}));
/* spread the Korea cards' anchor points a little so lines fan out from the Korea marker */
al2.filter(v=>v.side==="B").forEach((v,i,a)=>{v.lon=KR[0]+(i-(a.length-1)/2)*0.25;});
const inner2=strip(h,["Saarbrücken","Tegucigalpa","Newark, DE","NAVAIR","Baotou","Beijing","Qingdao","Changsha","Taiyuan","Xiamen"]);
inject('network.html','MAP-ALUMNI',build('alumni-map',"Where Our Alumni Work","ALUMNI NETWORK","CMSL graduates and researchers in academia, industry and government around the world",al2,inner2,leg2,side2).replace('class="block map-sec"','class="block alt map-sec"'));
console.log("maps ok",items1.length,al2.length);
}

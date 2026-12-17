// pagina.ts — trilingual showcase page (EN default, PT, ES).
export const DICIONARIOS = {
  "en": {
    "local": "local · private",
    "title": "Popular Festivals Curator",
    "subtitle": "A fuchsia bunting showcase: banners, masks and drums scored, selected with diversity and flagged for conservation — private and offline.",
    "showcase": "Festival showcase",
    "summary": "Collection summary",
    "urgent": "Urgent conservation",
    "tryit": "Curate your collection",
    "tryhint": "Paste JSON like the example ({\"capacity\":5,\"items\":[...]}) with significance, rarity and condition from 0 to 10.",
    "run": "Curate",
    "selected": "selected",
    "score": "score",
    "years": "years old",
    "stat_items": "Items",
    "stat_selected": "Selected",
    "stat_mean": "Mean score",
    "by_festival": "By festival",
    "by_region": "By region",
    "by_type": "By type",
    "essential": "essential",
    "strong": "strong",
    "supporting": "supporting",
    "ok": "Showcase updated.",
    "err": "Invalid JSON, empty items or scores outside 0–10.",
    "limits": "Honest limits: scores come from your numbers; this does not appraise value or authenticity. Exhibition and conservation decisions belong to the community and qualified professionals."
  },
  "pt": {
    "local": "local · privado",
    "title": "Curador de Festas Populares",
    "subtitle": "Uma vitrine de bandeirinhas fúcsia: estandartes, máscaras e tambores pontuados, selecionados com diversidade e sinalizados para conservação — privado e offline.",
    "showcase": "Vitrine da festa",
    "summary": "Resumo do acervo",
    "urgent": "Conservação urgente",
    "tryit": "Faça a curadoria do seu acervo",
    "tryhint": "Cole JSON como o exemplo ({\"capacity\":5,\"items\":[...]}) com significance, rarity e condition de 0 a 10.",
    "run": "Curar",
    "selected": "selecionada",
    "score": "nota",
    "years": "anos",
    "stat_items": "Itens",
    "stat_selected": "Selecionadas",
    "stat_mean": "Nota média",
    "by_festival": "Por festa",
    "by_region": "Por região",
    "by_type": "Por tipo",
    "essential": "essencial",
    "strong": "forte",
    "supporting": "de apoio",
    "ok": "Vitrine atualizada.",
    "err": "JSON inválido, itens vazios ou notas fora de 0–10.",
    "limits": "Limites honestos: as notas vêm dos seus números; isto não avalia valor nem autenticidade. Decisões de exposição e conservação são da comunidade e de profissionais qualificados."
  },
  "es": {
    "local": "local · privado",
    "title": "Curador de Fiestas Populares",
    "subtitle": "Una vitrina de banderines fucsia: estandartes, máscaras y tambores puntuados, seleccionados con diversidad y señalados para conservación — privado y sin conexión.",
    "showcase": "Vitrina de la fiesta",
    "summary": "Resumen del acervo",
    "urgent": "Conservación urgente",
    "tryit": "Cura tu acervo",
    "tryhint": "Pega JSON como el ejemplo ({\"capacity\":5,\"items\":[...]}) con significance, rarity y condition de 0 a 10.",
    "run": "Curar",
    "selected": "seleccionada",
    "score": "nota",
    "years": "años",
    "stat_items": "Piezas",
    "stat_selected": "Seleccionadas",
    "stat_mean": "Nota media",
    "by_festival": "Por fiesta",
    "by_region": "Por región",
    "by_type": "Por tipo",
    "essential": "esencial",
    "strong": "fuerte",
    "supporting": "de apoyo",
    "ok": "Vitrina actualizada.",
    "err": "JSON no válido, piezas vacías o notas fuera de 0–10.",
    "limits": "Límites honestos: las notas vienen de tus números; esto no valora precio ni autenticidad. Las decisiones de exposición y conservación son de la comunidad y de profesionales cualificados."
  }
};

export function paginaHtml(): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1365 — Popular Festivals Curator</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:radial-gradient(900px 520px at 10% -10%,#4a0e42,transparent),radial-gradient(820px 520px at 112% 112%,#2a0a4a,transparent),#150716;color:#fdf2fb}
.wrap{max-width:1180px;margin:auto;padding:22px 18px 40px}header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#fdf2fb;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#e93fd8,#8b5cf6);color:#160f02}
h1{font-size:clamp(30px,5vw,54px);margin:20px 0 4px;line-height:1.05}.sub{color:#efc3ea;max-width:760px;line-height:1.55}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);margin-top:18px;box-shadow:0 18px 44px rgba(0,0,0,.35)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-top:18px}
.stat{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:22px;padding:16px;backdrop-filter:blur(12px);min-width:0}
.stat small{display:block;color:#e93fd8;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:12px}
.stat b{font-size:clamp(26px,4vw,40px);display:block;margin-top:6px;overflow-wrap:anywhere}
textarea,input,select{width:100%;border-radius:16px;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.35);color:#fdf2fb;padding:13px;font:inherit}
textarea{min-height:128px;font-family:ui-monospace,monospace;font-size:14px}
label{display:block;font-weight:700;margin:12px 0 6px;color:#efc3ea}
.btn{border:0;border-radius:999px;padding:13px 26px;font-weight:800;background:linear-gradient(90deg,#e93fd8,#8b5cf6);color:#160f02;cursor:pointer;margin-top:14px}
.note{color:#efc3ea;font-size:14px;line-height:1.55;margin-top:16px}
.bar{height:12px;border-radius:99px;background:rgba(255,255,255,.15);overflow:hidden;margin-top:8px}
.bar i{display:block;height:100%;background:linear-gradient(90deg,#e93fd8,#8b5cf6)}
.chip{display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid #e93fd866;margin:3px 4px 3px 0;font-size:13px;font-weight:650}
.row{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px}
a{color:#e93fd8}
@media(max-width:640px){.card{padding:16px}h1{font-size:32px}}

.bunting{height:44px;margin-top:14px;background:conic-gradient(from 135deg at 50% 0,#e93fd8 0 90deg,transparent 90deg) 0 0/56px 44px repeat-x,conic-gradient(from 135deg at 50% 0,#f0b429 0 90deg,transparent 90deg) 28px 0/56px 44px repeat-x;opacity:.9;border-radius:8px}
.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.piece{background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.14);border-radius:20px;padding:18px;position:relative}
.piece.sel{border-color:#e93fd8;box-shadow:0 0 24px #e93fd855}
.piece b.big{font-size:38px;color:#ff7ae9;display:block}
.badge{position:absolute;top:14px;right:14px;background:linear-gradient(90deg,#e93fd8,#8b5cf6);color:#fff;font-weight:800;font-size:12px;padding:5px 11px;border-radius:999px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}

</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1365</strong><span style="padding:8px 4px" data-i18n="local"></span></div>
<nav class="pill" aria-label="language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>

<div class="bunting" aria-hidden="true"></div>
<div class="stats" id="stats"></div>
<section class="card"><h2 data-i18n="showcase"></h2><div class="gallery" id="gallery"></div></section>
<section class="card"><h2 data-i18n="summary"></h2><div class="cols" id="summary"></div>
<h3 data-i18n="urgent"></h3><div id="urgent"></div></section>
<section class="card"><h2 data-i18n="tryit"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="run"></button><p id="msg" class="note"></p></section>

<p class="note" data-i18n="limits"></p></div>
<script id="i18n-data" type="application/json">{"en":{"local":"local · private","title":"Popular Festivals Curator","subtitle":"A fuchsia bunting showcase: banners, masks and drums scored, selected with diversity and flagged for conservation — private and offline.","showcase":"Festival showcase","summary":"Collection summary","urgent":"Urgent conservation","tryit":"Curate your collection","tryhint":"Paste JSON like the example ({\\"capacity\\":5,\\"items\\":[...]}) with significance, rarity and condition from 0 to 10.","run":"Curate","selected":"selected","score":"score","years":"years old","stat_items":"Items","stat_selected":"Selected","stat_mean":"Mean score","by_festival":"By festival","by_region":"By region","by_type":"By type","essential":"essential","strong":"strong","supporting":"supporting","ok":"Showcase updated.","err":"Invalid JSON, empty items or scores outside 0–10.","limits":"Honest limits: scores come from your numbers; this does not appraise value or authenticity. Exhibition and conservation decisions belong to the community and qualified professionals."},"pt":{"local":"local · privado","title":"Curador de Festas Populares","subtitle":"Uma vitrine de bandeirinhas fúcsia: estandartes, máscaras e tambores pontuados, selecionados com diversidade e sinalizados para conservação — privado e offline.","showcase":"Vitrine da festa","summary":"Resumo do acervo","urgent":"Conservação urgente","tryit":"Faça a curadoria do seu acervo","tryhint":"Cole JSON como o exemplo ({\\"capacity\\":5,\\"items\\":[...]}) com significance, rarity e condition de 0 a 10.","run":"Curar","selected":"selecionada","score":"nota","years":"anos","stat_items":"Itens","stat_selected":"Selecionadas","stat_mean":"Nota média","by_festival":"Por festa","by_region":"Por região","by_type":"Por tipo","essential":"essencial","strong":"forte","supporting":"de apoio","ok":"Vitrine atualizada.","err":"JSON inválido, itens vazios ou notas fora de 0–10.","limits":"Limites honestos: as notas vêm dos seus números; isto não avalia valor nem autenticidade. Decisões de exposição e conservação são da comunidade e de profissionais qualificados."},"es":{"local":"local · privado","title":"Curador de Fiestas Populares","subtitle":"Una vitrina de banderines fucsia: estandartes, máscaras y tambores puntuados, seleccionados con diversidad y señalados para conservación — privado y sin conexión.","showcase":"Vitrina de la fiesta","summary":"Resumen del acervo","urgent":"Conservación urgente","tryit":"Cura tu acervo","tryhint":"Pega JSON como el ejemplo ({\\"capacity\\":5,\\"items\\":[...]}) con significance, rarity y condition de 0 a 10.","run":"Curar","selected":"seleccionada","score":"nota","years":"años","stat_items":"Piezas","stat_selected":"Seleccionadas","stat_mean":"Nota media","by_festival":"Por fiesta","by_region":"Por región","by_type":"Por tipo","essential":"esencial","strong":"fuerte","supporting":"de apoyo","ok":"Vitrina actualizada.","err":"JSON no válido, piezas vacías o notas fuera de 0–10.","limits":"Límites honestos: las notas vienen de tus números; esto no valora precio ni autenticidad. Las decisiones de exposición y conservación son de la comunidad y de profesionales cualificados."}}</script>
<script>
const I18N=JSON.parse(document.getElementById("i18n-data").textContent);
let lang=localStorage.getItem("ara1365-lang") || "en"; if(!I18N[lang])lang="en";
let data=null;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

function group(title,obj){return '<div><h3>'+title+'</h3>'+Object.entries(obj).map(([k,v])=>'<div class="row"><span>'+esc(k)+'</span><strong>'+v+'</strong></div>').join("")+'</div>';}
function render(d,t){
 document.getElementById("stats").innerHTML=
  '<div class="stat"><small>'+t.stat_items+'</small><b>'+d.count+'</b></div>'+
  '<div class="stat"><small>'+t.stat_selected+'</small><b>'+d.selected.length+' / '+d.capacity+'</b></div>'+
  '<div class="stat"><small>'+t.stat_mean+'</small><b>'+d.mean_score.toFixed(1)+'</b></div>';
 document.getElementById("gallery").innerHTML=d.items.map(x=>
  '<article class="piece'+(x.selected?" sel":"")+'">'+(x.selected?'<span class="badge">'+t.selected+'</span>':"")+
  '<h3>'+esc(x.name)+'</h3><b class="big">'+x.score.toFixed(0)+'</b>'+
  '<span>'+esc(x.festival)+' · '+esc(x.region)+' · '+x.year+' ('+x.age+' '+t.years+')</span>'+
  '<div><span class="chip">'+esc(x.type)+'</span><span class="chip">'+esc(t[x.priority])+'</span></div>'+
  '<div class="bar"><i style="width:'+x.score+'%"></i></div></article>').join("");
 document.getElementById("summary").innerHTML=
  group(t.by_festival,d.by_festival)+group(t.by_region,d.by_region)+group(t.by_type,d.by_type);
 document.getElementById("urgent").innerHTML=d.urgent.length?d.urgent.map(n=>'<span class="chip">'+esc(n)+'</span>').join(""):'<span class="chip">—</span>';
}

function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]||e.dataset.i18n);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render(data,I18N[lang]);}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1365-lang",lang);apply();});

document.getElementById("input").value=JSON.stringify({"capacity": 5, "items": [{"name": "Estandarte de São João", "festival": "Festa Junina", "region": "Nordeste", "year": 1978, "type": "banner", "condition": 6, "significance": 9, "rarity": 8}, {"name": "Máscara do Boi", "festival": "Bumba Meu Boi", "region": "Maranhão", "year": 1985, "type": "mask", "condition": 5, "significance": 10, "rarity": 9}, {"name": "Fantasia de porta-bandeira", "festival": "Carnaval", "region": "Rio de Janeiro", "year": 1999, "type": "costume", "condition": 7, "significance": 8, "rarity": 7}]},null,2);
function payload(){return JSON.parse(document.getElementById("input").value);}

document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/curate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())});
 if(!r.ok)throw 0; data=await r.json(); render(data,I18N[lang]); document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
apply();
</script></body></html>
`;
}

// Desenho vetorial da fábrica. As coordenadas usam uma área de 760 por 416.
// A esteira deixa sempre uma caixa sob a garra e uma de cada lado.
const repetir = (n, desenho) => Array.from({length:n}, (_,i)=>desenho(i)).join('');
document.querySelector('#arte').innerHTML = `
<svg viewBox="0 0 760 416" role="img" aria-label="Braço robótico amarelo sobre uma esteira com caixas. Um painel mostra o estado do CLP." xmlns="http://www.w3.org/2000/svg">
<defs>
  <linearGradient id="ceu" x2="0" y2="1"><stop stop-color="#9edaFF"/><stop offset="1" stop-color="#f1fbff"/></linearGradient>
  <linearGradient id="parede" x2="0" y2="1"><stop stop-color="#bed6ee"/><stop offset="1" stop-color="#ebf4fd"/></linearGradient>
  <linearGradient id="ouro" x2="0" y2="1"><stop stop-color="#ffe991"/><stop offset=".16" stop-color="#ffda4a"/><stop offset=".76" stop-color="#ffba0e"/><stop offset="1" stop-color="#f39800"/></linearGradient>
  <linearGradient id="aco"><stop stop-color="#697da3"/><stop offset=".28" stop-color="#f8fdff"/><stop offset=".65" stop-color="#bbcde0"/><stop offset="1" stop-color="#7184a1"/></linearGradient>
  <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#f7fcff"/><stop offset=".18" stop-color="#d2e2f6"/><stop offset="1" stop-color="#869cbb"/></linearGradient>
  <pattern id="risco" width="25" height="14" patternUnits="userSpaceOnUse" patternTransform="skewX(-32)"><rect width="25" height="14" fill="#ffca25"/><rect width="12" height="14" fill="#223455"/></pattern>
  <pattern id="correia" width="55" height="40" patternUnits="userSpaceOnUse" patternTransform="skewX(-26)"><rect width="55" height="40" fill="#526581"/><rect width="4" height="40" fill="#253650"/><rect x="4" width="2" height="40" fill="#869ab5"/></pattern>
  <g id="eixo" stroke="#162848" stroke-width="3">
    <circle r="42" fill="#ee9309"/><circle cy="-4" r="40" fill="url(#ouro)"/><circle cy="-4" r="27" fill="#304668"/><circle cy="-4" r="19" fill="url(#metal)"/><circle cy="-4" r="8" fill="#627897"/>
    ${repetir(6,i=>`<circle transform="translate(0 -4) rotate(${i*60})" cy="-33" r="2" stroke="none" fill="#935b17"/>`)}
  </g>
  <g id="rolo"><circle r="16" fill="#1e2e4c"/><circle r="12" fill="url(#metal)" stroke="#172745" stroke-width="2"/><path d="M-7 4Q-10 -4 -3 -7" fill="none" stroke="white" stroke-width="2"/><circle r="5" fill="#526888" stroke="#1b2c49" stroke-width="2"/></g>
  <g id="pilar"><rect width="26" height="320" fill="#91abc8"/><rect width="6" height="320" fill="#d6e9fa"/><rect x="20" width="6" height="320" fill="#7d9ab9"/>
  ${repetir(4,i=>`<circle cx="13" cy="${20+i*74}" r="2.6" fill="#6885a4"/>`)}</g>
</defs>
<!-- Galpão e janelas -->
<rect width="760" height="416" fill="url(#parede)"/>
<rect y="39" width="760" height="148" fill="url(#ceu)"/>
<path fill="#fff" opacity=".78" d="M0 91h89q-3-14-21-12Q52 50 24 76H0Zm377 26h162q-6-14-32-11-14-24-39-9-7-30-36-7-26-4-30 15-18-1-25 12M592 78h168V54q-26-16-42 3-14-6-22 11-20-10-26 10Z"/>
<path fill="#b1d4ed" d="M0 132h40v-19h20v47l77-35v36h72v-37h27v41h60v-20h60v20l70-34v27l60-27v28h21v-58h17v57h8v-40h13v49h52v-34h65v19h62v-26h36v68H0Z"/>
<path fill="white" opacity=".34" d="M0 145 110 38h44L2 188H0Zm214 43L363 38h72L286 188Zm92 0L455 38h16L322 188Zm241 0L697 38h38L586 188Z"/>
${repetir(10,i=>`<rect x="${i*92-25}" y="36" width="7" height="155" fill="#91b4cf"/>`)}
<rect y="101" width="760" height="6" fill="#97b6d1"/><path stroke="#7c9cb9" stroke-width="9" d="M0 39H760M0 187H760"/><path stroke="#dbeefe" stroke-width="5" d="M0 46H760M0 193H760"/>
<path stroke="#9fbad5" stroke-width="4" d="M0 235H760M0 266H760"/>
<use href="#pilar" x="86"/><use href="#pilar" x="477"/><use href="#pilar" x="700"/>
<path d="M-6 2Q42 135 154 3M-6 2Q60 168 264 2M404 -10Q540 172 694 -12M429 2Q520 120 665 0" fill="none" stroke="#718dab" stroke-width="4"/>
<path d="M0 12H760" stroke="#89a8c8" stroke-width="18"/><path d="M0 9H760" stroke="#aec7df" stroke-width="7"/>
<g stroke="#6886a4" stroke-width="3" fill="none"><path d="M-5 206H50Q69 206 69 226V290M-4 221H40Q53 221 53 233V296M765 204H700Q684 204 684 222V300" stroke-width="12"/><path d="M-5 204H50Q69 204 69 226V290M-4 219H40Q53 219 53 233V296M765 202H700Q684 202 684 222V300" stroke="#c9e2f7" stroke-width="5"/></g>
<g fill="#7996b7"><path d="M291 238l13 12-13 12h11l13-12-13-12ZM316 238l13 12-13 12h11l13-12-13-12ZM441 238l13 12-13 12h11l13-12-13-12Z"/></g>
<!-- Quadro de controle -->
<g stroke="#273f62" stroke-width="3" stroke-linejoin="round">
  <path fill="#859bb8" d="M523 297V153l14-11h113l15 10v145Z"/>
  <rect x="523" y="152" width="129" height="150" rx="6" fill="url(#metal)"/>
  <rect x="534" y="164" width="107" height="124" rx="4" fill="#b8cce3" stroke-width="2"/>
  <rect x="545" y="174" width="85" height="53" rx="8" fill="#516986"/>
  <rect x="551" y="180" width="73" height="39" rx="5" fill="#142847"/>
  <g id="rosto" stroke="#67ffde" stroke-linecap="round" stroke-width="6"><path d="M569 193v8M606 193v8"/><path id="boca" stroke-width="3.5" d="M581 203q6 7 13 0" fill="none"/></g>
  <g fill="#304664" stroke="none">${repetir(5,i=>`<rect x="${548+i*8}" y="240" width="4" height="15" rx="2"/>`)}</g>
  <circle cx="614" cy="246" r="10" fill="#42e4a6"/><circle cx="611" cy="243" r="3" fill="white" stroke="none"/>
  <path d="M593 143V91" stroke-width="9"/><rect x="575" y="132" width="36" height="11" rx="3" fill="#556987"/>
  <rect x="579" y="72" width="28" height="57" rx="6" fill="#243c5c"/>
  <rect x="580" y="76" width="26" height="15" rx="3" fill="#ff786e"/><rect x="580" y="93" width="26" height="15" rx="3" fill="#ffcd39"/><rect id="led" x="580" y="110" width="26" height="15" rx="3" fill="#41e2ae"/>
  <path d="M586 81v4m0 14v4m0 13v4" stroke="white" stroke-linecap="round"/>
</g>
<!-- Braço, articulações e pistão -->
<g stroke="#172944" stroke-width="4" stroke-linejoin="round">
  <path d="M174 270 126 120Q119 89 163 83T205 108L260 257Z" fill="#e99004"/>
  <path d="M184 253 141 118 197 98 248 240Z" fill="url(#ouro)"/>
  <path d="M167 130 198 222" stroke="#ffef9b" stroke-width="6"/>
  <path d="M191 156 207 201" stroke-width="13" stroke="#b0710e"/><path d="M191 155 207 200" stroke-width="8" stroke="#534731"/>
  <path d="M148 109C76 133 111 199 157 248" fill="none" stroke-width="11"/><path d="M148 109C76 133 111 199 157 248" fill="none" stroke="#526783" stroke-width="4"/>
  <path d="M185 86Q213 2 291 39L371 83" fill="none" stroke-width="13"/><path d="M185 86Q213 2 291 39L371 83" fill="none" stroke="#526783" stroke-width="5"/>
  <path d="M156 88 217 60Q235 52 263 57L366 77Q391 80 393 111L368 132 217 136 156 128Z" fill="#ee8c00"/>
  <path d="M161 87 222 58Q243 50 268 56L374 76 377 119 223 123 167 115Z" fill="url(#ouro)"/>
  <path d="M200 78 233 65Q248 62 262 65L341 79" fill="none" stroke="#fff392" stroke-width="5"/>
  <path d="M236 86h64l-6 22h-65Z" fill="url(#risco)" stroke-width="2.5"/>
  <circle cx="318" cy="100" r="4" fill="#b27013" stroke="none"/>
  <use href="#eixo" x="163" y="109"/><use href="#eixo" x="215" y="251"/>
  <path d="M149 298v-25l16-12h101l17 12v25Z" fill="url(#ouro)"/><rect x="144" y="277" width="143" height="21" rx="4" fill="#3c5270"/>
  <rect x="364" y="105" width="32" height="78" fill="url(#aco)" id="pistao"/>
  <rect x="352" y="86" width="56" height="58" rx="9" fill="#445b7d"/>
  <use href="#eixo" transform="translate(380 99) scale(.83)"/>
</g>
<!-- Piso e esteira -->
<path d="M0 298H760V416H0Z" fill="#9bb4d1"/><path d="M0 386H760M90 356 21 416M252 356 215 416M380 356V416M504 356 550 416M670 356 744 416" stroke="#829cbb" stroke-width="3"/>
${repetir(3,i=>`<g transform="translate(${i*299+55} 352)" stroke="#213658" stroke-width="3"><rect x="-10" y="41" width="72" height="11" rx="4" fill="#526887"/><rect width="51" height="46" fill="#546b88"/><rect width="37" height="46" fill="#859cba"/><rect y="21" width="37" height="12" fill="url(#risco)"/></g>`)}
<path d="M0 279H760V326H0Z" fill="url(#correia)" stroke="#1d2e48" stroke-width="4"/>
<rect y="318" width="760" height="49" fill="#304460"/>
<path d="M0 322H760M0 364H760" stroke="#122540" stroke-width="12"/>
<path d="M0 322H760M0 364H760" stroke="#93aaca" stroke-width="5"/>
${repetir(17,i=>`<use href="#rolo" x="${i*48-4}" y="343"/>`)}
<g id="caixas"></g>
<g id="garra" stroke="#182b46" stroke-width="4" stroke-linejoin="round">
  <g id="esquerda"><path d="M-24 3 -72 23 -63 70 -49 70 -51 36 -10 21Z" fill="#47607f"/><path d="M-30 8 -64 25 -59 49" fill="none" stroke="#a4b9d5"/><rect x="-64" y="54" width="17" height="20" rx="3" fill="#1c3049"/></g>
  <g id="direita"></g>
  <rect x="-42" y="-3" width="84" height="32" rx="8" fill="url(#ouro)"/>
  <rect x="-21" y="6" width="42" height="12" rx="5" fill="#142943" stroke-width="2"/>
  <path d="M-13 12h26" stroke="#58ffda" stroke-linecap="round"/>
  <circle cx="-31" cy="12" r="3" stroke="none" fill="#643d18"/><circle cx="31" cy="12" r="3" stroke="none" fill="#643d18"/>
</g>
<g id="leitor" stroke="#172d50" stroke-width="3">
  <rect x="332" y="323" width="96" height="40" rx="8" fill="#f4f8ff"/>
  <rect x="340" y="331" width="80" height="23" rx="6" fill="#172d50"/>
  ${repetir(6,i=>`<rect x="${347+i*12}" y="336" width="6" height="13" rx="2" fill="#48efff" stroke="none"/>`)}
</g>
<path id="laser" d="M321 258H439" stroke="#52fff4" stroke-linecap="round" stroke-width="4" opacity="0"/>
</svg>`;
// A segunda pinça é a primeira espelhada.
const parte = id => document.getElementById(id);
parte('direita').innerHTML = parte('esquerda').innerHTML;

function desenharCaixa(item) {
  const [topo, frente, lado, fita] = item.azul
    ? ['#78bdff','#3476ff','#1644b5','#a4d9ff']
    : ['#ffdc9a','#f5a954','#bb6c32','#ffefbf'];
  return `<ellipse rx="64" ry="10" fill="#12213d" opacity=".37"/>
    <g stroke="#192c47" stroke-width="3.4" stroke-linejoin="round">
      <path fill="${lado}" d="M-48-68L-34-80H48V-12L34 0H-48Z"/>
      <path fill="${topo}" d="M-48-68L-34-80H48L34-68Z"/>
      <rect x="-48" y="-68" width="82" height="68" rx="2" fill="${frente}"/>
      <path d="M-17-66 -4-78H15L2-66V-45L-3-49 -8-45 -13-49 -17-45Z" fill="${fita}" stroke="none"/>
      <path d="M-43-60v54" stroke="white" opacity=".25"/>
      ${item.etiqueta ? '<rect x="-37" y="-36" width="30" height="22" rx="2" fill="white" stroke-width="1.5"/><path stroke-width="2" d="M-32-31v12m4-12v12m3-12v12m6-12v12m5-12v12"/>' : ''}
      ${item.pesada ? '<path d="M11-27a5 5 0 0 1 10 0" fill="none"/><path d="M6-25H26L30-8H2Z" fill="#192c47"/><text x="16" y="-12" text-anchor="middle" fill="white" font-size="12" stroke="none" font-family="Arial" font-weight="bold">kg</text>' : ''}
    </g>`;
}

function montarEsteira(lote, indice) {
  parte('caixas').innerHTML = [-2,-1,0,1].map(pos => {
    const item = lote[(indice-pos+lote.length)%lote.length];
    return `<g id="cx${pos}" transform="translate(${380+pos*245} 303)">${desenharCaixa(item)}</g>`;
  }).join('');
}

// Os movimentos partilham o mesmo relógio, para a caixa acompanhar a pinça.
function moverGarra(altura=0, aperto=0, subida=0) {
  parte('pistao').setAttribute('height', 62+altura);
  parte('garra').setAttribute('transform',`translate(380 ${160+altura})`);
  parte('esquerda').setAttribute('transform',`translate(${-12+aperto*12} 0)`);
  parte('direita').setAttribute('transform',`translate(${12-aperto*12} 0) scale(-1 1)`);
  parte('cx0').setAttribute('transform',`translate(380 ${303-subida})`);
}

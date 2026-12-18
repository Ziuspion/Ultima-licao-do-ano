"use strict";
// Pulso CLP — Orlando Júnior Brito da Silva
// 1. Cada missão tem um objetivo e uma função que informa a resposta esperada.
const fases = [
  {
    nome:'Triagem por cor', quantidade:1,
    objetivo:'Programe a garra para recolher apenas as caixas azuis.',
    dica:'O sensor de cor I0.0 vale 1 quando a caixa é azul. Selecione essa condição no campo SE.',
    resumo:'Uma entrada pode comandar uma saída diretamente. Aqui, quando I0.0 vale 1, Q0.0 também vale 1.',
    alvo:c => c.azul
  },
  {
    nome:'Etiqueta perdida', quantidade:1,
    objetivo:'Recolha apenas as caixas sem etiqueta, de qualquer cor ou peso.',
    dica:'I0.1 detecta a etiqueta. Para recolher quando ele vale 0, escolha a condição com NÃO.',
    resumo:'NÃO inverte um sinal. Quando o sensor de etiqueta lê 0, a condição se torna verdadeira.',
    alvo:c => !c.etiqueta
  },
  {
    nome:'Carga pesada', quantidade:2,
    objetivo:'Recolha somente as caixas que sejam azuis e pesadas ao mesmo tempo.',
    dica:'O símbolo kg indica uma caixa pesada. Use E para exigir que os dois sensores estejam ativos.',
    resumo:'Com E, basta uma das condições ser falsa para a garra ficar desligada.',
    alvo:c => c.azul && c.pesada
  },
  {
    nome:'Duas prioridades', quantidade:2,
    objetivo:'Recolha as caixas com etiqueta ou pesadas, inclusive as que têm as duas características.',
    dica:'Combine etiqueta e peso com OU. Basta um dos sinais estar em 1.',
    resumo:'O OU é inclusivo. Ele aceita uma condição verdadeira ou as duas juntas.',
    alvo:c => c.etiqueta || c.pesada
  },
  {
    nome:'Envio expresso', quantidade:2,
    objetivo:'Recolha somente caixas com etiqueta que não sejam pesadas.',
    dica:'Combine o sensor de etiqueta com a leitura invertida do peso. As duas condições são obrigatórias.',
    resumo:'É possível inverter apenas uma entrada. A etiqueta precisa estar presente e o peso alto precisa estar ausente.',
    alvo:c => c.etiqueta && !c.pesada
  },
  {
    nome:'Revisão do lote', quantidade:2,
    objetivo:'Recolha toda caixa azul e também qualquer caixa sem etiqueta.',
    dica:'São dois motivos independentes para recolher. Use OU entre a cor azul e a ausência de etiqueta.',
    resumo:'O OU permite que qualquer um dos critérios ative a saída. O NÃO vale só para a etiqueta.',
    alvo:c => c.azul || !c.etiqueta
  },
  {
    nome:'Filtro duplo', quantidade:3,
    objetivo:'Entre as caixas pesadas, recolha as azuis ou com etiqueta. Deixe passar todas as leves.',
    dica:'Junte azul OU etiqueta no grupo pontilhado. Depois exija também que a caixa seja pesada.',
    resumo:'O grupo funciona como parênteses. O resultado de azul OU etiqueta passa pelo filtro de peso.',
    alvo:c => (c.azul || c.etiqueta) && c.pesada
  },
  {
    nome:'Último turno', quantidade:3,
    objetivo:'Recolha as caixas azuis sem etiqueta e também todas as pesadas, de qualquer cor.',
    dica:'No grupo, combine azul E NÃO etiquetada. Fora dele, use OU para incluir todas as pesadas.',
    resumo:'O CLP calcula primeiro o grupo e depois combina esse resultado com o peso. Assim uma caixa pesada sempre é recolhida.',
    alvo:c => (c.azul && !c.etiqueta) || c.pesada
  }
];

// As 8 combinações de três sensores binários impedem que uma regra incompleta passe.
const lote = [
  [1,1,0], [0,0,1], [1,0,1], [0,1,1],
  [1,0,0], [0,0,0], [1,1,1], [0,1,0]
].map(([a,b,c])=>({azul:Boolean(a), etiqueta:Boolean(b), pesada:Boolean(c)}));

const sensores = [
  ['azul','Azul','I0.0','cor'], ['etiqueta','Etiqueta','I0.1','tag'],
  ['pesada','Pesada','I0.2','peso'], ['garra','Garra','Q0.0','garra']
];
const condicoes = {
  azul:'Caixa azul', etiqueta:'Com etiqueta', pesada:'Caixa pesada',
  '!azul':'NÃO azul', '!etiqueta':'NÃO tem etiqueta', '!pesada':'NÃO pesada'
};

// 2. O programa do jogador. Cada sensor retorna verdadeiro ou falso.
function lerCondicao(caixa, campo) {
  if (campo.startsWith('!')) return !caixa[campo.slice(1)];
  return caixa[campo];
}
function combinar(a, operador, b) {
  if (operador === 'E') return a && b;
  return a || b;
}
function executarCLP(caixa, regra) {
  let saida = lerCondicao(caixa, regra[0]);
  // A primeira dupla é calculada antes de combinar a terceira condição.
  for (let i=1; i<regra.length; i+=2) {
    const proxima = lerCondicao(caixa, regra[i+1]);
    saida = combinar(saida, regra[i], proxima);
  }
  return saida;
}

// 3. Ícones locais. Nenhuma biblioteca ou conexão é necessária.
const desenhos = {
  estrela:'<path fill="#ffcd37" stroke="#c88500" d="m12 2 3.2 6.5 7.1 1-5.1 5 1.2 7-6.4-3.3-6.4 3.3 1.2-7-5.1-5 7.1-1Z"/>',
  grade:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  livro:'<path d="M12 6Q8 3 2 5v15q6-2 10 0 4-2 10 0V5q-6-2-10 1v14"/>',
  som:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14"/>',
  mudo:'<path d="M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m-6 0 6-6"/>',
  lampada:'<path d="M9 17c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8Z" fill="#ffdc4a"/><path d="M10 21h4M12 17v-5l2-2m-2 2-2-2"/>',
  caixa:'<path d="m12 2-9 5v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/>',
  chip:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9Z"/>',
  limpar:'<path d="M3 5v6h6M3 11a9 9 0 1 1 2 7"/>',
  codigo:'<path d="m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18"/>',
  x:'<path d="m6 6 12 12M6 18 18 6"/>',
  cor:'<rect x="3" y="3" width="18" height="18" rx="4" fill="#3975fc" stroke="#1449c4"/>',
  tag:'<path d="M3 3h9l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1"/>',
  peso:'<path d="M5 9h14l3 12H2ZM9 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z"/>',
  garra:'<path d="M12 2v5M6 7h12v4H6ZM7 11l-4 5 4 5m10-10 4 5-4 5M10 11l-2 5 1 2m5-7 2 5-1 2"/>',
  baixo:'<path d="m6 9 6 6 6-6"/>',
  sensor:'<circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M8 7q-5 5 0 10M16 7q5 5 0 10M5 4q-8 8 0 16M19 4q8 8 0 16"/>',
  play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',
  passo:'<path d="M4 5v14l11-7ZM20 5v14"/>',
  parar:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',
  check:'<path d="m4 12 5 5L20 6"/>'
};
function icone(nome){
  return `<i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round">${desenhos[nome]}</svg></i>`;
}
document.querySelectorAll('[data-ico]').forEach(el=>el.outerHTML=icone(el.dataset.ico));

// 4. Estado da partida e placar. Guarda só o recorde de cada fase neste navegador.
let recordes = fases.map(()=>0);
try {
  const dados = JSON.parse(localStorage.getItem('pulso-v1'));
  if (Array.isArray(dados)) recordes = recordes.map((_,i)=>[60,70,80,90,100].includes(dados[i])?dados[i]:0);
} catch { /* O jogo também funciona se o navegador bloquear armazenamento. */ }
let atual=0, erros=0, indice=0, modo='edicao', etapa=0, regra=[], ciclo=0;
let saida=false, somAtivo=true, audio;
const campos = () => Array.from(document.querySelectorAll('#programa select'));
const fase = () => fases[atual];
const pausa = ms => new Promise(resolve=>setTimeout(resolve,ms));

function tocar(hz, duracao=0.10){
  if (!somAtivo || !window.AudioContext) return;
  try {
    audio ||= new AudioContext();
    const nota=audio.createOscillator(), volume=audio.createGain();
    nota.frequency.value=hz;
    volume.gain.setValueAtTime(.055,audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(.001,audio.currentTime+duracao);
    nota.connect(volume).connect(audio.destination);
    nota.start();
    nota.stop(audio.currentTime+duracao);
  } catch { /* Áudio é opcional. */ }
}
function mostrarSinais(caixa,garra){
  sensores.forEach(([chave])=>{
    const valor=chave==='garra'?garra:caixa[chave];
    const sinal=parte('valor-'+chave);
    sinal.textContent=valor===null?'–':Number(valor);
    sinal.classList.toggle('ligado',Boolean(valor));
  });
}
parte('sinais').innerHTML=sensores.map(([chave,nome,endereco,ico])=>
  `<div class="sensor"><span>${icone(ico)}${nome}</span><small>${endereco}<b id="valor-${chave}"></b></small></div>`).join('');

function placar(){
  parte('placar').textContent=recordes.reduce((s,n)=>s+n,0)+' pts';
  parte('numero').textContent='FASE 0'+(atual+1)+' / 08';
  parte('progresso').innerHTML=fases.map((_,i)=>`<span class="${i===atual?'atual':recordes[i]?'feita':''}"></span>`).join('');
}
function abrir(titulo,conteudo) {
  if(modo==='auto') reiniciarTeste();
  parte('assunto').textContent=titulo;
  parte('conteudo').innerHTML=conteudo;
  parte('modal').showModal();
}
function avisar(texto='',erro=false) {
  const el=parte('mensagem');
  el.hidden=!texto;
  el.classList.toggle('erro',erro);
  el.innerHTML=icone('info')+'<span>'+texto+'</span>';
}
function situacao(texto,classe=''){
  parte('situacao').className=classe;
  parte('situacao').textContent=texto;
}
function entrada(n) {
  const opcoes=Object.entries(condicoes).filter(([chave])=>atual>0 || !chave.startsWith('!'));
  return `<div class="entrada">${icone('sensor')}<select aria-label="Condição ${n}">
      <option value="">Escolha um sensor</option>
      ${opcoes.map(([chave,texto])=>`<option value="${chave}">${texto}</option>`).join('')}
    </select>${icone('baixo')}</div>`;
}
function operador(n){
  return `<div class="operador"><select aria-label="Operador ${n}"><option>E</option><option>OU</option></select>${icone('baixo')}</div>`;
}
function criarEditor(){
  const n=fase().quantidade;
  let expressao=entrada(1);
  if(n>=2) expressao+=operador(1)+entrada(2);
  if(n===3) expressao='<div class="grupo">'+expressao+'</div>'+operador(2)+entrada(3);
  document.body.classList.toggle('multiplo',n>=2);
  document.body.classList.toggle('longa',n===3);
  parte('programa').innerHTML=`
    <div class="bloco"><span class="rotulo">SE</span>${expressao}</div>
    <div class="bloco"><span class="rotulo">ENTÃO</span><div class="saida">${icone('garra')}Recolher caixa<small>Q0.0</small></div></div>`;
}
function controles() {
  const editando=modo==='edicao';
  campos().forEach(c=>c.disabled=!editando);
  parte('limpar').disabled=!editando;
  parte('testar').innerHTML=editando?icone('play')+'<span>Testar<span class="largo"> programa</span></span>':icone('parar')+'Parar teste';
  parte('passo').disabled=modo==='auto'||etapa===2;
  parte('passo').innerHTML=icone('passo')+(modo!=='manual'?'Passo a passo':etapa===0?'Ler sensores':'Aplicar saída');
}
function posicionar(){
  parte('caixas').removeAttribute('transform');
  montarEsteira(lote,indice);
  // A caixa anterior só continua à direita se a garra não a recolheu.
  if(indice>0 && executarCLP(lote[indice-1],regra)) parte('cx1').style.opacity=0;
  moverGarra();
  parte('laser').setAttribute('opacity',0);
  parte('correia').setAttribute('x',0);
  parte('resultado').hidden=true;
  mostrarSinais(lote[indice],false);
  parte('lote').textContent=indice+' / '+lote.length;
}
function reiniciarTeste() {
  ciclo++; // Invalida qualquer animação anterior, mesmo se ainda estiver esperando.
  modo='edicao'; indice=0; etapa=0;
  situacao('Em espera');
  posicionar(); controles(); avisar();
}
function iniciarFase(i) {
  atual=i; erros=0;
  parte('modal').close();
  parte('titulo').textContent=fase().nome;
  parte('objetivo').textContent=fase().objetivo;
  placar(); criarEditor(); reiniciarTeste();
  window.scrollTo(0,0);
}

// 5. Animações. O relógio usa o tempo decorrido, independente dos quadros por segundo.
const reduzir=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function animar(ms,desenhar,id){
  return new Promise(resolve=>{
    const inicio=performance.now();
    function quadro(agora) {
      if(id!==ciclo) return resolve();
      const t=reduzir?1:Math.min(1,Math.max(0,(agora-inicio)/ms));
      desenhar(t*t*(3-2*t));
      if(t<1) requestAnimationFrame(quadro);
      else resolve();
    }
    requestAnimationFrame(quadro);
  });
}
async function movimento(id){
  if(saida){
    await animar(230,t=>moverGarra(32*t,t),id);
    await animar(300,t=>moverGarra(32-79*t,1,79*t),id);
    await animar(170,t=>{parte('cx0').style.opacity=1-t;},id);
    await animar(160,t=>moverGarra(-47*(1-t),1-t,79),id);
  } else {
    await pausa(260);
  }
}
async function avancar(id){
  await animar(375,t=>{
    parte('caixas').setAttribute('transform',`translate(${245*t} 0)`);
    parte('correia').setAttribute('x',245*t);
  },id);
  if(id!==ciclo) return;
  parte('caixas').removeAttribute('transform');
  indice++; etapa=0;
  if(indice===lote.length) { montarEsteira(lote,0); moverGarra(); mostrarSinais(lote[0],false); return concluir(); }
  posicionar();controles();
  if(modo==='manual'){
    situacao('Próxima caixa','ativo');
    avisar('A caixa anterior passou no teste. Use <b>Ler sensores</b> para iniciar outro ciclo.');
  }
}

// 6. Varredura didática. O modo manual separa a leitura e o cálculo da ação da garra.
function lerSensores(){
  const caixa=lote[indice];
  saida=executarCLP(caixa,regra);
  mostrarSinais(caixa,null);
  situacao('Lendo sensores','ativo');
  parte('laser').setAttribute('opacity',1);
  etapa=1;
  if(modo==='manual'){
    const expressao=regra.map((chave,i)=>i%2?chave:Number(lerCondicao(caixa,chave)));
    if(regra.length===5){expressao[0]='('+expressao[0];expressao[2]+=')';}
    const calculo = regra.length===1
      ? condicoes[regra[0]]+' = '+Number(saida)
      : expressao.join(' ')+' = '+Number(saida);
    avisar('<b>Leitura e lógica</b> · '+descricao(caixa)+'. A regra resulta em <b>'+calculo+'</b>. A garra vai '+(saida?'recolher a caixa.':'deixar a caixa passar.'));
    situacao('Regra calculada','ativo');
    controles();
  }
}
function descricao(c){
  return 'Caixa '+(c.azul?'azul':'marrom')+', '+(c.etiqueta?'com':'sem')+' etiqueta e '+(c.pesada?'pesada':'leve');
}
async function aplicarSaida(id){
  etapa=2; controles();
  const caixa=lote[indice], correto=saida===fase().alvo(caixa);
  mostrarSinais(caixa,saida);
  parte('laser').setAttribute('opacity',0);
  situacao(saida?'Recolhendo':'Liberando','ativo');
  tocar(saida?660:390);
  const resultado=parte('resultado');
  resultado.textContent=(saida?'Recolher':'Deixar passar')+(correto?' ✓':' ✕');
  resultado.classList.toggle('erro',!correto);
  resultado.hidden=false;
  await movimento(id);
  if(id!==ciclo) return;
  if(!correto) return falhar(caixa);
  await avancar(id);
}
async function testar(tipo){
  const incompleto=campos().find(el=>!el.value);
  if(incompleto){
    avisar('Escolha um sensor em cada campo antes de iniciar o teste.',true);
    incompleto.focus();return;
  }
  if(modo==='edicao'){
    regra=campos().map(el=>el.value);
    reiniciarTeste(); modo=tipo; controles(); tocar(500);
    if(innerWidth<851) document.querySelector('.fabrica').scrollIntoView({block:'start'});
  }
  const id=ciclo;
  if(tipo==='manual'){
    if(etapa===0) lerSensores();
    else if(etapa===1) await aplicarSaida(id);
    return;
  }
  while(id===ciclo && modo==='auto'){
    lerSensores();
    await pausa(310);
    if(id!==ciclo) return;
    await aplicarSaida(id);
  }
}
function falhar(caixa){
  erros++;modo='edicao';etapa=0;controles();
  situacao('Revisar regra','erro');tocar(165,.4);
  const acao=saida?'A garra recolheu a caixa, mas deveria deixá-la passar.':'A garra deixou a caixa passar, mas deveria recolhê-la.';
  const msg=`<b>Caixa ${indice+1} de 8</b> · ${descricao(caixa)}. ${acao}`;
  avisar(msg,true);
  abrir('Ajuste a regra',`<p>${msg}</p><p>A saída Q0.0 foi <b>${Number(saida)}</b>. O valor esperado era <b>${Number(!saida)}</b>.</p>
    <p>${fase().objetivo}</p><div class="opcoes"><button id="ajudaErro">Ver dica</button><button id="corrigir">Editar regra</button></div>`);
  parte('ajudaErro').onclick=dica;
  parte('corrigir').onclick=()=>parte('modal').close();
}
function concluir(){
  const pontos=Math.max(60,100-10*erros);
  recordes[atual]=Math.max(recordes[atual],pontos);
  try { localStorage.setItem('pulso-v1',JSON.stringify(recordes)); } catch {}
  placar();modo='edicao';etapa=0;controles();
  parte('lote').textContent='8 / 8';situacao('Lote concluído','ativo');
  parte('resultado').hidden=true;
  tocar(880,.4);
  const ultima=atual===fases.length-1;
  avisar('Fase concluída. Use <b>Fases</b> para jogar outra missão ou tente melhorar seu recorde.');
  abrir(ultima?'Turno concluído!':'Fase concluída!',
    `<div class="premio">${ultima?parte('placar').textContent+' de 800':pontos+' pts'}</div>
    <p><b>8 de 8 caixas corretas.</b> ${fase().resumo}</p>
    <p>Você fez ${pontos} pontos nesta fase. Seu recorde nela é ${recordes[atual]}.</p>
    <button class="primario" id="proxima">${ultima?'Ver todas as fases':'Próxima fase'}</button>
    <button id="repetir" style="width:100%;margin-top:10px">Jogar de novo</button>`);
  parte('proxima').onclick=()=>ultima?menuFases():iniciarFase(atual+1);
  parte('repetir').onclick=()=>iniciarFase(atual);
}

// 7. Navegação, explicações e eventos dos botões.
function dica(){
  abrir('Dica da fase 0'+(atual+1),'<p>'+fase().dica+'</p><p>Você pode usar o modo <b>Passo a passo</b> para ver o cálculo de cada caixa.</p><button class="primario" id="voltar">Voltar ao programa</button>');
  parte('voltar').onclick=()=>parte('modal').close();
}
function menuFases(){
  abrir('Fases da fábrica',fases.map((f,i)=>{
    const bloqueada=i>0 && !recordes[i-1];
    const status=bloqueada?'Bloqueada':recordes[i]?recordes[i]+' pts':i===atual?'Atual':'Disponível';
    return `<button class="fase ${i===atual?'atual':''}" data-fase="${i}" ${bloqueada?'disabled':''}><b>0${i+1}</b>${f.nome}<span>${status}</span></button>`;
  }).join('')+'<p>Complete uma fase para liberar a próxima. O placar soma os melhores resultados.</p>');
  document.querySelectorAll('[data-fase]').forEach(btn=>btn.onclick=()=>iniciarFase(Number(btn.dataset.fase)));
}
function guia(){
  abrir('Guia do CLP',`
    <p>Um <b>Controlador Lógico Programável</b> é um computador industrial que lê sinais e controla equipamentos. Nesta fábrica, ele decide quais caixas a garra deve recolher.</p>
    <h3>Como jogar</h3>
    <ol><li>Leia a missão e escolha a condição no campo <b>SE</b>.</li>
    <li>Toque em <b>Testar programa</b> para verificar as oito caixas. Se a regra falhar, confira o exemplo e edite a condição.</li>
    <li>Use <b>Passo a passo</b> para separar a leitura e o cálculo da ação. Pare o teste a qualquer momento para editar.</li></ol>
    <h3>Um ciclo de varredura</h3>
    <p><b>1. Ler entradas.</b> I0.0 indica cor azul, I0.1 detecta a etiqueta com código de barras e I0.2 indica peso alto, marcado com kg. O valor 1 significa sim e 0 significa não.</p>
    <p><b>2. Executar a lógica.</b> E exige as duas condições. OU aceita uma ou ambas. NÃO inverte o valor. Nas últimas fases, o grupo pontilhado é calculado primeiro.</p>
    <p><b>3. Atualizar a saída.</b> Se a regra for verdadeira, Q0.0 vale 1 e a garra recolhe a caixa. Se for falsa, Q0.0 vale 0 e a caixa segue em frente. O traço indica que o cálculo ainda não foi aplicado.</p>
    <p>Um CLP real repete a varredura continuamente. Aqui uma decisão por caixa representa esse processo em câmera lenta.</p>
    <h3>Pontuação</h3>
    <p>Cada fase vale 100 pontos. Cada teste com erro reduz 10, até o mínimo de 60. Dicas são gratuitas. Ao iniciar outra partida na fase, você pode melhorar seu recorde. O máximo é 800 pontos.</p>`);
}
function sobre(){
  abrir('Como o jogo funciona',`<p>Projeto de <b>Orlando Júnior Brito da Silva</b> sobre Controladores Lógicos Programáveis.</p>
    <p>O <b>HTML</b> organiza os botões, os sensores e o formulário. O <b>CSS</b> define o visual e coloca a programação abaixo da esteira no celular.</p>
    <p>O <b>JavaScript</b> guarda as oito caixas em uma lista. Cada uma tem três propriedades que valem verdadeiro ou falso.</p>
    <h3>Exemplo de uma regra</h3>
    <p><code>caixa.azul &amp;&amp; !caixa.etiqueta</code></p>
    <p>O símbolo <b>&amp;&amp;</b> significa E. O <b>!</b> significa NÃO. A garra recolhe uma caixa azul sem etiqueta. Se a etiqueta estiver presente, ela passa.</p>
    <p>A função <code>executarCLP()</code> calcula a saída da regra montada. A função <code>aplicarSaida()</code> compara o resultado com o objetivo da fase e movimenta o desenho em SVG.</p>
    <p>É uma simulação educativa de lógica booleana. Ela não se conecta a equipamentos industriais.</p>`);
}
parte('testar').onclick=()=>modo==='edicao'?testar('auto'):reiniciarTeste();
parte('passo').onclick=()=>testar('manual');
parte('limpar').onclick=()=>{criarEditor();reiniciarTeste();};
parte('programa').onchange=()=>{reiniciarTeste();tocar(570);};
parte('fechar').onclick=()=>parte('modal').close();
parte('fases').onclick=menuFases;
parte('guia').onclick=guia;
parte('dica').onclick=dica;
parte('sobre').onclick=sobre;
parte('som').onclick=()=>{
  somAtivo=!somAtivo;
  const texto=somAtivo?'Desativar som':'Ativar som';
  parte('som').title=texto;
  parte('som').setAttribute('aria-label',texto);
  parte('som').innerHTML=icone(somAtivo?'som':'mudo');
  tocar(740);
};
const pendente=recordes.indexOf(0);
iniciarFase(pendente===-1?0:pendente);

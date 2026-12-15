{
/* ===== Notícias de exemplo (troque pelas reais ou puxe de um painel/CMS) ===== */
const NEWS = [
  {id:'feira',cat:'Cidade',title:'Feira da agricultura familiar ganha novo espaço no centro',sum:'Produtores rurais passam a contar com barracas cobertas e horário estendido aos sábados.',date:'11 dez 2026',reads:1820,c:['#ff4f2e','#ffd23f']},
  {id:'camara',cat:'Política',title:'Câmara aprova projeto de iluminação para bairros da periferia',sum:'Proposta prevê troca de lâmpadas por LED em ruas que ainda estão no escuro.',date:'10 dez 2026',reads:2410,c:['#2a1640','#ff4f2e']},
  {id:'chuva',cat:'Interior',title:'Chegada das chuvas anima agricultores da zona rural',sum:'Sindicato orienta sobre o plantio e a distribuição de sementes nas comunidades.',date:'10 dez 2026',reads:1540,c:['#1f8fb8','#ffd23f']},
  {id:'futebol',cat:'Esportes',title:'Campeonato de bairros chega à final com estádio lotado',sum:'A rádio transmite a decisão ao vivo neste domingo, a partir das 15h.',date:'09 dez 2026',reads:3100,c:['#1d9a5b','#ffd23f']},
  {id:'saude',cat:'Saúde',title:'Mutirão de vacinação atende moradores na praça principal',sum:'Postos volantes funcionam até sexta-feira, das 8h às 17h.',date:'09 dez 2026',reads:980,c:['#ff4f2e','#ffffff']},
  {id:'natal',cat:'Cultura',title:'Cantata de Natal reúne corais da cidade na praça da matriz',sum:'Apresentação gratuita terá transmissão ao vivo pela rádio e pelo site.',date:'08 dez 2026',reads:1270,c:['#2a1640','#ffd23f']},
  {id:'comercio',cat:'Economia',title:'Vendas de fim de ano animam o comércio do centro',sum:'Lojistas ampliam o horário e esperam movimento maior que o do ano passado.',date:'07 dez 2026',reads:1150,c:['#1f8fb8','#ff4f2e']},
  {id:'escola',cat:'Educação',title:'Escolas municipais abrem matrículas para o próximo ano',sum:'Pais podem fazer a inscrição pela internet ou na secretaria até o dia 20.',date:'06 dez 2026',reads:860,c:['#1d9a5b','#ff4f2e']}
];
window.NEWS = NEWS;

/* Ilustração da capa de cada notícia (sem imagens externas; troque por fotos reais) */
const thumb = (n,i) => {
  const [a,b]=n.c, k=i%3;
  const shapes = [
    `<circle cx="300" cy="70" r="46" fill="${b}"/><path d="M0 150 Q100 110 200 140 T400 130 V225 H0Z" fill="rgba(0,0,0,.18)"/><path d="M0 175 Q120 140 240 170 T400 160 V225 H0Z" fill="rgba(255,255,255,.18)"/>`,
    `<rect x="40" y="60" width="90" height="130" rx="6" fill="rgba(255,255,255,.16)"/><rect x="150" y="30" width="80" height="160" rx="6" fill="rgba(0,0,0,.16)"/><rect x="250" y="80" width="110" height="110" rx="6" fill="rgba(255,255,255,.22)"/><circle cx="330" cy="45" r="22" fill="${b}"/>`,
    `<g fill="none" stroke="${b}" stroke-width="10" stroke-linecap="round" opacity=".9"><path d="M200 150 a40 40 0 0 1 0 -60"/><path d="M200 175 a80 80 0 0 1 0 -110" opacity=".6"/><path d="M200 200 a120 120 0 0 1 0 -160" opacity=".35"/></g><rect x="215" y="90" width="22" height="90" rx="11" fill="rgba(255,255,255,.85)"/>`
  ];
  return `<svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="225" fill="${a}"/>${shapes[k]}</svg>`;
};
window.thumb = thumb;
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.esc = esc;
window.card = (n,i) => `<a class="nc" href="noticias.html#${n.id}" data-id="${n.id}">
  <div class="thumb">${thumb(n,i)}</div>
  <div class="body"><span class="tag">${esc(n.cat)}</span><h3>${esc(n.title)}</h3><p>${esc(n.sum)}</p><time>${esc(n.date)}</time></div></a>`;

/* ===== Player ao vivo =====
   Para ligar de verdade, coloque o link do streaming (Icecast/Shoutcast/Zeno etc.) em STREAM_URL. */
const STREAM_URL = '';
const audio = new Audio();
let on = false;
const ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
const sync = () => {
  document.querySelectorAll('[data-play]').forEach(b=>{
    const ic=b.querySelector('.ic'); if(ic) ic.innerHTML = on?ICON_PAUSE:ICON_PLAY;
    const lb=b.querySelector('.lb'); if(lb) lb.textContent = on?'Pausar':'Ouvir ao vivo';
    b.setAttribute('aria-pressed', on);
  });
  document.body.classList.toggle('playing', on);
};
const toggle = async () => {
  on = !on;
  if (STREAM_URL) {
    try { if (on) { audio.src = STREAM_URL; await audio.play(); } else audio.pause(); }
    catch(e) { on = false; }
  }
  sync();
};
document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',toggle));
const vol = document.getElementById('vol');
if (vol) vol.addEventListener('input',()=>{audio.volume = vol.value/100});

/* Programa no ar de acordo com o horário */
const GRADE = [
  [5,'Bom Dia Cidade','com Zé Carlos'],[8,'Jornal da Manhã','com Ana Paula'],[10,'Manhã Animada','com DJ Rafa'],
  [12,'Jornal do Meio-Dia','com Ana Paula'],[14,'Tarde Show','com Marcinha'],[17,'Esporte em Foco','com Beto Lima'],
  [19,'A Voz do Povo','participação dos ouvintes'],[21,'Noite Romântica','com Léo Santos'],[24,'Madrugada FM','seleção musical']
];
window.GRADE = GRADE;
const h = new Date().getHours();
let cur = GRADE[GRADE.length-1];
for (let i=0;i<GRADE.length;i++){ if(h < GRADE[i][0]){ cur = GRADE[i-1] || GRADE[GRADE.length-1]; break; } }
window.CUR = cur;
document.querySelectorAll('[data-now]').forEach(el=>el.textContent = cur[1]);
document.querySelectorAll('[data-host]').forEach(el=>el.textContent = cur[2]);
sync();
}

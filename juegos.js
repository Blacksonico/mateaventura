(function () {
  'use strict';
  const M=globalThis.MateJuegos;
  const $=id=>document.getElementById(id);
  const uid='mateaventura.feria.v2';
  let persistence=true, data, audio, session=null, diagnosis=null;
  try {
    const saved=localStorage.getItem(uid);
    data=M.normalize(JSON.parse(saved || localStorage.getItem('mateaventura.juegos.v1')));
    if(!saved) data.boosts={};
    const draft=JSON.parse(localStorage.getItem(uid+'.prueba'));
    if(draft && Array.isArray(draft.answers) && Number.isInteger(draft.i) && draft.i>=0 && draft.i<8 && draft.answers.length>=draft.i && draft.answers.length<=draft.i+1 && draft.answers.every((n,i)=>M.quiz[i].options.includes(n)) && Array.isArray(draft.tried) && draft.tried.every(n=>M.quiz[draft.i].options.includes(n)) && typeof draft.resolved==='boolean' && draft.resolved===draft.tried.includes(M.quiz[draft.i].correct)) diagnosis=draft;
  } catch {data=data||M.normalize(null); persistence=false;}
  const gameStatus=$('estado-juego'), board=$('tablero'), actions=$('acciones-juego'), heading=$('actividad-titulo');
  const ns='http://www.w3.org/2000/svg';
  const drawings={
    fruta:'<path d="M16 25Q25 15 36 20Q48 15 56 25C67 39 45 60 36 64C27 60 5 39 16 25Z" fill="#ff806f"/><path d="M36 18l-9-9 10 4 10-4-5 10 7 5-11 1-7-1-8-3 13-3Z" fill="#61c781"/><path d="M25 33v3m20-4v3m-10 5v3m-7 1v3m16-3v3m-8 5v2" fill="none"/>',
    libro:'<rect x="17" y="10" width="39" height="52" rx="7" fill="#46bde0"/><path d="M25 11v49m7-38h16m-16 9h11M20 55h35" fill="none"/>',
    tren:'<rect x="9" y="26" width="43" height="25" rx="6" fill="#ff806f"/><path d="M13 27V14h21v13m11 3V18h9v12m-2 15h11" fill="#ffce45"/><circle cx="20" cy="53" r="7" fill="#fff"/><circle cx="47" cy="53" r="7" fill="#fff"/>',
    plato:'<ellipse cx="36" cy="39" rx="30" ry="21" fill="#aee9bf"/><ellipse cx="36" cy="39" rx="21" ry="12" fill="#fff"/><circle cx="33" cy="36" r="6" fill="#ff806f"/><circle cx="43" cy="42" r="5" fill="#ffce45"/>',
    cartas:'<rect x="10" y="15" width="30" height="43" rx="6" transform="rotate(-12 25 36)" fill="#a78bfa"/><rect x="34" y="16" width="28" height="43" rx="6" transform="rotate(10 48 37)" fill="#fff"/><path d="M44 32l9 1m-10 7 9 1" fill="none"/>',
    recta:'<path d="M8 48h55l-6-6m6 6-6 6M13 42v12m12-12v12m12-12v12m12-12v12M13 37q12-25 24 0" fill="none"/><circle cx="37" cy="26" r="6" fill="#46bde0"/>',
    moneda:'<circle cx="36" cy="36" r="25" fill="#ffce45"/><circle cx="36" cy="36" r="17" fill="#ffeba6"/><path d="M36 25l7 11-7 11-7-11 7-11" fill="none"/>',
    caja:'<path d="m10 24 25-13 26 13v29L35 65 10 52Z" fill="#f6af54"/><path d="m10 24 25 13 26-13m-26 13v28m-13-47 25 14v9" fill="none"/>',
    pan:'<path d="M7 43c-2-11 11-22 24-25 14-4 27-1 31 8 5 14-14 25-30 28-12 2-23 0-25-11Z" fill="#ffbf68"/><path d="m22 25 5 8m7-13 6 8m7-11 4 8" fill="none"/>',
    ficha:'<circle cx="36" cy="36" r="22" fill="#ffce45"/><circle cx="36" cy="36" r="11" fill="#fff1b3"/>'
  };
  function element(tag,cls,text) {
    const e=document.createElement(tag);
    if(cls) e.className=cls;
    if(text!==undefined) e.textContent=text;
    return e;
  }
  function icon(key, cls='drawing'){
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 72 72'); svg.setAttribute('class',cls); svg.setAttribute('aria-hidden','true');
    svg.innerHTML='<g stroke="#27213e" stroke-width="3.3" stroke-linejoin="round" stroke-linecap="round">'+(drawings[key]||drawings.ficha)+'</g>';
    return svg;
  }
  function button(label,fn,{kind='',key='',disabled=false,aria=''}={}){
    const e=element('button','btn-game '+kind,label);
    e.type='button'; e.disabled=disabled; if(key) e.dataset.key=key; if(aria) e.setAttribute('aria-label',aria);
    e.addEventListener('click',fn); return e;
  }
  function save(){
    if(!persistence)return;
    try{
      localStorage.setItem(uid,JSON.stringify(data));
      if(diagnosis)localStorage.setItem(uid+'.prueba',JSON.stringify(diagnosis));
      else localStorage.removeItem(uid+'.prueba');
    }catch{persistence=false;}
  }
  function sound(good=true){
    if(!data.sound)return;
    try{
      const Context=window.AudioContext||window.webkitAudioContext;
      if(!Context)return;
      audio=audio||new Context();
      const play=()=>{(good?[523,659,784]:[440,494]).forEach((f,i)=>{
        const o=audio.createOscillator(),g=audio.createGain(),at=audio.currentTime+i*.085;
        o.frequency.value=f;g.gain.setValueAtTime(.001,at);g.gain.exponentialRampToValueAtTime(.035,at+.015);g.gain.exponentialRampToValueAtTime(.001,at+.16);
        o.connect(g);g.connect(audio.destination);o.start(at);o.stop(at+.17);
      });};
      if(audio.state==='suspended')audio.resume().then(play).catch(()=>{});else play();
    }catch{}
  }
  function updateSound(){
    const label=data.sound?'Silenciar sonido':'Activar sonido';
    const control=$('audio-toggle');
    control.setAttribute('aria-label',label);control.title=label;control.setAttribute('aria-pressed',String(data.sound));
    $('audio-label').textContent=data.sound?'Sonido':'Sin sonido';
    $('audio-icon').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3z"/>'+ (data.sound?'<path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>':'<path d="m16 9 6 6m0-6-6 6"/>')+'</svg>';
  }
  function activeNav(id){for(const key of ['nav-inicio','nav-juegos']){if(key===id)$(key).setAttribute('aria-current','page');else $(key).removeAttribute('aria-current');}}
  function openStage(){ $('lobby').hidden=true;$('workspace').hidden=false;activeNav(''); }
  function focusHeading(){heading.focus({preventScroll:true});window.scrollTo(0,0);}
  function setHead(stage,title,instructions,step,total){
    $('etapa').textContent=stage;heading.textContent=title;$('instruccion').textContent=instructions;
    $('contador').textContent=step?(total===8?'Pregunta ':'Ronda ')+step+' de '+total:'';
    $('barra').style.setProperty('--done',(step?100*step/total:100)+'%');
    const intro=$('instruccion');
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches && intro.animate)intro.animate([{opacity:.4,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:240});
  }
  function guide(pose){$('gato-juego').src='recursos/senor-gato-'+pose+'.webp';}
  function announce(message='',good=false){gameStatus.textContent=message;gameStatus.hidden=!message;gameStatus.classList.toggle('good',good);}
  function drawTokens(count,key,hide=0){
    const line=element('div','tokens');line.setAttribute('aria-hidden','true');
    for(let i=0;i<count;i++){const tile=element('span','token'+(i>=count-hide?' crossed':''));tile.append(icon(key));line.append(tile);}
    return line;
  }
  function showLobby(target=''){
    session=null;$('workspace').hidden=true;$('lobby').hidden=false;activeNav(target==='juegos'?'nav-juegos':'nav-inicio');
    const ready=!!data.profile && !diagnosis;
    $('bienvenida').textContent=diagnosis?'Soy el Señor Gato. Guardé tu lugar en la prueba. ¿Seguimos juntos?':ready?'¡Qué gusto verte! Tu nivel inicial es '+M.levels[M.baseline(data.profile)]+'. Elige un juego y acompáñame.':'Soy el Señor Gato. Resuelve ocho retos cortos conmigo y descubre tus juegos.';
    $('accion-principal').textContent=diagnosis?'Continuar mi prueba':ready?'Elegir un juego':'Empezar mi aventura';
    $('repetir').hidden=!data.profile||!!diagnosis;
    $('list-intro').textContent=ready?'Escoge una aventura. Te acompaño en cada ronda.':'Completa la prueba inicial para jugar a tu nivel.';
    $('total-juegos').textContent=ready?Object.keys(data.wins).length+' de 7 completados':'7 aventuras';
    const list=$('juegos-lista'); list.textContent='';
    M.games.forEach(game=>{
      const card=element('article','game-card theme-'+game.theme);
      const art=element('div','card-art');art.setAttribute('aria-hidden','true');art.append(icon(game.art),element('span','art-sign',game.sign));
      const body=element('div','card-body-fair');
      body.append(element('p','card-meta',game.tag),element('h3','',game.name),element('p','card-desc',game.desc));
      if(ready)body.append(element('p','card-meta',(data.wins[game.id]?'Completado · ':'')+M.levels[M.levelFor(data,game)]));
      body.append(button(ready?'Jugar':'Ir a la prueba',()=>ready?startGame(game):startDiagnostic(),{key:game.id,aria:ready?'Jugar a '+game.name:'Hacer la prueba para jugar a '+game.name}));
      card.append(art,body);list.append(card);
    });
    if(target==='juegos'){ $('elige-juego').focus({preventScroll:true});$('juegos').scrollIntoView(); }
    else if(target){const control=list.querySelector('[data-key="'+target+'"]')||$('portada');control.focus(); }
    else window.scrollTo(0,0);
  }
  function startDiagnostic(restart=false){
    if(!diagnosis||restart)diagnosis={i:0,answers:[],tried:[],resolved:false};
    session=null;save();openStage();drawDiagnostic();focusHeading();
  }
  function drawDiagnostic(){
    const {i,answers,tried,resolved}=diagnosis,q=M.quiz[i];
    setHead('Prueba inicial · '+M.skills[q.k],'Un reto con el Señor Gato',q.prompt,i+1,8);
    $('volver-juegos').textContent='Guardar mi lugar y salir';guide(resolved?'logro':'pista');announce();
    board.textContent='';board.className='';actions.textContent='';
    const visual=element('div','quiz-art');visual.setAttribute('aria-hidden','true');
    if(q.groups)q.groups.forEach((n,j)=>{if(j&&q.link)visual.append(element('strong','',q.link));const frame=element('div','quiz-frame');frame.append(drawTokens(n,q.art,q.cross||0));visual.append(frame);});
    else q.labels.forEach((word,j)=>{const frame=element('span',j===1?'':'quiz-frame');if(j!==1)frame.append(icon(q.art));frame.append(word);visual.append(frame);});
    board.append(visual,element('p','running-total','Toca tu respuesta.'));
    const row=element('div','answer-row');row.setAttribute('role','group');row.setAttribute('aria-label','Opciones de respuesta');
    q.options.forEach(n=>{
      const b=button(String(n),()=>{
        if(resolved||diagnosis.tried.includes(n))return;
        if(answers.length===i) answers.push(n);
        diagnosis.tried.push(n);diagnosis.resolved=n===q.correct;sound(diagnosis.resolved);save();drawDiagnostic();
        (diagnosis.resolved?actions:board).querySelector('button:not(:disabled)')?.focus();
      },{kind:'quiz-choice',key:'respuesta-'+n,disabled:resolved||tried.includes(n)});
      if(tried.includes(n))b.classList.add('selected');row.append(b);
    });
    board.append(row);
    if(resolved){
      announce('¡Lo encontraste! '+q.correct+' es la cantidad que buscábamos.',true);
      actions.append(button(i===7?'Descubrir mi nivel':'Siguiente pregunta',()=>{
        if(i===7){ finishDiagnostic();return; }
        diagnosis.i++;diagnosis.tried=[];diagnosis.resolved=false;save();drawDiagnostic();focusHeading();
      },{kind:'primary',key:'siguiente'}));
    }else if(tried.length)announce('Probemos otra vez. '+q.hint);
  }
  function finishDiagnostic(){
    data.profile=M.score(diagnosis.answers);data.boosts={};diagnosis=null;save();guide('logro');sound();
    const level=M.baseline(data.profile);setHead('Prueba completada','Tu nivel es '+M.levels[level],'Ya preparé tus siete juegos. Elige el que más te guste y practica conmigo.');
    $('volver-juegos').textContent='Volver al inicio';board.textContent='';actions.textContent='';announce();
    const result=element('div','farewell');result.append(icon('cartas'),element('p','','Tu punto de partida es el nivel '+(level+1)+'. Al superar tres rondas podrás avanzar en ese juego.'));board.append(result);
    if(!persistence)announce('Tu progreso se conserva mientras tengas abierta esta página.');
    actions.append(button('Ir a mis juegos',()=>showLobby('juegos'),{kind:'primary',key:'a-juegos'}));focusHeading();
  }
  function shuffled(list){const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
  function startGame(game){
    if(!data.profile||diagnosis){startDiagnostic();return;}
    session={game,level:M.levelFor(data,game),round:0,state:null,won:false};openStage();$('volver-juegos').textContent='Salir del juego';initRound();focusHeading();
  }
  function initRound(){
    const {game,level,round}=session, f=M.fixtures(game.id,level,round);
    session.won=false;session.help=level===0||data.profile[game.skill]===0;
    const s=session.state={answer:'',predicted:false};
    switch(game.id){
      case 'canastas': Object.assign(s,{a:f[0],b:f[1],aMoved:0,bMoved:0,history:[]});break;
      case 'biblioteca': Object.assign(s,{a:f[0],b:f[1],removed:new Set()});break;
      case 'tren':case 'mesa': Object.assign(s,{count:f[0],each:f[1],bins:Array(f[0]).fill(0),batch:1});break;
      case 'memoria': s.orders=M.pairs(level,round);s.sequence=shuffled(s.orders.map((_,i)=>i));s.trays=shuffled(s.sequence);s.chosen=null;s.matched=new Set();break;
      case 'saltos': Object.assign(s,{start:f[0],goals:f[1],steps:f[2],pos:f[0],stop:0,undo:[]});break;
      case 'mercado': Object.assign(s,{items:f[0],coins:f[1],price:f[0].reduce((total,[,n,c])=>total+n*c,0),paid:[]});break;
    }
    announce();guide('pista');drawRound();
  }
  function instruction(){
    const {game,level,state:s}=session;
    switch(game.id){
      case 'canastas':return `Coseché ${s.a} fresas y luego ${s.b} más. `+(level===2?'Primero imagina cuántas junté.':'Pásalas a mi canasta y escribe el total.');
      case 'biblioteca':return `Tengo ${s.a} libros. Toca ${s.b} para prestarlos.`+(level===2?' Después compara las dos colecciones.':'');
      case 'tren':return level===2?`Reparte mis ${s.count*s.each} cajas por igual en ${s.count} vagones. Elige la carga y toca cada vagón.`:`Mis ${s.count} vagones llevan ${s.each} cajas cada uno. Elige la carga y toca cada vagón.`;
      case 'mesa':return `Tengo ${s.count*s.each} fresas para ${s.count} platos.`+(level===2?' Primero imagina cuántas van en cada plato.':' Reparte todas por igual.');
      case 'memoria':return 'Ayúdame a servir la merienda. Toca un pedido y después la bandeja con la cantidad que necesita.';
      case 'saltos':return `Ayúdame a entregar ${s.goals.length===1?'una carta':'dos cartas'}. Salgo de la casa ${s.start}. `+(s.goals.length===1?`Llega a la casa ${s.goals[0]}.`:`Visita primero la casa ${s.goals[0]} y luego la ${s.goals[1]}.`);
      case 'mercado':return level===0?'Voy a la feria. Mira el precio y paga con las monedas de mi bolsillo.':level===1?'Llevo dos cosas. Suma sus precios y paga la cuenta exacta.':'Llevo varias unidades. Calcula cuánto cuesta mi compra y arma el pago exacto.';
    }
  }
  function strategy(){
    const {game,state:s,level}=session;
    switch(game.id){
      case 'canastas':return `Empieza en ${s.a} y sigue contando al juntar las otras ${s.b} fresas.`;
      case 'biblioteca':return level===2?'Haz parejas con un libro prestado y uno disponible. La diferencia es la cantidad que queda sin pareja.':`Imagina el estante: ${s.a} al empezar, menos ${s.b} que salen. Cuenta los libros sin tachar.`;
      case 'tren':return level===2?`Prueba una carga en todos los vagones. ¿Al sumar esas cargas llegas a ${s.count*s.each} cajas?`:`Cuenta por grupos: ${Array(s.count).fill(s.each).join(' + ')}. Cada grupo viaja en un vagón.`;
      case 'mesa':return 'Pon una fresa en cada plato. Repite esa vuelta hasta terminar. Mira cuántas recibe un solo plato.';
      case 'memoria':return s.chosen===null?'Lee el pedido. Si horneo panes, junto cantidades. Si vendo panes, quito los que salen.':'Este pedido se puede calcular así: '+s.orders[s.chosen].expression+'. Busca esa cantidad de panes.';
      case 'saltos':return `Vas de la casa ${s.pos} a la ${s.goals[s.stop]}. Usa + para avanzar y − para regresar. Puedes deshacer un salto.`;
      case 'mercado':return 'Arma la cuenta: '+s.items.map(([,n,c])=>n===1?c:n+' × '+c).join(' + ')+'. Después combina tus monedas.';
    }
  }
  function visualStrategy(){
    const {game,state:s}=session, line=element('div','visual-strategy');
    line.setAttribute('aria-hidden','true');
    const chip=(art,label)=>{const tag=element('span','model-chip');tag.append(icon(art),String(label));line.append(tag);};
    const sign=text=>line.append(element('b','',text));
    switch(game.id){
      case 'canastas':chip('fruta',s.a);sign('+');chip('fruta',s.b);sign('= ?');break;
      case 'biblioteca':chip('libro',s.a);sign('−');chip('libro',s.b);sign('= ?');break;
      case 'tren':
        for(let i=0;i<s.count;i++){if(i)sign('+');chip('caja',session.level===2?'?':s.each);}
        sign(session.level===2?'= '+s.count*s.each:'= ?');break;
      case 'mesa':chip('fruta',s.each*s.count);sign('→');for(let i=0;i<s.count;i++)chip('plato','?');break;
      case 'memoria':chip('cartas',s.chosen===null?'Pedido':s.orders[s.chosen].expression);sign('→');chip('pan','?');break;
      case 'saltos':chip('recta',s.pos);sign(s.pos<=s.goals[s.stop]?'→':'←');chip('recta',s.goals[s.stop]);break;
      case 'mercado':s.items.forEach(([,n,c],i)=>{if(i)sign('+');chip('moneda',n===1?c:n+' × '+c);});sign('= ?');break;
    }
    return line;
  }
  function drawRound(){
    const {game,level,round}=session;setHead(game.tag+' · '+M.levels[level],game.name,instruction(),round+1,3);
    drawBoard();drawActions();
  }
  function update(key){
    announce();drawBoard();
    const target=key&&board.querySelector('[data-key="'+key+'"]');
    (target&&!target.disabled?target:board.querySelector('button:not(:disabled),input:not(:disabled)')||actions.querySelector('button'))?.focus({preventScroll:true});
  }
  function wrong(message){
    if(session.level===1)session.help=true;
    guide('pista');drawBoard();announce(message);sound(false);
  }
  function ok(message){
    if(session.won)return;
    session.won=true;
    if(session.round===2){const id=session.game.id;data.wins[id]=Math.min(3,(data.wins[id]||0)+1);data.boosts[id]=Math.min(2,(data.boosts[id]||0)+1);save();}
    guide('logro');announce(message,true);sound();board.querySelectorAll('button,input').forEach(b=>b.disabled=true);drawActions();actions.querySelector('button').focus();
  }
  function drawResult(){
    const {game,level}=session;setHead('Tres rondas completas','¡Lo lograste!',game.name+' ya está en tu colección.');guide('logro');board.textContent='';actions.textContent='';
    const box=element('div','farewell');box.append(icon(game.art),element('p','',level<2?'Desbloqueaste el nivel '+M.levels[level+1]+' en este juego.':'Completaste el nivel Maestro. Puedes volver a jugar cuando quieras.'));board.append(box);
    announce(persistence?'Tu logro quedó guardado en este navegador.':'Tu logro se conserva mientras esta página siga abierta.',true);
    actions.append(button('Elegir otro juego',()=>showLobby('juegos'),{kind:'primary',key:'mapa'}),button(level<2?'Probar el nuevo nivel':'Volver a jugar',()=>startGame(game),{kind:'secondary'}));focusHeading();
  }
  function tilePanel(title,art,n){
    const panel=element('div','play-bin');panel.append(element('h2','',title),drawTokens(n,art));return panel;
  }
  function inputBox(label){
    const s=session.state,box=element('div','answer-block'),lab=element('label','sum-label',label),input=element('input','sum-input');
    lab.htmlFor='cantidad';input.id='cantidad';input.type='text';input.inputMode='numeric';input.maxLength=3;input.autocomplete='off';input.value=s.answer;
    input.addEventListener('input',()=>{s.answer=input.value;announce();});
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();verify();}});
    box.append(lab,input);return box;
  }
  function beforePrediction(){return session.level===2 && ['canastas','mesa'].includes(session.game.id) && !session.state.predicted;}
  function drawBoard(){
    const {game,state:s,level}=session;
    board.textContent='';board.className='board theme-'+game.theme;
    if(session.help){
      const box=element('aside','guide-model');box.append(element('strong','','Una idea del Señor Gato'),element('span','',strategy()),visualStrategy());board.append(box);
    }
    const simple=(label,fn,key,disabled=false)=>button(label,fn,{key,disabled});
    if(beforePrediction()){
      const visual=element('div','receipt');visual.append(icon(game.art),element('p','',game.id==='mesa'?`${s.count*s.each} fresas para ${s.count} platos`:`${s.a} fresas + ${s.b} fresas`));
      board.append(visual,inputBox(game.id==='mesa'?'¿Cuántas fresas pondrías en cada plato?':'¿Cuántas fresas crees que hay en total?'));return;
    }
    if(game.id==='canastas'){
      const row=element('div','bins');
      for(const [i,k] of ['a','b'].entries()){
        const count=s[k]-s[k+'Moved'],panel=tilePanel('Canasta '+(i+1)+' · '+count,'fruta',count);
        const move=n=>{s[k+'Moved']+=n;s.history.push([k,n]);update('mover-'+k);};
        panel.append(button('Pasar una',()=>move(1),{key:'mover-'+k,disabled:!count,aria:'Pasar una fresa de la canasta '+(i+1)}));
        if(level>0)panel.append(button('Pasar todas',()=>move(count),{key:'todas-'+k,disabled:!count,aria:'Pasar todas las fresas de la canasta '+(i+1)}));
        row.append(panel);
      }
      const big=tilePanel('Canasta grande','fruta',s.aMoved+s.bMoved);
      big.classList.add('target-bin');big.append(simple('Deshacer traslado',()=>{const [k,n]=s.history.pop();s[k+'Moved']-=n;update('deshacer');},'deshacer',!s.history.length));
      board.append(row,big,inputBox('¿Cuántas fresas juntaste?'));
    }
    if(game.id==='biblioteca'){
      const shelf=element('div','shelf');shelf.setAttribute('role','group');shelf.setAttribute('aria-label','Libros del estante');
      for(let i=0;i<s.a;i++){
        const loan=s.removed.has(i),key='libro-'+i;
        const b=simple('',()=>{if(loan)s.removed.delete(i);else s.removed.add(i);update(key);},key);
        b.classList.add('book-tile');b.setAttribute('aria-label','Libro '+(i+1)+(loan?', prestado':', en el estante'));b.setAttribute('aria-pressed',String(loan));b.append(icon('libro'));shelf.append(b);
      }
      board.append(shelf,element('p','running-total','Prestados: '+s.removed.size+(level===0?' · En el estante: '+(s.a-s.removed.size):'')));
      if(level>0)board.append(inputBox(level===1?'¿Cuántos libros quedan en el estante?':'¿Cuántos libros más quedan en el estante que prestados?'));
    }
    if(game.id==='tren'){
      const choose=element('div','move-controls train-selector');
      for(let n=1;n<=(level===0?4:6);n++){
        const key='carga-'+n,b=button(String(n),()=>{s.batch=n;update(key);},{key,aria:'Elegir carga de '+n+' cajas'});b.setAttribute('aria-pressed',String(s.batch===n));choose.append(b);
      }
      board.append(element('p','running-total','Cajas por vagón'),choose);
      const train=element('div','bins many train');
      s.bins.forEach((n,i)=>{const panel=tilePanel('Vagón '+(i+1)+' · '+n,'caja',n),key='vagon-'+i;
        panel.append(button('Cargar',()=>{s.bins[i]=s.batch;update(key);},{key,aria:'Cargar vagón '+(i+1)+' con '+s.batch+' cajas'}));train.append(panel);});
      board.append(train);if(level===1)board.append(inputBox('¿Cuántas cajas lleva el tren?'));
    }
    if(game.id==='mesa'){
      const remaining=s.count*s.each-s.bins.reduce((a,b)=>a+b,0),row=element('div','bins many');
      board.append(element('p','running-total','Fresas por colocar: '+remaining));
      s.bins.forEach((n,i)=>{
        const name='Plato '+(i+1),panel=tilePanel(name+' · '+n,'fruta',n),changes=element('div','paired-controls');
        for(const delta of [-1,1]){const key='plato-'+i+'-'+delta;changes.append(button(delta>0?'+1':'−1',()=>{s.bins[i]+=delta;update(key);},{key,aria:(delta>0?'Añadir una fresa al ':'Quitar una fresa del ')+name,disabled:delta<0?n===0:remaining===0}));}
        panel.append(changes);row.append(panel);
      });
      board.append(row);if(level>0)board.append(inputBox('¿Cuántas fresas recibe cada plato?'));
    }
    if(game.id==='memoria'){
      const columns=element('div','ticket-columns'),orders=element('div'),trays=element('div');
      orders.append(element('h2','','Pedidos'));trays.append(element('h2','','Bandejas'));
      s.sequence.forEach(i=>{const matched=s.matched.has(i),b=button((matched?'Listo · ':'')+s.orders[i].text,()=>{s.chosen=i;update('pedido-'+i);announce('Pedido elegido. Toca su bandeja.');},{key:'pedido-'+i,disabled:matched});
        b.setAttribute('aria-pressed',String(s.chosen===i));if(matched)b.classList.add('matched');orders.append(b);});
      s.trays.forEach(i=>{
        const matched=s.matched.has(i),n=s.orders[i].result,b=button((matched?'Servida · ':'')+n+' panes',()=>serve(i),{key:'bandeja-'+i,disabled:matched});
        if(level===0)b.append(drawTokens(n,'pan'));if(matched)b.classList.add('matched');trays.append(b);
      });
      columns.append(orders,trays);board.append(columns,element('p','running-total','Pedidos servidos: '+s.matched.size+' de '+s.orders.length));
    }
    if(game.id==='saltos'){
      const goal=s.goals[s.stop],top=Math.max(s.start,...s.goals)+1,track=element('ol','number-track');track.setAttribute('aria-label','Calle numerada, desde 0 hasta '+top);
      for(let i=0;i<=top;i++){const cell=element('li',i===s.pos?'current':i===goal?'goal':'',String(i));if(i===s.pos)cell.setAttribute('aria-current','step');track.append(cell);}
      track.tabIndex=0;board.append(track,element('p','running-total','Estoy en la casa '+s.pos+' · Entrega en la '+goal));
      const active=track.querySelector('[aria-current]');track.scrollLeft=active.offsetLeft-(track.clientWidth-active.offsetWidth)/2;
      const controls=element('div','move-controls');
      s.steps.flatMap(n=>[-n,n]).forEach(delta=>{const key='salto-'+delta;controls.append(simple((delta>0?'+':'−')+Math.abs(delta),()=>{s.undo.push(s.pos);s.pos+=delta;update(key);},key,s.pos+delta<0||s.pos+delta>top));});
      controls.append(simple('Deshacer salto',()=>{s.pos=s.undo.pop();update('deshacer');},'deshacer',!s.undo.length));board.append(controls);
    }
    if(game.id==='mercado'){
      const receipt=element('div','receipt'),list=element('ul');
      s.items.forEach(([name,n,c])=>list.append(element('li','',name+' · '+(n===1?c+' fichas':n+' unidades a '+c+' fichas cada una'))));receipt.append(icon('moneda'),list);board.append(receipt);
      const controls=element('div','move-controls'),paid=s.paid.reduce((a,b)=>a+b,0);
      s.coins.forEach(n=>{const key='moneda-'+n,b=button('+'+n,()=>{s.paid.push(n);update(key);},{key,aria:'Poner moneda de '+n,disabled:paid>=s.price+Math.max(...s.coins)});b.classList.add('coin-button');b.prepend(icon('moneda'));controls.append(b);});
      controls.append(simple('Quitar última moneda',()=>{s.paid.pop();update('quitar');},'quitar',!s.paid.length));
      board.append(controls,element('p','running-total','En la caja: '+paid+' fichas'));
      if(s.paid.length)board.append(element('p','','Tus monedas: '+s.paid.join(' + ')));
    }
  }
  function serve(i){
    const s=session.state;
    if(s.chosen===null){announce('Elige primero uno de mis pedidos.');return;}
    const order=s.orders[s.chosen];
    if(i!==s.chosen){wrong('Miremos el pedido de nuevo. Prueba con '+order.expression+' y elige otra bandeja.');board.querySelector('[data-key="bandeja-'+i+'"]').focus();return;}
    s.matched.add(i);s.chosen=null;update();
    const message='¡Servido! '+order.expression+' = '+order.result+' panes.';
    if(s.matched.size===s.orders.length)ok(message+' Todos recibieron su pedido.');
    else{guide('logro');announce(message,true);sound();}
  }
  function answerIs(n){const answer=session.state.answer.trim();return /^\d+$/.test(answer)&&Number(answer)===n;}
  function checkAnswer(n,hint){if(answerIs(n))return true;wrong(hint);$('cantidad')?.focus();return false;}
  function verify(){
    if(!session||session.won)return;
    const {game,level,state:s}=session;
    if(beforePrediction()){
      if(!/^\d{1,3}$/.test(s.answer.trim())){wrong('Escribe el número que imaginas. Luego podrás probarlo.');$('cantidad').focus();return;}
      s.predicted=true;drawRound();announce('Ahora prueba tu idea. Puedes cambiar el número al final.');board.querySelector('button')?.focus();return;
    }
    switch(game.id){
      case 'canastas':
        if(s.aMoved!==s.a||s.bMoved!==s.b){wrong('Aún quedan fresas en las canastas pequeñas. Pásalas a la grande.');return;}
        if(checkAnswer(s.a+s.b,'Cuenta las fresas de la canasta grande. Puedes cambiar tu respuesta.'))ok('¡Cosecha lista! '+s.a+' + '+s.b+' = '+(s.a+s.b)+' fresas.');break;
      case 'biblioteca':{
        const left=s.a-s.b;
        if(s.removed.size!==s.b){wrong(s.removed.size<s.b?'Faltan libros por prestar. Toca otro que esté en el estante.':'Sobraron préstamos. Toca un libro tachado para devolverlo.');return;}
        if(level===1&&!checkAnswer(left,'Cuenta los libros sin tachar. Esos siguen en el estante.'))return;
        if(level===2&&!checkAnswer(left-s.b,'Compara los libros sin tachar con los tachados. Si hay igual cantidad, la diferencia es cero.'))return;
        ok(`¡Préstamo listo! ${s.a} − ${s.b} = ${left} libros disponibles.`+(level===2?` La diferencia es ${left} − ${s.b} = ${left-s.b}.`:''));break;
      }
      case 'tren':
        if(!s.bins.every(n=>n===s.each)){wrong(level===2?'Prueba otra carga. Todos los vagones deben llevar lo mismo y juntos deben sumar '+s.count*s.each+' cajas.':'Compara los vagones. Cada uno necesita '+s.each+' cajas. Puedes cambiar su carga.');return;}
        if(level===1&&!checkAnswer(s.each*s.count,'Suma las cajas de todos los vagones para encontrar el total.'))return;
        ok(`¡Tren listo! ${s.count} grupos de ${s.each} forman ${s.count} × ${s.each} = ${s.count*s.each} cajas.`);break;
      case 'mesa':
        if(!s.bins.every(n=>n===s.each)){wrong('Mira si sobran fresas o si un plato tiene más. Puedes quitar una con −1 y pasarla a otro plato.');return;}
        if(level>0&&!checkAnswer(s.each,'El reparto ya está completo. Cuenta las fresas de un solo plato y ajusta tu número.'))return;
        ok(`¡Reparto justo! ${s.each*s.count} ÷ ${s.count} = ${s.each} fresas por plato.`);break;
      case 'saltos':{
        const goal=s.goals[s.stop],origin=s.stop?s.goals[s.stop-1]:s.start;
        if(s.pos!==goal){wrong(s.pos<goal?'Tu entrega queda a la derecha. Prueba un salto con +.':'Tu entrega queda a la izquierda. Prueba un salto con −.');return;}
        const math=origin+(goal>=origin?' + ':' − ')+Math.abs(goal-origin)+' = '+goal;
        if(s.stop<s.goals.length-1){s.stop++;s.undo=[];update();announce('¡Primera carta entregada! '+math+'. Ahora ve a la casa '+s.goals[s.stop]+'.',true);sound();return;}
        ok('¡Carta entregada! '+math+'.');break;
      }
      case 'mercado':{
        const paid=s.paid.reduce((a,b)=>a+b,0);
        if(paid!==s.price){wrong(paid<s.price?'Aún falta para pagar. Revisa el recibo y prueba otra moneda.':'Te pasaste del precio. Quita una moneda y busca otra combinación.');return;}
        ok('¡Pago exacto! '+s.paid.join(' + ')+' = '+s.price+' fichas.');break;
      }
    }
  }
  function drawActions(){
    actions.textContent='';
    if(session.won){
      actions.append(button(session.round===2?'Ver mi logro':'Siguiente ronda',()=>{if(session.round===2)drawResult();else{session.round++;initRound();focusHeading();}},{kind:'primary',key:'next'}));return;
    }
    if(session.game.id!=='memoria')actions.append(button(beforePrediction()?'Probar mi idea':session.game.id==='saltos'?'Entregar carta':'Comprobar',verify,{kind:'primary',key:'comprobar'}));
    actions.append(button('Pedir una pista',()=>{session.help=true;drawBoard();guide('pista');announce(strategy());},{kind:'secondary',key:'pista'}));
  }
  function fillGuide(){
    const table=element('table','mat-table'),thead=table.createTHead(),row=thead.insertRow(),headers=['Juego y objetivo',...M.levels];
    headers.forEach(t=>{const th=element('th','',t);th.scope='col';row.append(th);});
    const tbody=table.createTBody();
    M.games.forEach(game=>{const r=tbody.insertRow(),th=element('th','');th.scope='row';th.append(element('strong','',game.name),element('p','',game.tag+' · '+game.goal));r.append(th);
      game.scale.forEach((entry,i)=>{const td=r.insertCell();td.textContent=entry;td.dataset.title=M.levels[i];});
    });
    $('matriz-docente').append(table);
  }
  $('principal').addEventListener('click',()=>data.profile&&!diagnosis?showLobby('juegos'):startDiagnostic());
  $('repetir').addEventListener('click',()=>startDiagnostic(true));
  $('volver-juegos').addEventListener('click',()=>{save();showLobby(session?session.game.id:'inicio');});
  $('audio-toggle').addEventListener('click',()=>{data.sound=!data.sound;save();updateSound();if(data.sound)sound();});
  for(const [id,target] of [['marca','inicio'],['nav-inicio','inicio'],['nav-juegos','juegos']])$(id).addEventListener('click',e=>{e.preventDefault();showLobby(target);});
  $('docente').addEventListener('click',()=>$('guia').showModal());
  fillGuide();updateSound();showLobby();
  if(new URLSearchParams(location.search).get('modo')==='diagnostico')startDiagnostic(true);
  else if(['#juegos','#misiones'].includes(location.hash))showLobby('juegos');
})();

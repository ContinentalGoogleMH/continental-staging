const KEY='continental.google.staging.v1'; const DKEY='continental.google.staging.draft.v1';
const DEFAULT_RULES=[[6,'2 trios'],[7,'1 trio + 1 run'],[8,'2 runs'],[9,'3 trios'],[10,'2 trios + 1 run'],[11,'1 trio + 2 runs'],[12,'3 runs']];
const uid=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');
let initialRaw=null,localBlocked=false;
function defaultRule(g){return {group:g,id:uid(),name:'Our rules',u:Date.now(),rounds:DEFAULT_RULES.map(([cards,need])=>({cards,need}))}}
function newGroup(name){return {id:uid(),name,members:[],score:{w:-10,m:-10}}}
function load(){try{const raw=localStorage.getItem(KEY);initialRaw=raw;const s=JSON.parse(raw);if(s&&s.v===30)return s}catch(e){}
 const g=newGroup('Our group');g.initial=true;return {v:30,lang:navigator.language.startsWith('es')?'es':'en',groups:[g],grp:g.id,players:[],rulesets:[defaultRule(g.id)],games:[],active:null,tab:'game',lb:'all',h2h:[null,null],open:null,updated:Date.now(),lastBackup:0};}
function persist(){try{if(localBlocked||localStorage.getItem(KEY)!==initialRaw)throw Error('another tab');const raw=JSON.stringify(S);localStorage.setItem(KEY,raw);initialRaw=raw;return true}catch(e){localBlocked=true;const b=document.getElementById('local-alert');if(b)b.hidden=false;return false}}
function save(){S.updated=Date.now();if(persist())try{SY.kick()}catch(e){}}
window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue!==initialRaw){localBlocked=true;const b=document.getElementById('local-alert');if(b)b.hidden=false}});
let S=load();
const LL=(en,es)=>S.lang==='es'?es:en;
const sameScore=n=>n===1?grp().score.w:grp().score.m*n;
const sg=n=>n>0?'+'+n:String(n).replace('-','\u2212');
const pv=v=>{const x=Math.round(+String(v).trim().replace('\u2212','-').replace(',','.'));return Number.isFinite(x)?Math.max(-1000000,Math.min(1000000,x)):0};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const grp=()=>S.groups.find(g=>g.id===S.grp)||S.groups[0];const GP=()=>S.players.filter(p=>grp().members.includes(p.id));const GG=()=>S.games.filter(g=>g.group===grp().id);
const pn=id=>(S.players.find(p=>p.id===id)||{name:'?'}).name;
const grules=()=>S.rulesets.filter(r=>r.group===S.grp);const rs=id=>S.rulesets.find(r=>r.id===id)||grules()[0];
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.className='on';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',2200)}
const total=(g,pid,upto)=>g.rounds.slice(0,upto??g.rounds.length).reduce((a,r)=>a+(+r[pid]||0),0);
const dealerIdx=(g,r)=>(g.players.indexOf(g.firstDealer)+r)%g.players.length;
function winners(g){const t=g.players.map(p=>total(g,p));const m=Math.min(...t);return g.players.filter((p,i)=>t[i]===m)}
const fmt=d=>new Date(d).toLocaleDateString(S.lang==='es'?'es-ES':'en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});

/* ---------- Spanish ---------- */
const ES={'Settings':'Ajustes','Groups':'Grupos','Each group has its own players, games and leaderboard. Sharing is manual: tap Share, send the code to the other phone and paste it there under Join. Scores do not update by themselves, so swap codes again after you play.':'Cada grupo tiene sus propios jugadores, partidas y clasificación. Compartir es manual: toca Compartir, envía el código al otro teléfono y pégalo allí en Unirse. Las puntuaciones no se actualizan solas, así que vuelve a intercambiar códigos después de jugar.','Selected':'Elegido','Use':'Usar','Share':'Compartir','New group name':'Nombre del nuevo grupo','Join a group someone shared with you':'Unirse a un grupo que te han compartido','Paste a group code here':'Pega aquí el código del grupo','Join group':'Unirse al grupo','A group code holds only that group\'s players and games. Nothing else from your phone, and no backup access.':'Un código de grupo contiene solo los jugadores y partidas de ese grupo. Nada más de tu teléfono y ningún acceso a copias de seguridad.','Our group':'Nuestro grupo','Group code copied. Send it to the other phone.':'Código copiado. Envíalo al otro teléfono.','Joined':'Unido','That is not a valid group code':'Ese código de grupo no es válido','Shared backup (Notion)':'Copia compartida (Notion)','The same shared backup My Day, Racket Rankings and Pocket CRM use. Saved once a day when you open the app. Restore only adds what is missing and never deletes anything.':'La misma copia compartida que usan My Day, Racket Rankings y Pocket CRM. Se guarda una vez al día al abrir la app. Restaurar solo añade lo que falta y nunca borra nada.','Pocket CRM address':'Dirección de Pocket CRM','Pocket CRM access token':'Token de acceso de Pocket CRM','Save':'Guardar','Back up now':'Copiar ahora','Restore':'Restaurar','Game':'Partida','Leaderboard':'Clasificación','History':'Historial','Players':'Jugadores','Needed this round':'Necesario esta ronda','Cards dealt':'Cartas repartidas','Dealer':'Reparte','First to play':'Empieza','Next round\'s dealer':'Reparte la próxima ronda','● = dealer this round':'● = reparte esta ronda','Total':'Total','went out · 0':'cerró · 0','Abandon this game':'Abandonar esta partida','New game':'Nueva partida','Set up once, then it runs itself':'Se configura una vez y luego va sola','Players, in seating order':'Jugadores, por orden en la mesa','Move players up or down to match where everyone sits. Dealing follows this order.':'Sube o baja a los jugadores según donde se sienta cada uno. El reparto sigue este orden.','Not playing this game. Tap to add.':'No juegan esta partida. Toca para añadir.','Add':'Añadir','Who deals round 1?':'¿Quién reparte la ronda 1?','Pick players first':'Elige primero los jugadores','Rules':'Reglas','⚠ Example values. Edit them under Players → Rules.':'⚠ Valores de ejemplo. Edítalos en Jugadores → Reglas.','Start game':'Empezar partida','Game over':'Fin de la partida','Winner':'Ganador','Winners':'Ganadores','Place':'Puesto','Player':'Jugador','Leaderboard change':'Cambio en la clasificación','Save to leaderboard':'Guardar en la clasificación','Undo last round':'Deshacer última ronda','Discard game':'Descartar partida','All saved games, permanently':'Todas las partidas guardadas, para siempre','All time':'Siempre','This year':'Este año','Last 5':'Últimas 5','Wins':'Victorias','1st':'1.º','2nd':'2.º','3rd':'3.º','Games':'Partidas','Win %':'% victorias','Points':'Puntos','Records':'Récords','Head to head':'Cara a cara','No saved games yet. Finish a game and tap “Save to leaderboard”.':'Aún no hay partidas guardadas. Termina una partida y toca “Guardar en la clasificación”.','Every saved game':'Todas las partidas guardadas','Nothing saved yet.':'Aún no hay nada guardado.','Tap a game to see or correct its rounds':'Toca una partida para ver o corregir sus rondas','Delete game':'Borrar partida','Players & rules':'Jugadores y reglas','Set once, used for every game':'Se configura una vez y vale para todas las partidas','None yet. Add players when you start a game.':'Ninguno aún. Añade jugadores al empezar una partida.','Remove':'Quitar','Renaming keeps past games. Players with saved games cannot be removed.':'Cambiar el nombre conserva las partidas pasadas. Los jugadores con partidas guardadas no se pueden quitar.','+ new':'+ nueva','⚠ Example values, not your house rules. Edit any row; they become yours.':'⚠ Valores de ejemplo, no vuestras reglas. Edita cualquier fila y pasan a ser las vuestras.','Cards':'Cartas','Needed':'Necesario','+ Round':'+ Ronda','Delete rule set':'Borrar reglas','A game keeps using the rule set it started with.':'Cada partida sigue con las reglas con las que empezó.','Backup':'Copia de seguridad','Copy backup':'Copiar copia de seguridad','Restore from pasted backup':'Restaurar desde la copia pegada','Language':'Idioma','Our rules':'Nuestras reglas','New rules':'Reglas nuevas','2 trios':'2 tríos','1 trio + 1 run':'1 trío + 1 escalera','2 runs':'2 escaleras','3 trios':'3 tríos','2 trios + 1 run':'2 tríos + 1 escalera','1 trio + 2 runs':'1 trío + 2 escaleras','3 runs':'3 escaleras',
 'Saved to leaderboard':'Guardado en la clasificación','Has saved games, cannot remove':'Tiene partidas guardadas, no se puede quitar','Used by saved games':'Lo usan partidas guardadas','Used by saved games or last round':'Lo usan partidas guardadas o es la última ronda','Backup copied':'Copia copiada','Select all and copy':'Selecciona todo y copia','Restored':'Restaurado','That is not a valid backup':'Esa copia no es válida','Updated':'Actualizado','Discard this game? It will not be saved to the leaderboard.':'¿Descartar esta partida? No se guardará en la clasificación.','Delete this game and remove it from the leaderboard?':'¿Borrar esta partida y quitarla de la clasificación?','Replace everything on this phone with the backup?':'¿Sustituir todo lo de este teléfono por la copia?','New player name':'Nombre del nuevo jugador','Paste a backup here to restore':'Pega aquí una copia para restaurar'};
const MON=1;
const RX=[
 [/^Round (\d+) of (\d+)$/,(m,a,b)=>`Ronda ${a} de ${b}`],
 [/^(.*) · lowest score wins · (.*)$/,(m,a,b)=>`${ES[a]||a} · gana la puntuación más baja · ${b}`],
 [/^Round (\d+) · enter hand scores$/,(m,a)=>`Ronda ${a} · puntos de la mano`],
 [/^Save last round → finish game$/,()=>'Guardar última ronda → terminar partida'],
 [/^Save round (\d+) → start round (\d+)$/,(m,a,b)=>`Guardar ronda ${a} → empezar ronda ${b}`],
 [/^Undo round (\d+)$/,(m,a)=>`Deshacer ronda ${a}`],
 [/^(\d+) rounds · (.*)$/,(m,a,b)=>`${a} rondas · ${b}`],
 [/^total (\d+)$/,(m,a)=>`total ${a}`],
 [/^(.*) · (\d+) → (\d+) wins, (\d+)% → (\d+)%$/,(m,n,a,b,c,d)=>`${n} · ${a} → ${b} ${b==1?'victoria':'victorias'}, ${c}% → ${d}%`],
 [/^(\d+) saved games? · (since the first one)?$/,(m,a,b)=>`${a} partida${a==1?'':'s'} guardada${a==1?'':'s'}${b?' · desde la primera':''}`],
 [/^Lowest game total · (.*)$/,(m,a)=>`Total más bajo en una partida · ${a}`],
 [/^Current streak · (.*), (\d+) wins?$/,(m,a,b)=>`Racha actual · ${a}, ${b} victoria${b==1?'':'s'}`],
 [/^Average per round · (.*)$/,(m,a)=>`Media por ronda · ${a}`],
 [/^over (\d+) shared games \(lower total wins\)$/,(m,a)=>`en ${a} partidas compartidas (gana el total más bajo)`],
 [/^(.*) won$/,(m,a)=>`ganó ${a}`],
 [/^Rules: (.*)\. Edits recalculate the leaderboard\.$/,(m,a)=>`Reglas: ${ES[a]||a}. Los cambios recalculan la clasificación.`],
 [/^(?:Last copied (.*)|Never backed up\.) Copy it to Notes or send it to yourself, and paste it here on a new phone\. A copy includes group keys, so keep it private\.$/,(m,a)=>`${a?'Última copia: '+a+'.':'Sin copia de seguridad.'} Cópiala en Notas o envíatela, y pégala aquí en un teléfono nuevo. Una copia incluye las claves del grupo: mantenla privada.`]
];
const T=s=>S.lang==='es'&&ES[s]||s;
function tx(t){const k=t.trim();if(!k)return t;const lead=t.match(/^\s*/)[0],tail=t.match(/\s*$/)[0];
 let r=ES[k];if(r===undefined)for(const [re,f] of RX){const m=k.match(re);if(m){r=f(...m);break}}return r===undefined?t:lead+r+tail}
function i18n(h){return h.replace(/>([^<>]+)</g,(m,t)=>'>'+tx(t.replace(/&amp;/g,'&').replace(/&amp;/g,'&')).replace(/&(?!amp;)/g,'&amp;')+'<').replace(/value="(Our rules|New rules|[123] (?:trios?|runs?)(?: \+ [12] (?:trio|runs?))?)"/g,(m,t)=>`value="${ES[t]||t}"`).replace(/placeholder="([^"]+)"/g,(m,t)=>`placeholder="${T(t)}"`)}
const has=(o,k)=>Object.hasOwn(o,k), list=(xs)=>Object.fromEntries(xs.map(x=>[x.id,x]));
const canonical=(x)=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
const equal=(a,b)=>canonical(a)===canonical(b);
const chars=/^[a-f0-9]{24}$/;
function docFor(g){const games=S.games.filter(x=>x.group===g.id), ids=new Set(g.members);games.forEach(x=>x.players.forEach(id=>ids.add(id)));
 return JSON.parse(JSON.stringify({v:3,name:g.name,score:g.score,members:[...g.members].sort(),players:list(S.players.filter(x=>ids.has(x.id))),rules:list(S.rulesets.filter(x=>x.group===g.id)),games:list(games)}))}
function validate(d,gid){
 const m=x=>x&&typeof x==='object'&&!Array.isArray(x), str=(x,n)=>typeof x==='string'&&x.length<=n, n=x=>Number.isSafeInteger(x), ids=x=>Array.isArray(x)&&x.every(i=>chars.test(i))&&x.length===new Set(x).size;
 const check=(s,f)=>m(s)&&Object.entries(s).every(([k,v])=>chars.test(k)&&m(v)&&v.id===k&&f(v));
 if(!m(d)||d.v!==3||!str(d.name,100)||!m(d.score)||!n(d.score.w)||!n(d.score.m)||!ids(d.members)||!check(d.players,p=>str(p.name,100)&&n(p.u))||!d.members.every(i=>has(d.players,i))||!check(d.rules,r=>r.group===gid&&str(r.name,100)&&n(r.u)&&Array.isArray(r.rounds)&&r.rounds.length>0&&r.rounds.length<=50&&r.rounds.every(x=>m(x)&&(n(x.cards)||x.cards==='')&&str(x.need,250)))||Object.keys(d.rules).length===0||!check(d.games,x=>x.group===gid&&n(x.u)&&n(x.date)&&typeof x.done==='boolean'&&typeof x.over==='boolean'&&ids(x.players)&&x.players.length>=2&&x.players.includes(x.firstDealer)&&x.players.every(i=>has(d.players,i))&&has(d.rules,x.ruleset)&&Array.isArray(x.rounds)&&x.rounds.length<=50&&x.rounds.every(r=>m(r)&&x.players.every(i=>n(r[i]))&&Object.keys(r).every(k=>x.players.includes(k)||k==='_w'&&x.players.includes(r[k])||k==='_s'&&typeof r[k]==='boolean'))))throw Object.assign(new Error('invalid-document'),{code:'invalid-document'});
 return d;
}
function merge3(base,local,remote){
 const conflict=[]; const pick=(b,l,r,k)=>{if(equal(l,r)||equal(b,r))return l;if(equal(b,l))return r;conflict.push(k);return l};
 const map=(b,l,r,label)=>Object.fromEntries([...new Set([...Object.keys(b),...Object.keys(l),...Object.keys(r)])].map(k=>[k,pick(b[k],l[k],r[k],label+':'+k)]).filter(([,v])=>v!==undefined));
 const bm=list(base.members.map(id=>({id}))),lm=list(local.members.map(id=>({id}))),rm=list(remote.members.map(id=>({id})));
 const data={v:3,name:pick(base.name,local.name,remote.name,'name'),score:{w:pick(base.score.w,local.score.w,remote.score.w,'score:w'),m:pick(base.score.m,local.score.m,remote.score.m,'score:m')},members:Object.keys(map(bm,lm,rm,'members')).sort(),players:map(base.players,local.players,remote.players,'players'),rules:map(base.rules,local.rules,remote.rules,'rules'),games:map(base.games,local.games,remote.games,'games')};
 return {conflict,data};
}
function applyGroup(id,d){validate(d,id);
 d=structuredClone(d);let g=S.groups.find(x=>x.id===id);const owned=new Set(g?Object.keys(docFor(g).players):[]);
 const other=S.players.filter(p=>!owned.has(p.id));if(other.some(p=>has(d.players,p.id))||S.games.some(x=>x.group!==id&&has(d.games,x.id))||S.rulesets.some(x=>x.group!==id&&has(d.rules,x.id)))throw Error('cross-group-id');
 if(!g){g={id};S.groups.push(g)} S.players=other;
 g.name=d.name;g.score=d.score;g.members=d.members;
 S.players.push(...Object.values(d.players));S.rulesets=[...S.rulesets.filter(x=>x.group!==id),...Object.values(d.rules)];S.games=[...S.games.filter(x=>x.group!==id),...Object.values(d.games)];
 if(S.active&&!S.games.some(x=>x.id===S.active))S.active=null;if(S.open&&!S.games.some(x=>x.id===S.open))S.open=null;
 if(S.grp===id){S.editRules=null;S.setup=null}return g;
}
const SY=(()=>{
 const st={}, P=window.continentalProvider;let busy=null,timer=null,inv=null,CH=false,watching=null,unwatch=null,retry=null,wait=2400;
 const typing=()=>!!EDM||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')||[...document.querySelectorAll('[data-in],input[name=w]:checked')].some(e=>e.type==='radio'||e.value!=='');
 const synced=()=>S.groups.filter(g=>g.sync);
 const ident=g=>g.cloudId||g.id;
 function commit(g,v,body){g.sync.base=structuredClone(v.body);g.sync.rev=v.rev;g.sync.epoch=v.epoch;g.sync.at=Date.now();g.sync.mine=v.mine;delete g.sync.conflict;if(body&&!equal(docFor(g),body)){applyGroup(g.id,body);CH=true}st[g.id]='ok';persist()}
 async function one(g){
  if(typing()||localBlocked)return;
  let s=g.sync;
  for(let i=0;i<3;i++){
   const r=await P.pull(ident(g));if(g.sync!==s||typing()||localBlocked)return;
   validate(r.body,g.id);const l=docFor(g);validate(l,g.id);s.mine=r.mine;
   if(equal(l,r.body)){commit(g,r);return}
   const m=merge3(s.base,l,r.body);
   try{if(!m.conflict.length)validate(m.data,g.id)}catch(e){m.conflict.push('linked changes')}
   if(m.conflict.length){s.conflict={keys:m.conflict,rev:r.rev};st[g.id]='conflict';persist();CH=true;return}
   if(equal(m.data,r.body)){commit(g,r,m.data);return}
   const p=await P.push(ident(g),r.rev,m.data);if(g.sync!==s||localBlocked)return;if(p.stale)continue;
   if(!equal(l,docFor(g))||typing()){s.base=structuredClone(p.body);s.rev=p.rev;s.epoch=p.epoch;persist();kick();return}
   commit(g,p,m.data);return
  }
  st[g.id]='err';
 }
 const fmtT=t=>new Date(t).toLocaleTimeString(S.lang==='es'?'es-ES':'en-GB',{hour:'2-digit',minute:'2-digit'});
 function run(){clearTimeout(retry);if(busy)return busy;if(!synced().length||typing()||localBlocked)return Promise.resolve();CH=false;
  busy=(async()=>{for(const g of synced())try{await one(g)}catch(e){st[g.id]=!navigator.onLine||e.code==='offline'?'offline':e.code==='permission-denied'?'key':e.code==='capacity'?'capacity':e.code==='not-configured'?'disabled':'err'}
   if(CH&&!REV&&!typing())render();else paintLine();
   if(navigator.onLine&&!document.hidden&&synced().some(g=>st[g.id]==='err')){retry=setTimeout(run,wait);wait=Math.min(24000,wait*2)}else wait=2400;})().finally(()=>{busy=null});return busy}
 function monitor(){const g=grp(), id=!document.hidden&&navigator.onLine&&!localBlocked&&g.sync?ident(g):null;if(id===watching)return;
  watching=id;unwatch?.();unwatch=null;if(id)P.watch(id,(rev,epoch)=>{if(watching===id&&(rev===null||g.sync.rev!==rev||g.sync.epoch!==epoch))kick()}).then(stop=>{if(id===watching)unwatch=stop;else stop()}).catch(()=>{if(id===watching)watching=null});}
 function kick(){clearTimeout(timer);if(synced().length)timer=setTimeout(run,900);monitor()}
 function lineOf(g){const x=st[g.id];if(!g.sync)return '';
  if(g.sync.conflict)return LL('Two phones changed the same item. Sync is paused. Both versions are kept.','Dos teléfonos cambiaron el mismo dato. Sincronización en pausa. Se conservan ambas versiones.');
  if(x==='offline')return LL('Offline. Changes stay on this phone.','Sin conexión. Los cambios se quedan en este teléfono.');
  if(x==='key')return LL('This phone no longer has access. Your local games are still here.','Este teléfono ya no tiene acceso. Tus partidas siguen aquí.');
  if(x==='capacity')return LL('Group is too large to sync. All games stay on this phone.','El grupo es demasiado grande para sincronizar. Las partidas siguen en este teléfono.');
  if(x==='err'||x==='disabled')return LL('Not synced. Your scores stay here. Tap Sync now to retry.','No sincronizado. Los puntos se quedan aquí. Pulsa Sincronizar ahora para reintentar.');
  return g.sync.at?LL('Synced at ','Sincronizado a las ')+fmtT(g.sync.at):LL('Syncing…','Sincronizando…')}
 function top(){const g=grp();return g.sync?`<button class="mu sync-status" type="button" data-act="syncnow" id="syl" title="${LL('Sync now','Sincronizar ahora')}">${esc(lineOf(g))}</button>`:''}
 function paintLine(){const e=document.getElementById('syl'),c=document.getElementById('syc');if(e)e.textContent=lineOf(grp());if(c)c.textContent=lineOf(grp())}
 async function enable(g){if(g.sync)return;g.cloudId ||= P.random();if(!persist())throw Error('storage');const d=docFor(g);validate(d,g.id);const r=await P.create(ident(g),d);validate(r.body,g.id);g.sync={base:structuredClone(r.body),rev:r.rev,epoch:r.epoch,at:Date.now(),mine:r.mine};st[g.id]='ok';save()}
 async function invite(g){const r=await P.invite(ident(g));inv={g:g.id,...r};return inv}
 async function join(code){const r=await P.join(code.trim());const id=Object.values(r.body.rules||{})[0]?.group;if(!chars.test(id||''))throw Error('bad-group');validate(r.body,id);
  let g=S.groups.find(x=>x.id===id);if(g){if(g.cloudId!==r.gid)throw Error('group-mismatch');if(g.sync){g.sync.mine=r.mine;S.grp=id;save();return g}throw Error('local-group-already-exists')}
  const g0=grp();g=applyGroup(id,r.body);if(g0.initial&&g0.name==='Our group'&&!g0.cloudId&&!g0.members.length&&!S.games.some(x=>x.group===g0.id)&&S.rulesets.filter(x=>x.group===g0.id).length===1&&g0.score.w===-10&&g0.score.m===-10&&!S.rulesets.some(r=>r.group===g0.id&&r.edited)){S.groups=S.groups.filter(x=>x!==g0);S.rulesets=S.rulesets.filter(x=>x.group!==g0.id)}
  g.cloudId=r.gid;g.sync={base:structuredClone(r.body),rev:r.rev,epoch:r.epoch,at:Date.now(),mine:r.mine};S.grp=id;S.active=null;S.setup=null;S.open=null;S.editRules=null;st[id]='ok';save();return g}
 async function rotate(g){await P.rotate(ident(g));inv=null}
 async function review(g){const r=await P.pull(ident(g));validate(r.body,g.id);const l=docFor(g);return {r,l}}
 function accept(g,v){if(!equal(docFor(g),v.l)||localBlocked)throw Error('changed');localStorage.setItem(KEY+'.held.'+g.id+'.'+Date.now(),JSON.stringify(v.l));commit(g,v.r,v.r.body)}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick();else monitor()});document.addEventListener('focusout',()=>{if(synced().length)setTimeout(kick,0)});window.addEventListener('online',()=>{clearTimeout(retry);wait=2400;setTimeout(()=>P.reconnect().catch(()=>{}).finally(kick),500)});window.addEventListener('offline',()=>{for(const g of synced())st[g.id]='offline';monitor();paintLine()});setInterval(()=>{if(!document.hidden&&navigator.onLine)run()},120000);
 return {run,kick,monitor,enable,invite,join,rotate,review,accept,lineOf,top,st,fmtT,get inv(){return inv}};
})();

let REV=null;
/* ---------- views ---------- */
function render(){
 document.getElementById('local-alert').hidden=!localBlocked;
 document.getElementById('nav').innerHTML=[['game','Game'],['lb','Leaderboard'],['hist','History'],['more','Settings']].map(([k,l])=>`<button class="${S.tab===k?'on':''}" data-act="tab" data-v="${k}">${l}</button>`).join('');
 let v=({game:vGame,lb:vLb,hist:vHist,more:vMore}[S.tab])();if(S.lang==='es')v=i18n(v);document.getElementById('app').innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">${SY.top()||'<span></span>'}<span class="rcmark">Continental Staging</span><button class="btn sm" data-act="lang">${S.lang==='es'?'EN · English':'ES · Español'}</button></div>`+v;
 document.getElementById('rev')&&document.getElementById('rev').remove();if(REV)document.body.insertAdjacentHTML('beforeend',revHtml());
 if(S.lang==='es')document.getElementById('nav').innerHTML=i18n(document.getElementById('nav').innerHTML);document.documentElement.lang=S.lang==='es'?'es':'en';try{draftRestore()}catch(e){}}

function cardSvg(x,rot,r,suit,col){return `<g transform="translate(${x} 0) rotate(${rot} 0 150)"><rect x="-36" y="20" width="72" height="104" rx="9" fill="#fffaf0" stroke="#b8923e" stroke-width="2"/><text x="-29" y="42" font-size="19" font-weight="700" fill="${col}" font-family="Georgia,serif">${r}</text><text x="-29" y="60" font-size="17" fill="${col}">${suit}</text><text x="0" y="90" text-anchor="middle" font-size="42" fill="${col}">${suit}</text></g>`}
function revHtml(){const R=REV,sp='<span style="color:#e6c77a;font-size:'; 
 const cards=cardSvg(-64,-22,'K','\u2660','#1c1c1c')+cardSvg(64,22,'Q','\u2666','#b3202a')+cardSvg(0,0,'A','\u2665','#b3202a');
 const rows=R.rows.map(([n,r,t,w])=>`<div style="display:flex;justify-content:space-between;margin-top:4px"><span>${esc(n)}</span>${w?'<b>':'<span>'}${sg(r)} · ${t}${w?'</b>':'</span>'}</div>`).join('');
 return `<div id="rev" style="position:fixed;inset:0;z-index:50;overflow:auto;background:radial-gradient(circle at 50% 35%,#35725a 0,#17382a 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fbf0d4;text-align:center;padding:24px;font-family:Georgia,serif">
<svg width="300" height="170" viewBox="-150 0 300 170" style="overflow:visible;flex:none">${cards}</svg>
<div style="color:#e6c77a;font-size:13px;overflow-wrap:anywhere;font-size:18px;letter-spacing:0;margin-top:10px">${LL('GAME OVER','FIN DE LA PARTIDA')}</div>
<div style="font-size:38px;margin:6px 0 2px">${esc(R.name)}</div><div style="font-size:18px;color:#f1dba6">${R.multi?LL('won the game','ganaron la partida'):LL('won the game','ganó la partida')}</div>
<div style="margin-top:22px;width:100%;max-width:300px;font-family:-apple-system,Segoe UI,sans-serif;font-size:15px;background:rgba(255,250,240,.1);border:1px solid rgba(230,199,122,.5);border-radius:14px;padding:10px 14px">${rows}</div>
<button class="btn" data-act="closerev" style="margin-top:20px;background:#e6c77a;color:#17382a;border:0;padding:12px 34px;flex:none">${LL('See results','Ver resultados')}</button>
<div style="position:absolute;top:60px;left:40px;color:#e6c77a;font-size:20px">\u2726</div><div style="position:absolute;top:110px;right:46px;color:#e6c77a;font-size:14px">\u2726</div><div style="position:absolute;top:210px;left:30px;color:#e6c77a;font-size:12px">\u2726</div><div style="position:absolute;top:170px;right:30px;color:#e6c77a;font-size:22px">\u2726</div></div>`}
function vGame(){
 const g=S.games.find(x=>x.id===S.active);
 if(!g)return vSetup();
 const rules=rs(g.ruleset).rounds, n=rules.length, cur=g.rounds.length;
 if(g.over)return vOver(g);
 const rule=rules[cur]||{cards:'',need:''}, di=dealerIdx(g,cur), L=g.players.length;
 const head=g.rounds.map((_,i)=>`<th>R${i+1}</th>`).join('');
 const mn=Math.min(...g.players.map(q=>total(g,q)));
 const rows=g.players.map((p,i)=>`<tr><td><b>${esc(pn(p))}</b> ${i===di?'<span class="dl">●</span>':''}</td>${g.rounds.map((r,ri)=>edCell(g,ri,p,r)).join('')}<td class="${total(g,p)===mn&&cur?'lead':''}">${total(g,p)}</td></tr>`).join('');
 const inputs=g.players.map(p=>`<div class="prow"><label style="display:flex;gap:10px;align-items:center;flex:1"><input type="radio" name="w" data-win="${p}" style="width:22px;height:22px"><span><b>${esc(pn(p))}</b> ${p===g.players[di]?'<span class="dl">●</span>':''}<span class="mu" style="display:block;font-size:12px">total ${total(g,p)}</span></span></label><span class="tag" id="wt_${p}" style="display:none">${LL('won','ganó')}</span><input class="n" inputmode="numeric" autocomplete="off" autocapitalize="off" data-in="${p}" id="in_${p}" placeholder="0"></div><div id="sm_${p}" style="display:none;margin:2px 0 6px 32px"><label class="mu" style="display:flex;gap:8px;align-items:center"><input type="checkbox" data-same="${p}" id="sc_${p}" style="width:18px;height:18px">${LL('Laid down and closed in the same turn','Se bajó y cerró en el mismo turno')} (${cur===0?sg(grp().score.w):sg(grp().score.m).replace('+','')+' \u00d7 '+LL('round','ronda')+' '+(cur+1)+' = '+sg(sameScore(cur+1))})</label></div>`).join('');
 return `<div class="rhead"><div><div class="mu">Round ${cur+1} of ${n}</div><div class="big" style="margin:0">${esc(rule.need)}</div></div><div style="text-align:right"><div class="mu">${LL('Cards','Cartas')}</div><div class="big" style="margin:0">${esc(rule.cards)}</div></div></div>
 <div class="mu" style="margin:6px 4px 10px">${LL('Dealer','Reparte')} <b class="dl">${esc(pn(g.players[di]))}</b> · ${esc(pn(g.players[(di+1)%L]))} ${LL('plays first','empieza')}</div>
 <div class="card"><b>${LL('Who won?','¿Quién ganó?')}</b><div class="mu" style="margin:2px 0 4px">${LL('Tap who won. You can edit any number.','Toca quién ganó. Puedes editar cualquier número.')}</div>${inputs}</div>
 ${cur?`<details class="card" open><summary><b>${LL('Scoreboard','Marcador')}</b> <span class="mu">${LL('after round','tras la ronda')} ${cur}</span></summary><div class="sc"><table><tr><th></th>${head}<th>Total</th></tr>${rows}</table></div>${edCtl(g)}<div class="mu" style="margin-top:6px">${esc(T(rs(g.ruleset).name))}</div></details>`:`<div class="mu" style="margin:0 4px 10px">${esc(T(rs(g.ruleset).name))}</div>`}
 <div class="row gbtns">${cur?`<button class="btn sm" data-act="undoround">Undo round ${cur}</button>`:'<span></span>'}<button class="btn sm danger" data-act="abandon">Abandon this game</button></div>
 <div class="savebar"><button class="btn go wide" data-act="saveround" style="margin:0">${cur+1>=n?'Save last round → finish game':'Save round '+(cur+1)+' → start round '+(cur+2)}</button></div>`}
function fmtDate(g){return fmt(g.date)}
function gbar(){if(S.groups.length<2)return '';return `<div style="margin:0 0 6px">${S.groups.map(g=>`<span class="chip ${g.id===S.grp?'on':''}" data-act="grp" data-g="${g.id}">${esc(g.name)}</span>`).join('')}</div>`}
function vSetup0(){
 const sel=S.setup||(S.setup={sel:GP().map(p=>p.id),dealer:null,rules:grules()[0].id});
 sel.sel=sel.sel.filter(id=>GP().some(p=>p.id===id));
 if(!sel.sel.includes(sel.dealer))sel.dealer=sel.sel[0]||null;
 const open=S.games.filter(x=>x.group===grp().id&&!x.done&&x.id!==S.active);
 return `${gbar()}${open.map(x=>`<div class="card row"><div><b>${LL('Game in progress','Partida en curso')}</b><div class="mu">${esc(fmtDate(x))} · ${LL('round','ronda')} ${x.rounds.length+1}</div></div><button class="btn go sm" data-act="resume" data-g="${x.id}">${LL('Open','Abrir')}</button></div>`).join('')}<h1>New game</h1><p class="sub">Set up once, then it runs itself</p>${rematchCard()}
 <div class="card"><b>Players, in seating order</b><div class="mu">Move players up or down to match where everyone sits. Dealing follows this order.</div>
 ${sel.sel.map((id,i)=>`<div class="row" style="margin-top:8px"><span><b>${i+1}.</b> ${esc(pn(id))}</span><span style="display:flex;gap:6px"><button class="btn sm" data-act="mvp" data-p="${id}" data-d="-1" aria-label="${LL('Move up','Subir')}" ${i===0?'disabled style="opacity:.35"':''}>\u25B2</button><button class="btn sm" data-act="mvp" data-p="${id}" data-d="1" aria-label="${LL('Move down','Bajar')}" ${i===sel.sel.length-1?'disabled style="opacity:.35"':''}>\u25BC</button><button class="btn sm" data-act="selp" data-p="${id}" aria-label="${LL('Not playing','No juega')}">\u2715</button></span></div>`).join('')}
 <div class="mu" style="margin-top:10px">Not playing this game. Tap to add.</div>
 <div>${GP().filter(p=>!sel.sel.includes(p.id)).map(p=>`<span class="chip" data-act="selp" data-p="${p.id}">+ ${esc(p.name)}</span>`).join('')||'<span class="mu">-</span>'}</div>
 <div style="display:flex;gap:6px;margin-top:10px"><input id="newp" placeholder="New player name"><button class="btn" data-act="addp">Add</button></div></div>
 <div class="card"><b>Who deals round 1?</b><div>${sel.sel.map(id=>`<span class="chip ${sel.dealer===id?'on':''}" data-act="seld" data-p="${id}">${esc(pn(id))}</span>`).join('')||'<span class="mu">Pick players first</span>'}</div></div>
 <div class="card"><b>Rules</b><div>${grules().map(r=>`<span class="chip ${sel.rules===r.id?'on':''}" data-act="selr" data-r="${r.id}">${esc(r.name)}</span>`).join('')}</div>${rs(sel.rules).placeholder?'<div class="mu" style="margin-top:6px">⚠ Example values. Edit them under Players → Rules.</div>':''}</div>
 <button class="btn go wide" data-act="start" ${sel.sel.length<2?'disabled':''}>Start game</button>`}
function vOver(g){
 const w=winners(g), rows=g.players.map(p=>[p,total(g,p)]).sort((a,b)=>a[1]-b[1]);
 return `<h1>Game over</h1><p class="sub">${g.rounds.length} rounds · ${esc(fmtDate(g))}</p>
 <div class="card" style="text-align:center"><div class="mu">Winner${w.length>1?'s':''}</div><div style="font-size:28px;font-weight:800;color:var(--ac)">${esc(w.map(pn).join(' & '))}</div><div class="mu">total ${total(g,w[0])}</div></div>
 <div class="card"><table><tr><th>Place</th><th>Player</th><th>Total</th></tr>${rows.map(([p,t],i)=>`<tr><td>${1+rows.filter(x=>x[1]<t).length}</td><td>${esc(pn(p))}</td><td class="${t===rows[0][1]?'lead':''}">${t}</td></tr>`).join('')}</table></div>
 <div class="card"><b>Leaderboard change</b>${g.players.map(p=>{const a=stats(GG().filter(x=>x.done&&x.id!==g.id))[p]||{w:0,g:0},b=a.w+(w.includes(p)?1:0),c=a.g+1;return `<div class="mu" style="margin-top:4px">${esc(pn(p))} · ${a.w} → ${b} wins, ${a.g?Math.round(a.w/a.g*100):0}% → ${Math.round(b/c*100)}%</div>`}).join('')}</div>
 <button class="btn go wide" data-act="finish">Save to leaderboard</button><button class="btn wide" data-act="finishagain">${LL('Save and play again','Guardar y jugar otra vez')}</button><button class="btn wide" data-act="undoround">Undo last round</button><button class="btn wide danger" data-act="abandon">Discard game</button>`}
function stats(games){const o={};for(const g of games){const w=winners(g);for(const p of g.players){const s=o[p]||(o[p]={w:0,g:0,pts:0,r:0,best:null});s.g++;if(w.includes(p))s.w++;{const t0=total(g,p);const pl=1+g.players.filter(q=>total(g,q)<t0).length;s.p=s.p||[0,0,0];if(pl<=3)s.p[pl-1]++}const t=total(g,p);s.pts+=t;s.r+=g.rounds.length;if(s.best===null||t<s.best)s.best=t}}return o}
function lbGames(){let a=GG().filter(g=>g.done).sort((x,y)=>x.date-y.date);if(S.lb==='year')a=a.filter(g=>new Date(g.date).getFullYear()===new Date().getFullYear());if(S.lb==='5')a=a.slice(-5);return a}
function vLb(){
 const gs=lbGames(),st=stats(gs),ids=Object.keys(st).sort((a,b)=>st[b].w/st[b].g-st[a].w/st[a].g||st[b].w-st[a].w);
 const chips=[['all','All time'],['year','This year'],['5','Last 5']].map(([k,l])=>`<span class="chip ${S.lb===k?'on':''}" data-act="lbf" data-v="${k}">${l}</span>`).join('');
 if(!ids.length)return `${gbar()}<h1>Leaderboard</h1><p class="sub">All saved games, permanently</p><div class="card">${chips}<p class="mu">No saved games yet. Finish a game and tap “Save to leaderboard”.</p></div>`;
 // streak
 let streak=null;{const all=GG().filter(g=>g.done).sort((a,b)=>b.date-a.date);if(all.length){const w0=winners(all[0]);const sc={};for(const p of w0){let c=0;for(const g of all){if(winners(g).includes(p))c++;else break}sc[p]=c}const b=Object.entries(sc).sort((a,b)=>b[1]-a[1])[0];streak=b}}
 let low=null,mostR=null;for(const g of gs){for(const p of g.players){const t=total(g,p);if(!low||t<low.t)low={p,t}}}
 const h=S.h2h;const opts=sel=>`<select data-sel="${sel}"><option value="">—</option>${GP().map(p=>`<option value="${p.id}" ${h[sel]===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select>`;
 let h2='';if(h[0]&&h[1]&&h[0]!==h[1]){const sh=gs.filter(g=>g.players.includes(h[0])&&g.players.includes(h[1]));let a=0,b=0;for(const g of sh){const ta=total(g,h[0]),tb=total(g,h[1]);if(ta<tb)a++;else if(tb<ta)b++}h2=`<div style="margin-top:8px"><b>${esc(pn(h[0]))} ${a} – ${b} ${esc(pn(h[1]))}</b> <span class="mu">over ${sh.length} shared games (lower total wins)</span></div>`}
 return `${gbar()}<h1>Leaderboard</h1><p class="sub">${gs.length} saved game${gs.length>1?'s':''} · ${S.lb==='all'?'since the first one':''}</p>
 <div class="card">${chips}<table style="margin-top:8px"><tr><th>#</th><th>Player</th><th>1st</th><th>2nd</th><th>3rd</th><th>Games</th><th>Win %</th><th>Points</th></tr>${ids.map((p,i)=>`<tr><td class="${i?'':'lead'}">${i+1}</td><td><b>${esc(pn(p))}</b></td><td class="${i?'':'lead'}">${st[p].p[0]}</td><td>${st[p].p[1]}</td><td>${st[p].p[2]}</td><td>${st[p].g}</td><td class="${i?'':'lead'}">${Math.round(st[p].w/st[p].g*100)}%</td><td>${sg(st[p].pts).replace('+','')}</td></tr>`).join('')}</table></div>
 <div class="card"><b>Records</b><div class="mu" style="margin-top:6px;line-height:1.7">${low?`Lowest game total · ${esc(pn(low.p))}, ${low.t}<br>`:''}${streak&&streak[1]>0?`Current streak · ${esc(pn(streak[0]))}, ${streak[1]} win${streak[1]>1?'s':''}<br>`:''}${ids.map(p=>`Average per round · ${esc(pn(p))} ${(st[p].pts/st[p].r).toFixed(1)}`).join('<br>')}</div></div>
 <div class="card"><b>Head to head</b><div class="row" style="margin-top:6px;gap:6px">${opts(0)}${opts(1)}</div>${h2}</div>`}
function vHist(){
 const gs=GG().filter(g=>g.done).sort((a,b)=>b.date-a.date);
 if(!gs.length)return `${gbar()}<h1>History</h1><p class="sub">Every saved game</p><div class="card mu">Nothing saved yet.</div>`;
 return gbar()+`<h1>History</h1><p class="sub">Tap a game to see or correct its rounds</p>`+gs.map(g=>{
  const w=winners(g),o=S.open===g.id;
  let body='';if(o){body=`<div class="mu" style="margin-top:8px">${LL('Swipe the table for every round and the totals.','Desliza la tabla para ver todas las rondas y los totales.')}</div><div class="sc"><table style="margin-top:8px"><tr><th></th>${g.rounds.map((_,i)=>`<th>R${i+1}</th>`).join('')}<th>Total</th></tr>${g.players.map(p=>`<tr><td>${esc(pn(p))}</td>${g.rounds.map((r,i)=>`<td><input class="n" value="${+r[p]||0}" data-g="${g.id}" data-r="${i}" data-p="${p}"></td>`).join('')}<td class="lead" id="tt_${g.id}_${p}">${total(g,p)}</td></tr>`).join('')}</table></div><div class="mu" style="margin-top:6px">Rules: ${esc(rs(g.ruleset).name)}. Edits recalculate the leaderboard.</div><button class="btn sm danger" style="margin-top:8px" data-act="delgame" data-g="${g.id}">Delete game</button>`}
  return `<div class="card"><div class="row" data-act="open" data-g="${g.id}" style="cursor:pointer"><div><b>${esc(fmtDate(g))}</b><div class="mu">${g.players.map(pn).map(esc).join(', ')}</div></div><span class="tag">${esc(w.map(pn).join(' & '))} won</span></div>${body}</div>`}).join('')}
const APPURL=new URL('./',location.href).href;
function inviteMsg(code){return S.lang==='es'
 ?'Te invito a mi grupo de Continental, la app para apuntar las puntuaciones.\n1. Abre la app: '+APPURL+'\n2. Toca Ajustes (abajo a la derecha).\n3. Abre \u00abGrupos y sincronizaci\u00f3n\u00bb.\n4. En \u00abUnirse a un grupo con un c\u00f3digo de invitaci\u00f3n\u00bb escribe: '+code+' y toca Unirse.\nEl c\u00f3digo vale hasta 23 horas y funciona una vez.'
 :'I\'m inviting you to my Continental group, the app for keeping score.\n1. Open the app: '+APPURL+'\n2. Tap Settings (bottom right).\n3. Open \u201cGroups & sync\u201d.\n4. Under \u201cJoin a group with an invite code\u201d enter: '+code+' and tap Join.\nThe code lasts up to 23 hours and works once.'}
function GROUPS_CARD(){const sel=grp(),I=SY.inv;
 const panel=!sel.sync?`<div class="mu" style="margin-top:10px">${LL('This group lives on this phone only. Turn on sync to share it with other phones: every phone keeps its own full copy and changes to different games combine; conflicting edits to the same game wait for review.','Este grupo está solo en este teléfono. Activa la sincronización para compartirlo con otros teléfonos: cada teléfono guarda su copia completa y se combinan los cambios de distintas partidas; si cambia la misma partida en dos teléfonos, puedes revisarla.')}</div><button class="btn go wide" style="margin-top:8px" data-act="syncon">${LL('Sync and share','Sincronizar y compartir')}</button>`
 :`<div class="mu" style="margin-top:10px"><span class="dot ${SY.st[sel.id]==='ok'||!SY.st[sel.id]?'ok':SY.st[sel.id]==='offline'?'':'bad'}"></span><span id="syc">${esc(SY.lineOf(sel))}</span></div>
 <button class="btn go wide" style="margin-top:10px" data-act="invite">${LL('Share with another phone','Compartir con otro teléfono')}</button>${I&&I.g===sel.id?'':`<div class="mu" style="margin:-4px 0 6px">${LL('Creates a one-time code and prepares the message.','Crea un código de un solo uso y prepara el mensaje.')}</div>`}
 ${I&&I.g===sel.id?`<div class="card" style="margin-top:10px;background:var(--ac2)"><div class="mu" style="text-align:center">${LL('One-time code, valid up to 23 hours','Código de un solo uso, válido hasta 23 horas')}</div><div style="text-align:center;font-size:28px;font-weight:800;overflow-wrap:anywhere;font-size:18px;letter-spacing:0;color:var(--ac)">${esc(I.code)}</div></div><button class="btn go wide" style="margin-top:10px" data-act="sendinv">${LL('Send invitation','Enviar invitación')}</button><button class="btn wide" data-act="copyinv">${LL('Copy message','Copiar mensaje')}</button><div class="mu" style="margin-bottom:6px">${LL('The message will read:','Así se verá el mensaje:')}</div><div id="invmsg" style="background:var(--chip);border-radius:12px;padding:10px;font-size:13px;white-space:pre-line">${esc(inviteMsg(I.code))}</div>`:''}
 <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><button class="btn sm" data-act="syncnow">${LL('Sync now','Sincronizar ahora')}</button>${sel.sync.mine?`<button class="btn sm danger" data-act="rotate">${LL('Reset paired phones','Restablecer teléfonos enlazados')}</button>`:''}</div>
 ${sel.sync.conflict?`<div class="card" style="margin-top:10px"><b>${LL('Changes need review','Hay cambios que revisar')}</b><p class="mu">${LL('The scores on this phone and in Google differ. Nothing was overwritten.','Los puntos de este teléfono y Google son distintos. No se ha sobrescrito nada.')}</p><button class="btn" data-act="syncreview">${LL('Review both versions','Revisar ambas versiones')}</button></div>`:''}`;
 return `<div class="card"><b>${LL('Groups','Grupos')}</b><div class="mu" style="margin:4px 0 8px">${LL('Each group has its own players, games and leaderboard.','Cada grupo tiene sus propios jugadores, partidas y clasificación.')}</div>
 ${S.groups.map(g=>`<div class="row" style="margin-top:6px"><input value="${esc(g.name)}" data-gname="${g.id}" style="${g.id===S.grp?'border-color:var(--ac)':''}"><button class="btn sm" data-act="grp" data-g="${g.id}">${g.id===S.grp?LL('Selected','Elegido'):LL('Use','Usar')}</button>${g.id===S.grp?'':`<button class="btn sm danger" data-act="delgrp" data-g="${g.id}">${LL('Delete','Eliminar')}</button>`}</div>`).join('')}
 <div style="display:flex;gap:6px;margin-top:10px"><input id="newg" placeholder="${LL('New group name','Nombre del nuevo grupo')}"><button class="btn" data-act="addgrp">${LL('Add','Añadir')}</button></div>
 ${panel}
 <div class="mu" style="margin:14px 0 4px">${LL('Join a group with an invite code','Unirse a un grupo con un código de invitación')}</div><div style="display:flex;gap:6px"><input id="joincode" placeholder="${LL('Paste invite code','Pega el código de invitación')}" spellcheck="false" autocorrect="off" autocapitalize="characters" autocomplete="off"><button class="btn" data-act="joingrp">${LL('Join','Unirse')}</button></div>
 <div class="mu" style="margin-top:10px">${LL('Google stores the synced group. Only paired Google app sessions can access it. This is not end-to-end encrypted. Keep invite codes private.','Google guarda el grupo sincronizado. Solo las sesiones enlazadas pueden acceder. No tiene cifrado de extremo a extremo. No compartas el código fuera del grupo.')}</div></div>
 <div class="card"><b>${LL('Scoring for the winner','Puntos del ganador')}</b><div class="mu" style="margin:4px 0 8px">${LL('Applied when you mark the winner. Every number stays editable.','Se aplican al marcar al ganador. Todos los números se pueden editar.')}</div>
 <span class="mu">${LL('Winner of a round','Ganador de la ronda')}</span><input data-sw="w" value="${grp().score.w}" style="margin-bottom:8px"><span class="mu">${LL('Won and closed in the same turn','Ganó y cerró en el mismo turno')}</span><div style="display:flex;gap:8px;align-items:center"><input data-sw="m" value="${grp().score.m}" style="width:90px"><span class="mu">\u00d7 ${LL('round number','número de ronda')}</span></div><div class="mu" style="margin-top:4px">${LL('Round 1 always uses the winner value above.','La ronda 1 usa siempre el valor del ganador de arriba.')}</div></div>`}
function vMore0(){
 const R=grules();const sel=S.editRules||(S.editRules=R[0].id);const r=rs(sel);
 return `<h1>Players &amp; rules</h1><p class="sub">Set once, used for every game</p>${GROUPS_CARD()}
 <div class="card"><b>Players</b> <span class="mu">${esc(grp().name)}</span>${GP().map(p=>`<div class="row" style="margin-top:6px"><input value="${esc(p.name)}" data-pname="${p.id}"><button class="btn sm danger" data-act="delp" data-p="${p.id}">Remove</button></div>`).join('')||'<div class="mu">None yet. Add players when you start a game.</div>'}<div class="mu" style="margin-top:6px">Renaming keeps past games. Players with saved games cannot be removed.</div></div>
 <div class="card"><b>Rules</b><div>${R.map(x=>`<span class="chip ${sel===x.id?'on':''}" data-act="editr" data-r="${x.id}">${esc(x.name)}</span>`).join('')}<span class="chip" data-act="newr">+ new</span></div>
 ${r.placeholder?'<div class="mu" style="margin-top:6px">⚠ Example values, not your house rules. Edit any row; they become yours.</div>':''}
 <input style="margin-top:8px" value="${esc(r.name)}" data-rname="${r.id}">
 <table class="rr" style="margin-top:6px"><tr><th>Rd</th><th>Cards</th><th style="text-align:left">Needed</th><th></th></tr>${r.rounds.map((x,i)=>`<tr><td>${i+1}</td><td><input class="n" inputmode="numeric" value="${esc(x.cards)}" data-rr="${i}" data-f="cards"></td><td><input value="${esc(x.need)}" data-rr="${i}" data-f="need"></td><td><button class="btn sm" data-act="delround" data-i="${i}">✕</button></td></tr>`).join('')}</table>
 <button class="btn sm" style="margin-top:8px" data-act="addround">+ Round</button> ${R.length>1?'<button class="btn sm danger" data-act="delr">Delete rule set</button>':''}
 <div class="mu" style="margin-top:6px">A game keeps using the rule set it started with.</div></div>
 <div class="card"><b>Backup</b><div class="mu" style="margin:4px 0 8px">${S.lastBackup?'Last copied '+fmt(S.lastBackup):'Never backed up.'} Keep the copy private. This version does not import old backups.</div>
 <button class="btn wide" data-act="copybk">Copy backup</button><textarea id="bk" hidden readonly></textarea></div>`}
/* ---------- actions ---------- */
const A={
 grp:e=>{S.grp=e.dataset.g;S.setup=null;S.editRules=null;S.open=null;S.active=null;save();render()},
 addgrp:()=>{const v=document.getElementById('newg').value.trim();if(!v)return;const g=newGroup(v.slice(0,100));S.groups.push(g);S.rulesets.push(defaultRule(g.id));S.grp=g.id;S.setup=null;S.editRules=null;S.active=null;save();render()},
 syncon:async()=>{try{await SY.enable(grp());try{await SY.invite(grp())}catch(x){}toast(LL('Sync is on','Sincronización activada'));render()}catch(e){toast(e.code==='permission-denied'?LL('This phone is not approved to create a synced group. You can play locally or join a group.','Este teléfono no tiene permiso para crear un grupo sincronizado. Puedes jugar aquí o unirte a un grupo.'):LL('Could not turn on sync','No se pudo activar la sincronización'));render()}},
 syncnow:async()=>{document.activeElement?.blur();await SY.run()},
 syncreview:async()=>{try{const g=grp(),v=await SY.review(g);let box=document.getElementById('syncreview');if(box)box.remove();box=document.createElement('div');box.id='syncreview';box.className='card syncreview';
  const titles=new Set([...Object.keys(v.l.games),...Object.keys(v.r.body.games)]);const summary=(g,doc)=>g?fmt(g.date)+' · '+g.players.map(id=>(doc.players[id]?.name||'?')+': '+total(g,id)).join(' / '):LL('Not present','No existe');
  const body=[...titles].filter(i=>!equal(v.l.games[i],v.r.body.games[i])).map(i=>{const x=v.l.games[i],y=v.r.body.games[i],diff=x&&y?Array.from({length:Math.max(x.rounds.length,y.rounds.length)},(_,j)=>j).filter(j=>!equal(x.rounds[j],y.rounds[j])).map(j=>j+1):[];return `<p>${LL('This phone','Este teléfono')}: ${esc(summary(x,v.l))}<br>Google: ${esc(summary(y,v.r.body))}${diff.length?'<br>'+LL('Rounds that differ: ','Rondas distintas: ')+diff.join(', '):''}</p>`}).join('');
  box.innerHTML=`<b>${LL('Compare before replacing','Compara antes de reemplazar')}</b>${body||'<p>'+LL('Group name, players or rules differ.','El nombre, los jugadores o las reglas son distintos.')+'</p>'}<p>${LL('Use the Google copy on this phone only, or keep both versions for now. If you use Google, a private copy of this phone’s version is kept here.','Usa la copia de Google solo en este teléfono o conserva ambas. Si usas Google, se guarda aquí una copia privada de este teléfono.')}</p><button class="btn" id="review-google">${LL('Use Google copy here','Usar aquí la copia de Google')}</button> <button class="btn" id="review-cancel">${LL('Keep both for now','Conservar ambas por ahora')}</button>`;
  document.body.append(box);document.getElementById('review-cancel').onclick=()=>box.remove();document.getElementById('review-google').onclick=()=>{try{if(grp()!==g)throw Error('changed');SY.accept(g,v);box.remove();render();SY.kick()}catch(e){toast(LL('Nothing was replaced. Review again.','No se ha reemplazado nada. Revisa de nuevo.'))}}}catch(e){toast(LL('Could not load both copies','No se pudieron cargar ambas copias'))}},
 invite:async()=>{try{await SY.invite(grp());render()}catch(e){toast(e.offline?LL('No signal. Try again.','Sin señal. Inténtalo otra vez.'):LL('Could not make a code','No se pudo crear el código'))}},
 sendinv:()=>{const I=SY.inv;if(!I)return;const t=inviteMsg(I.code);if(navigator.share){navigator.share({text:t}).catch(e=>{if(e&&e.name!=='AbortError')A.copyinv()})}else A.copyinv()},
 copyinv:()=>{const I=SY.inv;if(!I)return;const t=inviteMsg(I.code);const ok=()=>toast(LL('Message copied. Paste it in WhatsApp.','Mensaje copiado. Pégalo en WhatsApp.'));const fb=()=>{const el=document.getElementById('invmsg');if(el){const r=document.createRange();r.selectNodeContents(el);const s=getSelection();s.removeAllRanges();s.addRange(r)}toast(LL('Select the message and copy it','Selecciona el mensaje y cópialo'))};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()},
 joingrp:async()=>{const c=document.getElementById('joincode').value.trim();if(!c)return;try{await SY.join(c);render();toast(LL('Joined','Unido'));SY.run()}catch(e){toast(e.offline?LL('No signal. Try again.','Sin señal. Inténtalo otra vez.'):e.message==='bad'?LL('That code is not valid or was already used','Ese código no es válido o ya se usó'):LL('Could not join','No se pudo unir'))}},
 rotate:async()=>{if(!confirm(LL('Remove other phones’ access? They keep local copies. Pair them again with a new code.','¿Quitar el acceso a los otros teléfonos? Conservan las copias locales. Enlázalos otra vez con un código nuevo.')))return;try{await SY.rotate(grp());render();toast(LL('Pairing reset','Enlace restablecido'))}catch(e){toast(LL('Could not reset pairing','No se pudo restablecer el enlace'))}},
 delgrp:e=>{const g=S.groups.find(x=>x.id===e.dataset.g);if(!g)return;
  if(g.id===S.grp){toast(LL('Pick another group first: the selected group cannot be deleted.','Elige primero otro grupo: el grupo elegido no se puede eliminar.'));return}
  const n=S.games.filter(x=>x.group===g.id).length;
  const msg=n?LL('Delete the group "'+g.name+'" from this phone? Its '+n+' saved game(s) here are deleted with it. To keep them, merge them first with "Merge games from another group". Nothing changes on other phones.','¿Eliminar el grupo "'+g.name+'" de este teléfono? Sus '+n+' partidas guardadas aquí se eliminan con él. Para conservarlas, únelas antes con "Unir partidas de otro grupo". En los otros teléfonos no cambia nada.')
   :LL('Delete the group "'+g.name+'" from this phone? It has no saved games. Nothing changes on other phones.','¿Eliminar el grupo "'+g.name+'" de este teléfono? No tiene partidas guardadas. En los otros teléfonos no cambia nada.');
  if(!confirm(msg))return;
  S.rulesets=S.rulesets.filter(x=>x.group!==g.id);
  S.games=S.games.filter(x=>x.group!==g.id);
  S.groups=S.groups.filter(x=>x.id!==g.id);
  S.players=S.players.filter(p=>S.groups.some(x=>x.members.includes(p.id))||S.games.some(x=>x.players.includes(p.id)));
  if(S.open&&!S.games.some(x=>x.id===S.open))S.open=null;
  if(S.active&&!S.games.some(x=>x.id===S.active))S.active=null;
  if(S.h2h&&S.h2h.some(id=>id&&!S.players.some(p=>p.id===id)))S.h2h=[null,null];
  save();render();toast(LL('Group deleted from this phone','Grupo eliminado de este teléfono'))},
 resume:e=>{S.active=e.dataset.g;save();render()},
 tab:e=>{S.tab=e.dataset.v;save();render()},lang:()=>{S.lang=S.lang==='es'?'en':'es';save();render()},
 mvp:e=>{const l=S.setup.sel,i=l.indexOf(e.dataset.p),j=i+(+e.dataset.d);if(i<0||j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];save();render()},
 selp:e=>{const s=S.setup,i=s.sel.indexOf(e.dataset.p);i>=0?s.sel.splice(i,1):s.sel.push(e.dataset.p);render()},
 seld:e=>{S.setup.dealer=e.dataset.p;render()},selr:e=>{S.setup.rules=e.dataset.r;render()},
 addp:()=>{const v=document.getElementById('newp').value.trim();if(!v)return;const p={id:uid(),name:v.slice(0,100),u:Date.now()};S.players.push(p);grp().members.push(p.id);S.setup.sel.push(p.id);save();render()},
 start:()=>{const s=S.setup;if(s.sel.length<2)return;const g={id:uid(),group:S.grp,u:Date.now(),date:Date.now(),players:[...s.sel],firstDealer:s.dealer,ruleset:s.rules,rounds:[],done:false,over:false};S.games.push(g);S.active=g.id;save();render()},
 saveround:()=>{const g=S.games.find(x=>x.id===S.active),r={};const wr=document.querySelector('input[name=w]:checked');if(!wr){toast(LL('Tap who won this round first','Toca primero quién ganó la ronda'));return}
  const w=wr.dataset.win,same=document.getElementById('sc_'+w).checked;
  for(const p of g.players)r[p]=pv(document.getElementById('in_'+p).value);
  r._w=w;r._s=same;const cur=g.rounds.length,rule=rs(g.ruleset).rounds[cur]||{};
  g.rounds.push(r);g.u=Date.now();const last=g.rounds.length>=rs(g.ruleset).rounds.length;if(last)g.over=true;
  if(last){const gw=winners(g);REV={last:true,name:gw.map(pn).join(' & '),multi:gw.length>1,rows:g.players.map(p=>[pn(p),r[p],total(g,p),gw.includes(p)]).sort((a,b)=>a[2]-b[2])}}else REV=null;
  save();render();window.scrollTo(0,0)},
 closerev:()=>{REV=null;render();window.scrollTo(0,0)},
 undoround:()=>{const g=S.games.find(x=>x.id===S.active);g.rounds.pop();g.over=false;g.u=Date.now();save();render()},
 abandon:()=>{if(!confirm(T('Discard this game? It will not be saved to the leaderboard.')))return;S.games=S.games.filter(g=>g.id!==S.active);S.active=null;save();render()},
 finish:()=>{const g=S.games.find(x=>x.id===S.active);g.done=true;g.u=Date.now();S.active=null;S.tab='lb';save();render();toast(T('Saved to leaderboard'))},
 lbf:e=>{S.lb=e.dataset.v;save();render()},open:e=>{S.open=S.open===e.dataset.g?null:e.dataset.g;render()},
 delgame:e=>{if(!confirm(T('Delete this game and remove it from the leaderboard?')))return;S.games=S.games.filter(g=>g.id!==e.dataset.g);S.open=null;save();render()},
 delp:e=>{const id=e.dataset.p;if(GG().some(g=>g.players.includes(id))){toast(T('Has saved games, cannot remove'));return}grp().members=grp().members.filter(x=>x!==id);if(!S.groups.some(g=>g.members.includes(id))&&!S.games.some(g=>g.players.includes(id)))S.players=S.players.filter(p=>p.id!==id);S.setup=null;save();render()},
 editr:e=>{S.editRules=e.dataset.r;render()},
 newr:()=>{const r={group:S.grp,id:uid(),u:Date.now(),name:'New rules',rounds:[{cards:'',need:''}]};S.rulesets.push(r);S.editRules=r.id;save();render()},
 delr:()=>{if(S.games.some(g=>g.ruleset===S.editRules)){toast(T('Used by saved games'));return}S.rulesets=S.rulesets.filter(r=>r.id!==S.editRules);S.editRules=grules()[0].id;save();render()},
 addround:()=>{if(rs(S.editRules).rounds.length>=50)return;rs(S.editRules).rounds.push({cards:'',need:''});rs(S.editRules).placeholder=false;rs(S.editRules).u=Date.now();save();render()},
 delround:e=>{const r=rs(S.editRules);if(r.rounds.length>1&&!S.games.some(g=>g.ruleset===r.id)){r.rounds.splice(+e.dataset.i,1);r.placeholder=false;r.u=Date.now();save();render()}else toast(T('Used by saved games or last round'))},
 copybk:async()=>{const held=Object.keys(localStorage).filter(k=>k.startsWith(KEY+'.held.')).map(k=>({at:Number(k.split('.').at(-1)),group:k.split('.').at(-2),document:JSON.parse(localStorage.getItem(k))}));const t=JSON.stringify({type:'continental-google-local-copy',state:S,held});try{await navigator.clipboard.writeText(t);S.lastBackup=Date.now();save();toast(T('Backup copied'));render()}catch(e){const ta=document.getElementById('bk');ta.hidden=false;ta.value=t;ta.select();toast(T('Select all and copy'))}},

};
function winSel(){const g=S.games.find(x=>x.id===S.active);if(!g)return;const wr=document.querySelector('input[name=w]:checked');if(!wr)return;const w=wr.dataset.win,n=g.rounds.length+1;
 g.players.forEach(p=>{const ie=document.getElementById('in_'+p);if(ie)ie.setAttribute('inputmode',p===w?'text':'numeric');const t=document.getElementById('wt_'+p),sm=document.getElementById('sm_'+p),c=document.getElementById('sc_'+p);if(t)t.style.display=p===w?'':'none';if(sm)sm.style.display=p===w?'':'none';if(c&&p!==w)c.checked=false;
  if(p!==w){const e=document.getElementById('in_'+p),v=pv(e.value);if(e.value!==''&&(v===grp().score.w||v===sameScore(n)))e.value=''}});
 document.getElementById('in_'+w).value=document.getElementById('sc_'+w).checked?sameScore(n):grp().score.w}
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(t&&A[t.dataset.act]){if(localBlocked)return toast(LL('Open only one copy and reload.','Abre una sola copia y recarga.'));A[t.dataset.act](t)}});
document.addEventListener('change',e=>{const t=e.target;if(localBlocked)return;
 if(t.dataset.win!==undefined||t.dataset.same!==undefined)winSel();
 else if(t.dataset.sw){grp().score[t.dataset.sw]=pv(t.value)||(t.dataset.sw==='w'?-10:-10);save();render()}
 else if(t.dataset.sel!==undefined){S.h2h[+t.dataset.sel]=t.value||null;save();render()}
 else if(t.dataset.g&&t.dataset.r!==undefined&&t.dataset.p){const g=S.games.find(x=>x.id===t.dataset.g);g.rounds[+t.dataset.r][t.dataset.p]=pv(t.value);g.u=Date.now();save();for(const p of g.players){const c=document.getElementById(`tt_${g.id}_${p}`);if(c)c.textContent=total(g,p)}toast(T('Updated'))}
 else if(t.dataset.gname){const g1=S.groups.find(x=>x.id===t.dataset.gname);g1.name=t.value.trim().slice(0,100)||g1.name;g1.u=Date.now();save()}
 else if(t.dataset.pname){{const pp=S.players.find(p=>p.id===t.dataset.pname);pp.name=t.value.trim().slice(0,100)||'?';pp.u=Date.now()}save()}
 else if(t.dataset.rname){rs(t.dataset.rname).name=t.value.trim().slice(0,100)||'Rules';rs(t.dataset.rname).placeholder=false;rs(t.dataset.rname).u=Date.now();save()}
 else if(t.dataset.rr!==undefined){const r=rs(S.editRules).rounds[+t.dataset.rr];r[t.dataset.f]=t.dataset.f==='cards'?(t.value===''?'':Math.round(+t.value)||''):t.value.slice(0,250);rs(S.editRules).placeholder=false;rs(S.editRules).u=Date.now();save()}});

/* ---------- Settings: collapsible sections ---------- */
let OPENSEC=new Set();
function vMore(){const tmp=document.createElement('div');tmp.innerHTML=vMore0();const cards=[...tmp.querySelectorAll(':scope > .card')];
 const g=grp(),nr=rs(S.editRules||grules()[0].id);
 const T6=[LL('Groups & sync','Grupos y sincronización'),LL('Scoring for the winner','Puntos del ganador'),LL('Players','Jugadores'),LL('Rules','Reglas'),LL('Backup','Copia de seguridad')];
 const SUB=[esc(T(g.name))+' · '+(g.sync?LL('synced','sincronizado'):LL('this phone only','solo este teléfono')),LL('Winner','Ganador')+' '+sg(grp().score.w)+' · '+LL('same turn','mismo turno')+' '+sg(grp().score.m).replace('+','')+' \u00d7 '+LL('round','ronda'),GP().map(p=>esc(p.name)).join(', ')||'-',esc(T(nr.name))+' · '+nr.rounds.length+' '+LL('rounds','rondas'),S.lastBackup?LL('Last copied ','Última copia ')+esc(fmt(S.lastBackup)):LL('Never backed up','Sin copia de seguridad')];
 let out=`<h1>${LL('Settings','Ajustes')}</h1><p class="sub">${LL('Tap a section to open it','Toca una sección para abrirla')}</p>`;
 cards.forEach((c,i)=>{out+=`<details class="card acc" data-sec="${i}" ${OPENSEC.has(i)?'open':''}><summary><div class="row"><div><b>${T6[i]}</b><div class="mu">${SUB[i]}</div></div><span class="chev">\u203A</span></div></summary><div style="margin-top:10px">${c.innerHTML.replace(/^\s*<b>[^<]*<\/b>/,'')}</div></details>`});
 return out}
document.addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.sec!==undefined){d.open?OPENSEC.add(+d.dataset.sec):OPENSEC.delete(+d.dataset.sec)}},true);
/* ---------- Play again (same group, seating can be changed, dealer always chosen) ---------- */
let REMD=null,REMHIDE=false;
function lastGame(){return GG().filter(x=>x.done).sort((a,b)=>b.date-a.date)[0]}
function remIds(){const L=lastGame();return L?L.players.filter(id=>GP().some(p=>p.id===id)):[]}
function rematchCard(){if(REMHIDE)return '';const ids=remIds();if(ids.length<2)return '';
 return `<div class="card rem"><b>${LL('Play again','Jugar otra vez')}</b><div class="mu" style="margin:2px 0 8px">${ids.map(pn).map(esc).join(' · ')}<br>${LL('Same players and seating as the last game','Mismos jugadores y orden que la última partida')}</div><div class="mu">${LL('Who deals round 1?','¿Quién reparte la ronda 1?')}</div><div>${ids.map(id=>`<span class="chip ${REMD===id?'on':''}" data-act="remd" data-p="${id}">${esc(pn(id))}</span>`).join('')}</div><button class="btn go wide" style="margin-top:10px" data-act="remstart" ${REMD?'':'disabled'}>${REMD?LL('Start game','Empezar partida'):LL('Pick who deals to start','Elige quién reparte')}</button></div><div class="card"><b>${LL('Different players?','\u00bfOtros jugadores?')}</b><div class="mu" style="margin:2px 0 8px">${LL('Choose other players, a different seating order or other rules.','Elige otros jugadores, otro orden en la mesa u otras reglas.')}</div><button class="btn wide" data-act="remseat">${LL('New game','Nueva partida')}</button></div>`}
function vSetup(){const h=vSetup0(),c=rematchCard();if(!c)return h;const i=h.indexOf(c);return i<0?h:h.slice(0,i+c.length)}
A.remd=e=>{REMD=e.dataset.p;render()};
A.remseat=()=>{const L=lastGame();if(!L)return;const rsid=S.rulesets.some(r=>r.id===L.ruleset)?L.ruleset:grules()[0].id;S.setup={sel:remIds(),dealer:null,rules:rsid};REMD=null;REMHIDE=true;render()};
A.remstart=()=>{const L=lastGame(),ids=remIds();if(!L||!REMD||ids.length<2||!ids.includes(REMD))return;const rsid=S.rulesets.some(r=>r.id===L.ruleset)?L.ruleset:grules()[0].id;
 const g={id:uid(),group:S.grp,u:Date.now(),date:Date.now(),players:ids,firstDealer:REMD,ruleset:rsid,rounds:[],done:false,over:false};S.games.push(g);S.active=g.id;REMD=null;save();render()};
A.finishagain=()=>{A.finish();S.tab='game';REMD=null;REMHIDE=false;save();render()};
['start','grp'].forEach(k=>{const f=A[k];A[k]=function(){REMD=null;REMHIDE=false;return f.apply(this,arguments)}});
/* ---------- silent draft of the round being typed (this phone only: not synced, not in any backup) ---------- */

function draftRead(){try{return JSON.parse(localStorage.getItem(DKEY))}catch(e){return null}}
function draftClear(){try{localStorage.removeItem(DKEY)}catch(e){}}
function draftSave(){try{const g=S.games.find(x=>x.id===S.active);if(!g||g.over||S.tab!=='game'||!document.querySelector('[data-in]'))return;
 const wr=document.querySelector('input[name=w]:checked'),v={},sm={};
 g.players.forEach(p=>{const e=document.getElementById('in_'+p);if(e)v[p]=e.value;const c=document.getElementById('sc_'+p);if(c&&c.checked)sm[p]=1});
 if(!wr&&!Object.values(v).some(x=>x!==''))return draftClear();
 localStorage.setItem(DKEY,JSON.stringify({g:g.id,r:g.rounds.length,w:wr?wr.dataset.win:null,s:sm,v:v,t:Date.now()}))}catch(e){}}
function draftRestore(){const d=draftRead();if(!d)return;const g=S.games.find(x=>x.id===S.active);
 if(!g||g.over||d.g!==g.id||d.r<g.rounds.length){draftClear();return}
 if(d.r!==g.rounds.length||S.tab!=='game'||!document.querySelector('[data-in]'))return;
 if(d.w){const r=document.querySelector('[data-win="'+d.w+'"]');if(r)r.checked=true}
 for(const p in d.s){const c=document.getElementById('sc_'+p);if(c)c.checked=true}
 winSel();
 for(const p in d.v){const e=document.getElementById('in_'+p);if(e&&d.v[p]!=='')e.value=d.v[p]}}
document.addEventListener('input',draftSave);document.addEventListener('change',draftSave);
document.addEventListener('visibilitychange',()=>{if(document.hidden)draftSave()});window.addEventListener('pagehide',draftSave);
['saveround','undoround','abandon'].forEach(k=>{const f=A[k];A[k]=function(){const g0=S.games.find(x=>x.id===S.active),n0=g0?g0.rounds.length:-1,a0=S.active;const r=f.apply(this,arguments);const g1=S.games.find(x=>x.id===S.active),n1=g1?g1.rounds.length:-1;if(S.active!==a0||n1!==n0)draftClear();return r}});
/* ---------- Live game card: read-only view of a game another phone is playing ---------- */
let LIVE=null;
function liveGames(){return GG().filter(g=>!g.done&&g.id!==S.active&&g.players.length>1&&Date.now()-(g.u||g.date)<8*3600*1000).sort((a,b)=>(b.u||b.date)-(a.u||a.date))}
function liveInfo(g){const rules=rs(g.ruleset).rounds,n=rules.length,cur=g.rounds.length,over=!!g.over||cur>=n;const rule=rules[Math.min(cur,n-1)]||{cards:'',need:''};const di=dealerIdx(g,cur),L=g.players.length;return {n,cur,over,rule,dealer:g.players[di%L],next:g.players[(di+1)%L]}}
function liveBanner(){const l=liveGames();if(!l.length)return '';return l.map(g=>{const I=liveInfo(g);return `<div class="card" style="background:#fdeeee;border-color:#e3b3b3"><div><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#d33;margin-right:6px"></span><b>${LL('A game is being played','Hay una partida en juego')}</b></div><div class="mu" style="margin:2px 0 8px">${I.over?LL('Last round saved, game not closed yet','Última ronda guardada, falta cerrar la partida'):LL('Round ','Ronda ')+(I.cur+1)+LL(' of ',' de ')+I.n+' · '+LL('dealer ','reparte ')+esc(pn(I.dealer))}</div><button class="btn wide" style="margin:0" data-act="livego" data-g="${g.id}">${LL('See live game','Ver partida en directo')}</button></div>`}).join('')}
function liveCard(g){const I=liveInfo(g);const t=g.players.map(p=>[p,total(g,p)]).sort((a,b)=>a[1]-b[1]);const mn=t[0][1];
 const rnd=I.over?`<div class="big" style="margin:0">${LL('All rounds saved','Todas las rondas guardadas')}</div><div class="mu" style="margin-top:4px">${LL('Waiting for the game to be closed.','Falta cerrar la partida.')}</div>`
 :`<div class="mu">${LL('Current round','Ronda actual')}</div><div class="big" style="margin:0">${LL('Round ','Ronda ')}${I.cur+1}${LL(' of ',' de ')}${I.n}</div><div style="font-size:17px;margin:4px 0">${esc(I.rule.cards)} ${LL('cards','cartas')}: <b>${esc(I.rule.need)}</b></div><div>${LL('Dealer','Reparte')}: <b class="dl">${esc(pn(I.dealer))}</b> · ${esc(pn(I.next))} ${LL('plays first','empieza')}</div>`;
 return `<h1>${LL('Live game','Partida en directo')}</h1><p class="sub">${g.players.map(p=>esc(pn(p))).join(', ')} · ${LL('last round saved at ','última ronda guardada a las ')}${SY.fmtT(g.u||g.date)}</p>
 <div class="mu" style="margin:0 4px 10px;padding:6px;border:1px dashed var(--gold);border-radius:10px;text-align:center">${LL('Read only. Nothing here can be changed.','Solo lectura. Aquí no se puede cambiar nada.')}</div>
 <div class="card">${rnd}</div>
 <div class="card"><div class="mu" style="margin-bottom:4px">${LL('Points (lowest wins)','Puntos (gana el más bajo)')} · ${I.cur?LL('after ','tras ')+I.cur+LL(' saved round(s)',' ronda(s) guardada(s)'):LL('no round saved yet','aún no hay rondas guardadas')}</div>
 ${t.map(([p,v])=>`<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(pn(p))}${I.cur&&v===mn?` <span class="tag">${LL('leads','va primero')}</span>`:''}</span><b>${sg(v).replace('+','')}</b></div>`).join('')}</div>
 <div class="mu" style="text-align:center;margin:6px 0 10px">${LL('Tap Sync now after scoring on the other phone.','Pulsa Sincronizar ahora después de guardar la ronda en el otro teléfono.')}</div>
 <button class="btn wide" data-act="syncnow">${LL('Sync now','Sincronizar ahora')}</button><button class="btn wide" data-act="liveclose">${LL('Back','Volver')}</button>`}
{const _vLb=vLb,_vSetup=vSetup;
 vLb=function(){if(LIVE){const g=S.games.find(x=>x.id===LIVE);if(g&&!g.done)return gbar()+liveCard(g);LIVE=null}return liveBanner()+_vLb.apply(this,arguments)};
 vSetup=function(){return liveBanner()+_vSetup.apply(this,arguments)}}
A.livego=e=>{LIVE=e.dataset.g;S.tab='lb';render();window.scrollTo(0,0)};
A.liveclose=()=>{LIVE=null;render()};

/* ---------- Correct earlier rounds in a game in progress (locked by default) + confirm before removing a round ---------- */
const ED={on:false,g:null,t:null},UN={cur:null,t:null};let EDM=null;
function edLock(){ED.on=false;ED.g=null;clearTimeout(ED.t);edClose()}
function edCell(g,ri,p,r){const v=+r[p]||0;return ED.on&&ED.g===g.id?`<td><button class="edc" data-act="edcell" data-ri="${ri}" data-p="${p}">${v}</button></td>`:`<td>${v}</td>`}
function edCtl(g){let h='';
 if(UN.cur&&UN.cur.g===g.id)h+=`<div class="edn"><span>${esc(UN.cur.msg)}</span><button class="btn sm" data-act="edundo">${LL('Undo change','Deshacer cambio')}</button></div>`;
 if(g.rounds.length){h+=ED.on&&ED.g===g.id?`<div class="mu" style="margin-top:8px">${LL('Tap a number to correct it. It locks itself after a minute.','Toca un número para corregirlo. Se bloquea solo al minuto.')}</div><button class="btn sm go" style="margin-top:6px" data-act="edoff">${LL('Done editing','Terminar de editar')}</button>`:`<button class="btn sm" style="margin-top:8px" data-act="edon">${LL('Edit rounds','Editar rondas')}</button>`}
 return h}
function edClose(){const e=document.getElementById('edm');if(e)e.remove();EDM=null}
function edShow(){const m=EDM;let e=document.getElementById('edm');if(!e){e=document.createElement('div');e.id='edm';e.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:60;display:flex;align-items:center;justify-content:center;padding:18px';document.body.appendChild(e)}
 let h;
 if(m.k==='num'){h=`<b>${esc(pn(m.p))} · ${LL('round','ronda')} ${m.ri+1}</b><div class="mu" style="margin:4px 0 10px">${LL('Current score','Puntos actuales')}: ${m.old}</div><div style="display:flex;gap:8px;align-items:center"><button class="btn" data-act="edsign">±</button><input class="n" id="edv" inputmode="numeric" autocomplete="off" value="${m.old}" style="flex:1;width:auto"></div><div style="display:flex;gap:8px;margin-top:14px"><button class="btn wide" style="margin:0" data-act="edcancel">${LL('Cancel','Cancelar')}</button><button class="btn go wide" style="margin:0" data-act="edreview">${LL('Continue','Continuar')}</button></div>`}
 else if(m.k==='conf'){h=`<b>${esc(pn(m.p))}, ${LL('round','ronda')} ${m.ri+1}: ${m.old} → ${m.nv}. ${LL('Save?','¿Guardar?')}</b><div style="display:flex;gap:8px;margin-top:14px"><button class="btn wide" style="margin:0" data-act="edcancel">${LL('Cancel','Cancelar')}</button><button class="btn go wide" style="margin:0" data-act="edsave">${LL('Save','Guardar')}</button></div>`}
 else{const g=m.g,r=g.rounds[m.ri];h=`<b>${LL('Remove round '+(m.ri+1)+'?','¿Quitar la ronda '+(m.ri+1)+'?')}</b><div class="mu" style="margin:4px 0 8px">${LL('Its points are lost. This cannot be undone.','Se pierden sus puntos. No se puede recuperar.')}</div>${g.players.map(p=>`<div style="display:flex;justify-content:space-between;padding:2px 0"><span>${esc(pn(p))}</span><b>${+r[p]||0}</b></div>`).join('')}<button class="btn go wide" style="margin:14px 0 8px" data-act="edcancel">${LL('Keep the round','Mantener la ronda')}</button><button class="btn wide danger" style="margin:0" data-act="edremove">${LL('Yes, remove round '+(m.ri+1),'Sí, quitar la ronda '+(m.ri+1))}</button><div class="mu" style="margin-top:10px">${LL('Only one number wrong? Correct it in the Scoreboard with Edit rounds, without removing the round.','¿Solo un número mal? Corrígelo en el Marcador con Editar rondas, sin quitar la ronda.')}</div>`}
 e.innerHTML=`<div class="card" style="width:100%;max-width:360px;margin:0;background:#fffaf0;color:#222">${h}</div>`;
 const i=document.getElementById('edv');if(i){i.focus();i.select()}}
function edGame(){return S.games.find(x=>x.id===S.active)}
const ORIG_UNDO=A.undoround;
Object.assign(A,{
 edon:()=>{const g=edGame();if(!g)return;ED.on=true;ED.g=g.id;clearTimeout(ED.t);ED.t=setTimeout(()=>{edLock();render()},60000);render()},
 edoff:()=>{edLock();render()},
 edcell:t=>{const g=edGame();if(!g||!ED.on)return;const ri=+t.dataset.ri,p=t.dataset.p;EDM={k:'num',ri,p,old:+g.rounds[ri][p]||0};edShow()},
 edsign:()=>{const i=document.getElementById('edv');if(i){const v=pv(i.value);i.value=String(-v)}},
 edcancel:()=>{edClose()},
 edreview:()=>{const i=document.getElementById('edv');const nv=pv(i?i.value:'');if(nv===EDM.old){edClose();toast(LL('No change','Sin cambios'));return}EDM={...EDM,k:'conf',nv};edShow()},
 edsave:()=>{const g=edGame(),m=EDM;if(!g||!m||!g.rounds[m.ri]){edClose();return}g.rounds[m.ri][m.p]=m.nv;g.u=Date.now();save();edClose();
  clearTimeout(UN.t);UN.cur={g:g.id,ri:m.ri,p:m.p,old:m.old,nv:m.nv,msg:pn(m.p)+', '+LL('round','ronda')+' '+(m.ri+1)+': '+m.old+' → '+m.nv};UN.t=setTimeout(()=>{UN.cur=null;if(S.tab==='game')render()},8000);render()},
 edundo:()=>{const u=UN.cur,g=edGame();if(!u||!g||!g.rounds[u.ri])return;g.rounds[u.ri][u.p]=u.old;g.u=Date.now();save();clearTimeout(UN.t);UN.cur=null;render()},
 undoround:()=>{const g=edGame();if(!g||!g.rounds.length)return;EDM={k:'rm',g,ri:g.rounds.length-1};edShow()},
 edremove:()=>{edClose();ORIG_UNDO()}
});
(function(){const R0=render;render=function(){const g=edGame();if(ED.on&&(S.tab!=='game'||!g||g.id!==ED.g||g.over)){ED.on=false;ED.g=null;clearTimeout(ED.t)}return R0.apply(this,arguments)}})();
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ED.on){edLock();render()}});
render();SY.run();SY.monitor();if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

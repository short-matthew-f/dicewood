state=load(fresh());
if(!state.run)begin();
let anim=0,last=0,clock=0,editing=false,hit=null;
const busy=()=>anim>0||editing;
const area=n=>woods[n%8]+(n>=8?' '+(1+Math.floor(n/8)):'');
app.innerHTML='<div class="arena"><header>'+tool('map','map','Map')+'<div class="center"><h1>Dicewood</h1><small id="loc"></small></div>'+tool('settings','gear','Options')+'</header><div class="stage"><canvas id="scene"></canvas><div id="curse"></div><span id="splash"></span></div><div id="duel"></div></div><section><div class="bar">'+btn('shop',icon('forge')+'<span id="gold"></span>')+btn('guide',icon('book')+' Hands')+btn('relics',icon('bag')+'<span id="loot"></span>')+'</div><div id="result"></div><div id="dice"></div><div id="hint"></div><div id="actions"></div></section>';
function die(v,i,held){
 const role=i<2?'sword':i<4?'shield':'heart';
 const pips=['','4','08','048','0268','02468','023568'][v];
 const dots=Array.from({length:9},(_,j)=>'<i class="'+(pips.includes(j)?'pip':'')+'"></i>').join('');
 return btn('die-'+i,icon(role)+'<span>'+dots+'</span><em>'+(held?'Held':editing?'+1':'')+'</em>',role+(held?' held':''),false,role+' '+v+(held?' held':''))
}
function status(n,v,max){
 return '<div><div class="bar">'+n+'<b>'+v+'/'+max+'</b></div><div class="track"><i style="width:'+clamp(v/max*100,0,100)+'%"></i></div></div>'
}
function hud(){
 const r=state.run,e=r.enemy,m=intent(),a=score(),b=score(true);
 $('loc').textContent=area(r.act)+' · '+(r.room+1)+'/5';
 $('curse').textContent=curse()?(curse()[1]?'✓ ':'')+curse()[0]:'';
 $('curse').classList.toggle('broken',!!curse()?.[1]);
 $('gold').textContent=fmt(state.gold);
 $('loot').textContent=r.relics.length+' relic'+(r.relics.length===1?'':'s');
 $('duel').innerHTML= '<div class="health">'+status('Pip',r.hp,maxHP())+status(foes[e.id],e.hp,e.max)+'</div><div class="intent">'+foes[e.id]+' intends '+icon('sword')+m.attack+(m.armor?icon('shield')+m.armor:m.heal?icon('heart')+m.heal:'')+'</div>';
 $('result').innerHTML='<div class="bar"><strong>'+a.name+' <em>×'+a.mult+'</em></strong><div class="totals">'+icon('sword')+a.damage+icon('shield')+a.block+icon('heart')+'+'+a.heal+'</div></div>';
 $('dice').innerHTML=r.dice.map((v,i)=>die(v,i,r.lock[i])).join('');
 $('hint').textContent=editing?'Pick a die to raise by one. Six wraps to one.':r.rolls?'Tap dice to keep them. Reroll the rest.':'No rolls left. Strike or guard.';
 function fight(id,title,stats){
  return btn(id,title+'<small>'+stats.damage+' dealt · '+stats.loss+' taken</small>',id==='strike'?'primary':'')
 }
 $('actions').innerHTML=row(btn('roll',icon('shuffle')+' Reroll · '+r.rolls,'',!r.rolls||r.lock.every(Boolean)),btn('focus',editing?'Cancel':r.focus?'Trick · +1':'Trick spent',editing?'on':'',!r.focus))+row(fight('guard','Guard',b),fight('strike','Strike',a));
 save()
}
function bag(i){const [n,txt,s]=relics[i];return icon(s)+'<div class="desc"><strong>'+n+'</strong><p>'+txt+'</p></div>'}
function menu(id,keep=false){
 const r=state.run;
 if(id==='settings')panel(id,'The rules',options()+'<p>Pip faces five foes per wood. Tap dice to hold them between rolls. All five count on a strike or guard. A trick raises one die by one, once per fight.</p><p>All pips contribute to damage. Red dice count twice. Blue dice block incoming damage. Green heals half its value before the enemy hits. The two buttons predict both outcomes, including enemy armor. Defeat a foe to avoid its attack.</p><p>Each win heals you and offers a relic for the current wood. Keep your gold and gear if you fall. Cross the eighth wood to enter endless cycles.</p>'+btn('restart','Restart wood'));
 if(id==='guide')panel(id,'Hands','<p>Use all five dice. A straight needs five consecutive values. Pair and triple together make a full house.</p>'+hands.map(([n,v],i)=>item(n,(state.dicebook[i]||0)+' played','<b>×'+v+'</b>')).join(''));
 if(id==='relics')panel(id,'Relics','<h3>In this wood</h3>'+(r.relics.length?r.relics.map(i=>'<div class="item">'+bag(i)+'</div>').join(''):'<p>Defeat an enemy to earn a relic. Combine up to four before the crowned foe.</p>')+'<h3>Boss trophies</h3><p>Equip one trophy from a defeated boss. Trophies last across woods.</p>'+trophies.map((text,i)=>item(foes[i+4],i<state.cleared?text:'Clear '+woods[i]+' to unlock.',btn('equip-'+i,state.trophy===i?'On':'Equip','buy',i>=state.cleared||i===state.trophy),art(i+4))).join(''),'close',keep);
 if(id==='shop')panel(id,'Outfitter',row(money(state.gold),'<small>Permanent gear</small>')+gear.map(([name,txt,k,cost,max],i)=>item(name+' '+state.gear[i]+'/'+max,txt,btn('buy-'+i,state.gear[i]===max?'Max':money(price(i)),'buy',state.gear[i]>=max||state.gold<price(i)),icon(k))).join(''),'close',keep);
 if(id==='map')panel(id,'The wilds','<p>Starting a new wood resets your current party of relics. Gear stays with you.</p>'+Array.from({length:Math.max(8,state.cleared+1)},(_,i)=>btn('act-'+i,(i+1)+'. '+area(i)+(state.records[i]?' · '+state.records[i]+' turns':''),r.act===i?'primary':'',i>state.cleared)).join(''));
 if(id==='draft')panel(id,'Choose a relic','<small>Victory · '+r.hp+' HP · '+r.gold+' gold this wood</small>'+r.offers.map(i=>btn('take-'+i,bag(i),'relic')).join('')+btn('rest','Rest instead · +32 HP'),'');
 if(id==='lost'||id==='win'){
  const win=id==='win';
  panel(id,win?'Wood cleared':'Pip retreated',row(art('hero',84),'<div><h3>'+area(r.act)+'</h3><p>'+r.turns+' turns · '+r.gold+' gold</p></div>')+
   (win?'<p>'+area(r.act+1)+' is open. Start with full health and fresh relic slots. Equip a boss trophy in Relics.</p>'+btn('relics','Boss trophies'):'<p>You kept your gold. Improve your permanent gear and try a new combination of relics.</p>')+
   btn(win?'next':'retry',win?'Enter '+area(r.act+1):'Try again','primary')+row(btn('shop','Outfitter'),btn('map','Woods')),'')
 }
 if(id==='restart')panel(id,'Start over?','<p>Begin '+area(dest)+' with full health. Your current fight and relics will be lost.</p>'+row(btn('close','Stay'),btn('confirm','Start','primary')))
}
let dest=0;
function action(cmd){
 if(anim>0)return;
 const [id,s]=cmd.split('-'),i=Number(s),r=state.run;
 chirp(301,416,.075);
 if(id==='equip'&&i<state.cleared){state.trophy=i;hud();menu('relics',true);return}
 if(id==='buy'){if(buy(i)){hud();menu('shop',true)}return}
 if(id==='close'){if(r.stage!=='duel')menu(r.stage);else closePanel();return}
 if(id==='act'||id==='restart'){dest=id==='act'?i:r.act;menu('restart');return}
 if(['next','retry','confirm'].includes(id)){
  begin(id==='confirm'?dest:r.act+Number(id==='next'));editing=false;closePanel();hud();return
 }
 if(id==='take'||id==='rest'){draft(id==='rest'?-1:i);closePanel();hud();return}
 if(!['strike','guard','focus','die','roll'].includes(id)){menu(id);return}
 if(r.stage!=='duel')return;
 if(id==='die'){
  if(editing){shift(i);editing=false}else r.lock[i]=!r.lock[i]
 }
 if(id==='focus'&&r.focus)editing=!editing;
 if(id==='roll'&&roll(true)){editing=false;chirp(625,114,.18,.09,'triangle')}
 if(id==='strike'||id==='guard'){
  editing=false;hit=attack(id==='guard');anim=.51;save();
  chirp(338,47,.24,.11,'triangle');$('splash').textContent='−'+hit.damage;
  $('actions').inert=true;return
 }
 hud();
 if(id==='roll'&&!state.still)for(const el of document.querySelectorAll('#dice button:not(.held) span'))el.animate([{transform:'rotate(-22deg) scale(.6)'},{transform:'none'}],{duration:210})
}
function frame(t){
 requestAnimationFrame(frame);if(modal.open||document.hidden){last=t;return}
 if(!anim&&t-last<33)return;
 const dt=clamp((t-last)/1000,0,.06);last=t;clock+=dt;
 if(anim){
  anim=Math.max(0,anim-dt);
  $('splash').style.opacity=Math.min(1,anim*6);
  if(!anim){
   $('actions').inert=false;hud();
   if(state.run.stage!=='duel')menu(state.run.stage)
  }
 }
 scene(state.still?0:clock,anim&&!state.still?Math.sin(anim/.51*Math.PI)**3:0)
}
function resize(){c=setup($('scene'),360,202);scene(clock,0)}
hud();resize();new ResizeObserver(resize).observe($('scene'));
if(state.run.stage!=='duel')menu(state.run.stage);
requestAnimationFrame(frame)

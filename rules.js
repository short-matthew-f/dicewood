const woods=['Amber Hollow','Mushroom Moor','Glimmer Fen','Frostpine','Ashen Orchard','Witchwood','Sunken Spire','Starless Crown'];
const foes=['Sporeling','Briar slime','Cave bat','Moss troll','Cap King','Thorn Queen','Nightwing','Old Granite'];
const relics=[
 ['Ruby fang','Blade dice add their value twice.','sword'],['Shell mail','Each shield adds 3 block.','shield'],
 ['Wild roots','Each heart restores 3 more HP.','heart'],['Blackthorn','Deal half your block as bonus damage.','sword'],
 ['Double trouble','Two pairs and full houses hit twice as hard.','bolt'],['Omen','Each six adds 9 damage.','bolt'],
 ['Old lantern','Take an extra reroll every turn.','shuffle'],['Mirror pond','Each one adds 6 block.','shield'],
 ['First light','Double the first attack of each fight.','sword'],['Witchfire','Three or more alike also burn for 16.','bolt'],
 ['Pine tonic','Recover 14 HP after every fight.','heart'],['Last stand','Deal double damage below half health.','sword'],
 ['Trail mix','A straight heals 18 HP.','heart'],['Silver thorn','Guards deal 80% damage.','shield'],
 ['Lucky coin','Gain 50% more gold.','coin'],['Iron bark','Add 20 max HP and heal 20.','heart']
];
const gear=[
 ['Oak heart','+8 maximum health','heart',36,12],['Honed blade','+12% damage','sword',45,18],
 ['Tower shield','+2 base block','shield',54,10],['Herb pouch','+3 healing after each win','bag',40,9],
 ['Fox purse','+20% gold','coin',55,7],['Fortune','+1 reroll per turn','shuffle',450,1]
];
const hands=[['Loose dice',1],['Pair',1.35],['Two pair',1.8],['Triple',2.1],['Straight',2.65],['Full house',3.2],['Four alike',4.25],['Five alike',7]];
const trophies=['A pair adds 12 damage.','Any six grants 6 block.','Guard restores 4 extra health.','Shield sum of 8 or more adds 25 damage.'];
const fresh=()=>({trophy:-1,gold:0,gear:gear.map(()=>0),cleared:0,records:{},dicebook:{},wins:0,act:0,run:null});
const has=i=>state.run?.relics.includes(i)||false;
const maxHP=()=>72+state.gear[0]*8+20*has(15);
const price=i=>Math.ceil(gear[i][3]*1.49**state.gear[i]);
function buy(i){
 if(state.gear[i]>=gear[i][4]||state.gold<price(i))return false;
 state.gold-=price(i);state.gear[i]++;
 if(!i&&state.run&&state.run.hp>0)state.run.hp+=8;
 return true
}
function hand(dice){
 const counts=Array(7).fill(0);for(const n of dice)counts[n]++;
 const top=counts.slice().sort((a,b)=>b-a);
 if(top[0]===5)return 7;
 if(top[0]===4)return 6;
 if(top[0]===3)return top[1]===2?5:3;
 if(top[0]===2)return top[1]===2?2:1;
 return counts[1]&&counts[6]?0:4
}
function randomDie(){return 1+Math.floor(Math.random()*6)}
function roll(again=false){
 const r=state.run;
 if(again){
  if(r.stage!=='duel'||r.lock.every(Boolean)||!r.rolls)return false;
  r.rolls--;r.dice=r.dice.map((n,i)=>r.lock[i]?n:randomDie())
 }else{
  r.dice=Array.from({length:5},randomDie);r.lock=Array(5).fill(false);r.rolls=2+state.gear[5]+Number(has(6));
  if(!state.wins&&!r.turn&&!r.room&&!r.act)r.dice=[4,4,2,5,2]
 }
 return true
}
function enemy(){
 const r=state.run,boss=r.room===4;
 const id=(r.room+r.act)%4+(boss?4:0);
 const hp=Math.round((61+r.room*15+33*r.act+3*r.act**2)*(boss?1.6:1));
 r.enemy={id,hp,max:hp};r.turn=0;r.stage='duel';r.focus=1;roll()
}
function begin(act=state.act){
 state.act=act;state.run={act,room:0,hp:0,relics:[],gold:0,turns:0};
 state.run.hp=maxHP();enemy()
}
function curse(){
 const r=state.run,h=hand(r.dice),id=r.enemy.id;
 return [
  ['Pair or better breaks armor',h>0],
  ['Roll a six to disarm thorns',r.dice.includes(6)],
  ['Two pair or better pierces mist',h>=2],
  ['Shield sum 8+ stops the quake',r.dice[2]+r.dice[3]>=8]
 ][id-4]
}
function intent(){
 const r=state.run,t=r.turn,pattern=(t+r.enemy.id)%4;
 const base=12+r.room*2+4*r.act+Math.floor(t/3)*4;
 const m={attack:pattern===2?Math.round(base*1.5):pattern===1?Math.ceil(base*.75):base,armor:pattern===1?Math.ceil(base*.6):0,heal:pattern===3?Math.round(base*.4):0};
 if(curse()&&!curse()[1]){
  if(r.enemy.id===4)m.armor+=22;
  if(r.enemy.id===5)m.attack+=13;
  if(r.enemy.id===7)m.attack+=17
 }
 return m
}
function score(guard=false){
 const r=state.run,d=r.dice,h=hand(d),[name,mult]=hands[h],m=intent();
 const hits=d[0]+d[1],sum=d.reduce((s,n)=>s+n,0);
 let block=2*state.gear[2]+d[2]+d[3]+6*has(1)+(guard?13+state.gear[2]:0);
 if(state.trophy===1&&d.includes(6))block+=6;
 if(has(7))block+=6*d.filter(n=>n===1).length;
 let raw=(sum+hits*(1+Number(has(0))))*mult;
 if(state.trophy===0&&h===1)raw+=12;
 if(state.trophy===3&&d[2]+d[3]>=8)raw+=25;
 if(has(3))raw+=block/2;
 if(has(4)&&(h===2||h===5))raw*=2;
 if(has(5))raw+=9*d.filter(n=>n===6).length;
 if(has(8)&&!r.turn)raw*=2;
 if(has(9)&&[3,5,6,7].includes(h))raw+=16;
 if(has(11)&&r.hp*2<maxHP())raw*=2;
 if(r.enemy.id===6&&!curse()[1])raw*=.5;
 if(guard)raw*=has(13)?.8:.42;
 const damage=Math.max(1,Math.round(raw*(1+.12*state.gear[1]))-m.armor);
 const heal=(state.trophy===2&&guard?4:0)+Math.ceil(d[4]/2)+3*has(2)+(h===4&&has(12)?18:0);
 return {h,name,mult,block,damage,heal,loss:damage>=r.enemy.hp?0:Math.max(0,m.attack-block)}
}
function shift(i){
 const r=state.run;
 if(!r.focus||r.stage!=='duel')return;
 r.dice[i]=r.dice[i]%6+1;r.focus=0
}
function gold(v){
 const r=state.run,n=Math.ceil(v*(1+state.gear[4]*.2+has(14)*.5));r.gold+=n;state.gold+=n
}
function attack(guard){
 const r=state.run;if(r.stage!=='duel')return;
 const result=score(guard),e=r.enemy,m=intent();
 state.dicebook[result.h]=(state.dicebook[result.h]||0)+1;
 r.turns++;r.turn++;
 e.hp=Math.max(0,e.hp-result.damage);
 r.hp=Math.max(0,Math.min(maxHP(),r.hp+result.heal)-result.loss);
 if(!e.hp){
  state.wins++;gold(13+4*r.act+4*r.room+result.h*2);
  r.hp=Math.min(maxHP(),r.hp+5+3*state.gear[3]+14*has(10));
  if(r.room===4){
   if(state.trophy===-1)state.trophy=0;
   state.cleared=Math.max(state.cleared,r.act+1);r.stage='win';
   if(!state.records[r.act]||r.turns<state.records[r.act])state.records[r.act]=r.turns;
   gold(48+20*r.act)
  }else{
   r.stage='draft';
   r.offers=shuffle(relics.map((_,i)=>i).filter(i=>!has(i))).slice(0,3)
  }
 }else if(!r.hp){gold(5+r.act*2);r.stage='lost'}
 else{e.hp=Math.min(e.max,e.hp+m.heal);roll()}
 return result
}
function draft(i){
 const r=state.run;if(r.stage!=='draft')return;
 if(i===-1)r.hp=Math.min(maxHP(),r.hp+32);
 else if(r.offers.includes(i)){r.relics.push(i);if(i===15)r.hp+=20}
 else return;
 r.room++;enemy()
}

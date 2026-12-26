import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const helpers=readFileSync('tools.js','utf8').split('const TAU')[1].split('let stored')[0];
const model="let state;const TAU"+helpers+readFileSync('rules.js','utf8');
new Function('assert',model+'\n('+test.toString()+')(assert)')(assert);
function test(assert){
 state=fresh();
 const examples=['12456','11346','11336','11146','23456','11166','33336','66666'];
 examples.forEach((ex,i)=>assert.equal(hand([...ex].map(Number)),i));
 const rand=random(293);const old=Math.random;Math.random=rand;
 begin();let r=state.run;
 assert.equal(score().damage,45);r.lock[0]=true;roll(true);assert.equal(r.dice[0],4);roll(true);assert.ok(!roll(true));
 r.dice[4]=6;shift(4);assert.equal(r.dice[4],1);shift(3);assert.ok(!r.focus);
 r.hp=1;r.enemy.hp=100;attack(false);assert.equal(r.stage,'lost');assert.ok(state.gold>0);
 state=fresh();let runs=0;
 while(state.cleared<8&&runs<75){
  begin(state.cleared);runs++;r=state.run;
  while(r.stage!=='lost'&&r.stage!=='win'&&r.turns<100){
   if(r.stage==='draft'){draft(r.offers[0]);continue}
   const dice=r.dice;
   while(r.rolls&&score().h<3&&score().damage<r.enemy.hp){
    r.lock=r.dice.map(v=>r.dice.filter(n=>n===v).length>=2);
    if(!roll(true))break
   }
   if(r.focus){
    let v=score().damage,best=-1;
    for(let i=0;i<5;i++){
     const prev=r.dice[i];r.dice[i]=prev%6+1;
     if(score().damage>v+5){v=score().damage;best=i}
     r.dice[i]=prev
    }
    if(best>=0)shift(best)
   }
   const guard=score().loss>=r.hp&&score(true).damage>intent().heal;
   const expected=score(guard),prev=r.hp;
   attack(guard);
   if(r.stage==='duel')assert.equal(r.hp,Math.min(maxHP(),prev+expected.heal)-expected.loss)
  }
  for(let n=0;n<4;n++)for(const i of [1,2,0,3,4,5])buy(i)
 }
 Math.random=old;
 console.log('Dice, holds, tricks, previews and',state.cleared,'woods in',runs,'runs. Gear:',state.gear);
 assert.equal(state.cleared,8)
}

const ink='#271529',butter='#ffe7a2';
const palettes=[
 ['#392247','#c75b5b','#ffc473','#6a3043'],['#291739','#a43767','#ff8780','#682349'],
 ['#132945','#246081','#73ebbd','#1a4e58'],['#233165','#777ab8','#a2eeff','#363967'],
 ['#401d3c','#c73f2e','#ffa740','#6e273c'],['#271947','#864b97','#f293fd','#432753'],
 ['#173151','#307798','#ffc79d','#204466'],['#080d2a','#353673','#d4808d','#282047']
];
function tree(x,y,k,col){
 at(x,y,k);path('M-4 0L-3 -23H-25L-13 -44H-20L-9 -64H-15L0 -97L15 -64H9L20 -44H13L25 -23H3L5 0Z',col);back()
}
function mushroom(x,y,k,col){
 at(x,y,k);
 box(-2,-11,5,12,2,butter,ink,1);
 path('M-10 -9Q0 -26 10 -9Q0 -6 -10 -9Z',col,ink,1);circle(-2,-13,1.7,butter);circle(4,-11,1,butter);back()
}
function raccoon(x,y,k,t,a=0){
 at(x,y,k,a);
 at(-6,-19,1,Math.sin(t*3)*.12);
 path('M0 8C-26 15 -53 1 -43 -27Q-40 -33 -33 -26Q-16 -5 0 -11Z','#9391af',ink,3);
 path('M-44 -19L-30 -23L-22 -16L-43 -7Z M-37 1L-17 -13L-10 -11L-22 9Z','#46415e');back();
 for(const i of [-1,1])oval(i*11,-6,8,6,'#412132',ink,2);
 const bob=Math.sin(t*3)*1.4;c.translate(0,bob);
 path('M-16 -36Q-14 -28 -25 -9Q-1 1 22 -10L12 -33Z','#247b84',ink,3);
 path('M-19 -14Q0 -8 18 -15L21 -11Q0 -4 -22 -10Z','#ffc15c');
 for(const i of [-1,1]){
  circle(i*21,-59,11,'#9ea6bb',ink,3);
  circle(i*21,-59,6,'#6a4558')
 }
 path('M-30 -39Q-30 -68 -1 -67Q27 -67 30 -40L34 -34Q19 -17 0 -22Q-20 -20 -34 -34Z','#aaa3a9',ink,3);
 path('M-32 -35Q0 -47 32 -35Q14 -12 -17 -25Z M-8 -48L0 -60L9 -46Z','#fff2d3');
 for(const i of [-1,1]){
  oval(i*14,-41,14,10,'#433346',null,1,i*-.31);
  oval(i*12+2,-42,4,5,ink);circle(i*12+3,-44,1.7,'white');
  oval(i*20,-34,3.5,1.9,'#e57979')
 }
 oval(2,-34,4,3,ink);path('M-2 -30Q2 -25 6 -30',null,ink,1.4);
 path('M-19 -26Q0 -18 18 -26L16 -18L-4 -15L-19 -20L-36 -17L-30 -24L-40 -28Z','#ea5342',ink,2);
 circle(3,-20,4,butter,ink,1.5);
 at(21,-18,1,.48+Math.sin(t*3)*.08);
 path('M-5 -7L-4 -32L0 -42L5 -32L5 -7Z','#d3f6ff',ink,2);
 path('M0 -38L4 -31L4 -8H0Z','#82a7c5');
 box(-10,-9,20,5,2,'#ffc55a',ink,1.5);circle(0,0,6,'#735063',ink,2);back();back()
}
function monster(x,y,k,id,t){
 at(x,y,k);
 const kind=id%4,big=id>3;
 const [body,light]=[['#df4941','#ffaf68'],['#6eab55','#cbef71'],['#7752a7','#da87e3'],['#8a6e71','#c4ad8a']][kind];
 const bob=Math.sin(t*3.2)*2;
 for(const i of [-1,1])oval(i*12,-4,8,5,ink);
 c.translate(0,bob-(kind===2?11:0));
 if(kind===2)for(const i of [-1,1]){
  at(15*i,-23,1,i*Math.sin(t*10)*.3);c.scale(i,1);
  path('M0 1Q10 -22 37 -20Q26 -10 32 5Q17 1 16 13Q6 9 0 17Z',body,ink,2.5);back()
 }
 if(kind===3){
  box(-24,-54,48,51,9,body,ink,3);box(-21,-52,40,15,6,light);
  for(const i of [-1,1])box(i*28-8,-24,17,20,5,body,ink,2)
 }else{
  if(kind===2)for(const i of [-1,1])poly([[i*22,-53],[i*26,-24],[i*4,-33]],light,ink,3);
  path('M-27 -11Q-27 -45 0 -45Q26 -45 27 -11Q20 2 0 -3Q-23 1 -27 -11Z',kind?body:'#f2bc84',ink,3);
  oval(-11,-34,8,4,'#ffffff44',null,1,-.38)
 }
 if(!kind){
  path('M-35 -30 Q-21 -74 9 -63Q24 -60 36 -30Q0 -22 -35 -30Z',body,ink,3);
  for(const [dx,dy,r] of [[-17,-43,6],[16,-44,5],[-1,-55,7]])circle(dx,dy,r,butter)
 }
 if(kind===1){
  path('M0 -42Q-18 -45 -15 -58Q-2 -58 0 -42Q3 -60 20 -55Q14 -43 0 -42Z',light,ink,2)
 }
 for(const i of [-1,1]){
  oval(i*11,-19,5.8,6.7,'#ffe792');circle(i*11-2,-19,3.4,ink);
  line(i*5,-23,i*18,-28,ink,3.6)
 }
 path('M-6 -9L-3 -14L1 -11L5 -14',null,ink,2.2);
 if(big){
  at(0,kind===0?-61:-50,1,-.14);path('M-14 0L-19 -19L-8 -12L0 -24L8 -12L19 -19L14 0Z','#ffc94d',ink,2.5);
  circle(0,-9,4,'#e7315c',ink,1);back()
 }back()
}
function thumbnail(id){if(id==='hero')raccoon(0,34,.91,0);else monster(0,35,.8,+id,0)}
function badge(){rect(-40,-40,80,80,grad(-40,80,'#ea9e46','#a73c48'));raccoon(-3,46,1.2,1)}
function scene(t,amount){
 const r=state.run,colors=palettes[r.act%8],[top,mid,base,forest]=colors;
 rect(0,0,360,202,grad(0,166,top,mid,base));
 glow(175,78,92,'#ffdb8877');circle(175,78,33,'#ffdea6');
 for(let i=0;i<26;i++)star(i*113%360,6+i*17%72,1.7+Math.sin(t+i),'#ffe7bc');
 for(let j=0;j<2;j++){
  for(let i=0;i<9;i++)oval(i*55,157,55,44+Math.sin(i*5+j*3)*23,j?forest:mid);
  for(let i=0;i<15;i++)tree(i*27,163,.45+j*.2+Math.cos(i*4)*.19,j?ink:forest)
 }
 for(const i of [0,1]){at(i*360,0);if(i)c.scale(-1,1);
  path('M0 0H21L25 44L59 14L85 0H93L61 27L23 67Q12 126 44 172H0Z',ink);
  for(let j=0;j<6;j++)oval(j*15,9,22,17+12*Math.sin(2*j),ink);
  back()
 }
 rect(0,164,360,39,grad(164,39,forest,ink));
 for(let i=0;i<39;i++)oval(56*i%360,167+Math.sin(i)*3,12,6,i%2?mid:forest);
 for(const x of [18,40,320,338,173])mushroom(x,177,x%3*.2+.69,mid);
 oval(88,168,51,8,'#180f27af');oval(266,168,50,8,'#180f27af');
 const sy=clamp(c.canvas.height/c.canvas.width*360/202,.55,1.12);
 at(86+amount*64,166);c.scale(sy,1);raccoon(0,0,1.35,t,amount*.27);back();
 const e=r.enemy;
 if(e.hp>0||amount){at(265+amount*11,166);c.scale(sy,1);monster(0,0,e.id>=4?1.48:1.35,e.id,t);back()}
 if(amount){
  at(218,119,amount,-.6);path('M-70 10Q-10 -40 65 -10Q0 -25 -70 20Z','#fffdbb');star(9,-18,29);back()
 }
 for(let i=0;i<18;i++)circle((41*i+t*6)%360,66+(23*i+Math.cos(t+i)*8)%116,1.3,'#fffaba')
}

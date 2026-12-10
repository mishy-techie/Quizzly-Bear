const CATS={
animals:{n:'Animals',e:'🐾',q:[
['How many hearts does an octopus have?','3',['1','2','4'],'Three hearts and blue blood. Very fancy.'],
['What do you call a group of flamingos?','A flamboyance',['A parade','A pink-tank','A splash'],'A flamboyance. Of course it is.'],
['Which animal has fingerprints almost like ours?','Koala',['Panda','Otter','Raccoon'],'Even detectives would struggle to tell them apart!'],
['How long can a snail sleep in dry weather?','Up to 3 years',['3 hours','3 days','3 weeks'],'That is the ultimate nap.'],
['What color is a polar bear’s skin?','Black',['Pink','White','Gray'],'The fur looks white, but the skin underneath is black.'],
['Which is the fastest land animal?','Cheetah',['Lion','Horse','Kangaroo'],'It can hit about 100 km/h in short sprints.'],
['What is a baby kangaroo called?','Joey',['Cub','Pup','Kit'],'Joeys hang out in mum’s pouch for months.'],
['Which bird can fly backwards?','Hummingbird',['Eagle','Owl','Pigeon'],'Wings flapping dozens of times per second help it reverse.']]},
science:{n:'Space & Science',e:'🔬',q:[
['Which planet is called the Red Planet?','Mars',['Venus','Jupiter','Mercury'],'Rusty iron in the soil gives it the red color.'],
['Which gas do plants take in from the air?','Carbon dioxide',['Oxygen','Helium','Nitrogen'],'They breathe it in and give oxygen back. Thanks, plants!'],
['How many bones does an adult human have?','206',['150','300','99'],'Babies have more, but some bones fuse as they grow.'],
['What is the hardest natural material?','Diamond',['Gold','Iron','Quartz'],'Diamonds can scratch almost anything.'],
['Which star is closest to Earth?','The Sun',['Sirius','Polaris','Betelgeuse'],'Yep, the Sun is a star. A very close one.'],
['What force keeps us stuck to the ground?','Gravity',['Magnetism','Static','Wind'],'Without it, we would float away like balloons.'],
['Which planet is famous for its big rings?','Saturn',['Mars','Earth','Mercury'],'Its rings are mostly chunks of ice and rock.'],
['At what temperature (°C) does water boil at sea level?','100',['50','90','212'],'212 is the answer in Fahrenheit. Sneaky!']]},
geo:{n:'Geography',e:'🌍',q:[
['Which is the largest ocean?','Pacific',['Atlantic','Indian','Arctic'],'It covers more area than all the land on Earth combined.'],
['On which continent is the Sahara Desert?','Africa',['Asia','Australia','South America'],'It is the largest hot desert in the world.'],
['What is the capital of Japan?','Tokyo',['Kyoto','Osaka','Seoul'],'Kyoto was the old capital, but Tokyo is it today.'],
['Which country is shaped like a boot?','Italy',['Spain','Greece','Portugal'],'It even looks like it’s kicking Sicily.'],
['Which is the smallest continent?','Australia',['Europe','Antarctica','South America'],'Sometimes it is called Oceania.'],
['What is the capital of Australia?','Canberra',['Sydney','Melbourne','Perth'],'Lots of people guess Sydney. Gotcha!'],
['Mount Everest is part of which mountain range?','Himalayas',['Alps','Andes','Rockies'],'The Himalayas are home to the tallest peaks on Earth.'],
['What is the capital of Canada?','Ottawa',['Toronto','Vancouver','Montreal'],'Toronto is bigger, but Ottawa is the capital.']]},
food:{n:'Food',e:'🍕',q:[
['Which fruit is about 25% air, so it floats?','Apple',['Banana','Grape','Lemon'],'Apple bobbing is basically science.'],
['Which country is pizza originally from?','Italy',['USA','France','Greece'],'Naples is famous for being the birthplace of pizza.'],
['What is guacamole mainly made from?','Avocado',['Kiwi','Lime','Cucumber'],'Add chips for maximum happiness.'],
['Which food can last for thousands of years if sealed?','Honey',['Milk','Bread','Butter'],'Jars of edible honey have been found in ancient tombs.'],
['Which nut is used to make marzipan?','Almond',['Peanut','Walnut','Cashew'],'Almonds plus sugar equals a very sweet treat.'],
['The nori wrapped around sushi is made from what?','Seaweed',['Spinach','Paper','Cabbage'],'It is dried, pressed seaweed. Yum!'],
['Which vegetable can make you cry when you cut it?','Onion',['Carrot','Potato','Cucumber'],'A gas released when you slice it stings your eyes.'],
['Which super-pricey spice comes from crocus flowers?','Saffron',['Paprika','Cinnamon','Turmeric'],'Every flower gives only a few tiny threads.']]}
};
const RIGHT=['Bear-y impressive! 🍯','Nailed it! Even my cubs knew that.','Paw-some answer!','You’re on a roll, like a log down a hill!','Honey, you’re good!','Roar-some! 🎉'];
const WRONG=['Oh bear… not quite.','That’s a bear-ly miss!','Don’t worry, I once mistook a rock for a salmon.','Oops! Time for a honey break.','Close, but no honeycomb.','Even grizzlies mess up sometimes.'];
const LATE=['Zzz… did you hibernate?','Time’s up! The salmon swam away.','Too slow! I’ve seen sloths faster.'];
const RANKS=[[0,'Sleepy Cub 😴'],[.4,'Honey Hunter 🍯'],[.7,'Grizzly Genius 🧠'],[.9,'Quizzly Champion 👑']];
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const $=id=>document.getElementById(id);
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
let cat='mix',pool=[],i=0,score=0,streak=0,right=0,tleft=15,ttot=15,tm=null,locked=true,u50=false,ut=false,cur=null,soundOn=true,AC=null,best={};
try{best=JSON.parse(store.get('qb-best')||'{}')||{}}catch(e){}

function tone(f,d=.12,t=0,type='sine'){
  if(!soundOn)return;
  try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended')AC.resume();
  const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;
  o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(.16,s);g.gain.exponentialRampToValueAtTime(.001,s+d);
  o.connect(g);g.connect(AC.destination);o.start(s);o.stop(s+d)}catch(e){}
}
function sfx(k){
  if(k==='ok'){tone(660,.14,0,'triangle');tone(880,.2,.1,'triangle')}
  else if(k==='no'){tone(240,.2,0,'sawtooth');tone(180,.25,.15,'sawtooth')}
  else if(k==='win')[523,659,784,1047,1319].forEach((f,x)=>tone(f,.18,x*.11,'triangle'));
  else if(k==='tick')tone(900,.04,0,'square');
  else if(k==='help')tone(740,.15);
}
function confetti(){
  if(reduced())return;
  const e=['🍯','🐻','🌲','⭐','✨'];
  for(let x=0;x<26;x++){
    const s=document.createElement('span');s.className='fall';
    s.textContent=e[x%e.length];s.style.left=Math.random()*95+'vw';
    s.style.animationDelay=Math.random()*.8+'s';
    document.body.appendChild(s);setTimeout(()=>s.remove(),3200);
  }
}
function setTheme(t){document.documentElement.dataset.theme=t;store.set('qb-theme',t);$('themeBtn').textContent=t==='dark'?'☀️ Light':'🌙 Dark'}
function setSound(on){soundOn=on;store.set('qb-sound',on?'1':'0');$('soundBtn').textContent=on?'🔊 Sound on':'🔇 Sound off'}
function show(id){['menu','game','end'].forEach(s=>{$(s).classList.toggle('hide',s!==id);if(s===id)$(s).style.display=s==='end'?'':'flex'})}
function bear(c,t){const b=$('bear');b.className='';void b.offsetWidth;if(c)b.className=c;$('say').textContent=t}

function menu(){
  const t=$('topics');t.innerHTML='';
  Object.entries(CATS).forEach(([k,c])=>{
    const b=document.createElement('button');
    b.innerHTML='<span>'+c.e+'</span>'+c.n+'<small>'+(best[k]!=null?'Best: '+best[k]:'8 questions')+'</small>';
    b.onclick=()=>start(k);t.appendChild(b);
  });
  const m=document.createElement('button');m.className='mix';
  m.innerHTML='<span>🎲</span>Surprise Mix<small>'+(best.mix!=null?'Best: '+best.mix:'10 random questions')+'</small>';
  m.onclick=()=>start('mix');t.appendChild(m);
  show('menu');
}
function start(k){
  cat=k;
  const all=Object.values(CATS).flatMap(c=>c.q);
  pool=k==='mix'?shuffle(all).slice(0,10):shuffle(CATS[k].q);
  i=0;score=0;streak=0;right=0;u50=false;ut=false;
  show('game');next();
}
function next(){
  if(i>=pool.length)return finish();
  const q=pool[i];
  cur={ans:q[1],fact:q[3],opts:shuffle([q[1],...q[2]])};
  $('qn').textContent=(i+1)+'/'+pool.length;$('sc').textContent=score;$('stk').textContent=streak;
  $('q').textContent=q[0];$('fact').textContent='';$('next').classList.add('hide');
  const a=$('ans');a.innerHTML='';
  cur.opts.forEach((o,x)=>{
    const b=document.createElement('button');
    b.innerHTML='<i>'+'ABCD'[x]+'</i><span></span>';b.lastChild.textContent=o;
    b.onclick=()=>answer(x);a.appendChild(b);
  });
  $('l50').disabled=u50;$('lt').disabled=ut;
  bear('',i===0?'Let’s go! Pick the right answer.':pick(['Next one! 🐾','Ooh, tricky!','Think hard, little cub.']));
  tleft=ttot=15;locked=false;clearInterval(tm);paint();
  tm=setInterval(()=>{
    tleft-=.1;paint();
    if(tleft<=5&&Math.abs(tleft-Math.round(tleft))<.05&&tleft>0.2)sfx('tick');
    if(tleft<=0){clearInterval(tm);answer(-1)}
  },100);
}
function paint(){
  $('fill').style.transform='scaleX('+Math.max(0,Math.min(1,tleft/ttot))+')';
  $('fill').classList.toggle('low',tleft<=5);
}
function answer(x){
  if(locked)return;locked=true;clearInterval(tm);
  const bs=[...$('ans').children],ok=x>=0&&cur.opts[x]===cur.ans;
  bs.forEach((b,n)=>{b.disabled=true;if(cur.opts[n]===cur.ans)b.classList.add('ok');else if(n===x)b.classList.add('bad');else b.classList.add('dim')});
  if(ok){
    streak++;right++;
    const pts=10+Math.ceil(Math.max(0,tleft)/3)+(streak>=3?3:0);score+=pts;
    bear('hop',pick(RIGHT)+' +'+pts);sfx('ok');
  }else{
    streak=0;bear('shk',x<0?pick(LATE):pick(WRONG));sfx('no');
  }
  $('sc').textContent=score;$('stk').textContent=streak;
  $('fact').textContent='🍯 '+cur.fact;
  i++;const n=$('next');n.textContent=i>=pool.length?'See results 🏆':'Next ➜';n.classList.remove('hide');n.focus({preventScroll:true});
}
function finish(){
  const pct=right/pool.length,rk=[...RANKS].reverse().find(r=>pct>=r[0])[1];
  const isBest=best[cat]==null||score>best[cat];
  if(isBest){best[cat]=score;store.set('qb-best',JSON.stringify(best))}
  $('eb').textContent=score+' pts';$('er').textContent=rk;
  $('ep').textContent='You got '+right+' of '+pool.length+' right'+(isBest?'. New best score! 🏅':'.');
  show('end');
  if(pct>=.7||isBest){confetti();sfx('win')}else sfx('ok');
}
$('next').onclick=next;
$('again').onclick=()=>start(cat);
$('menuBtn').onclick=menu;
$('l50').onclick=()=>{
  if(locked||u50)return;u50=true;$('l50').disabled=true;sfx('help');
  const w=[...$('ans').children].filter((b,n)=>cur.opts[n]!==cur.ans);
  shuffle(w).slice(0,2).forEach(b=>{b.disabled=true;b.classList.add('dim')});
  bear('','Two silly answers swam away! 🐟');
};
$('lt').onclick=()=>{
  if(locked||ut)return;ut=true;$('lt').disabled=true;sfx('help');
  tleft+=8;ttot+=8;paint();bear('','Honey break! +8 seconds 🍯');
};
document.addEventListener('keydown',e=>{
  if(locked||$('game').classList.contains('hide'))return;
  const n=+e.key;if(n>=1&&n<=4){const b=$('ans').children[n-1];if(b&&!b.disabled)answer(n-1)}
});
$('themeBtn').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
$('soundBtn').onclick=()=>{setSound(!soundOn);tone(660,.1)};
setTheme(store.get('qb-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
setSound(store.get('qb-sound')!=='0');
menu();

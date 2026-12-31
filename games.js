'use strict';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const unique=a=>[...new Set(a.map(String))];
const animals=['🐱','🐶','🐰','🐼','🐨','🦊','🐻','🐸','🐧','🦉','🐘','🦒'];
const plants=['🌷','🌻','🌹','🌸','🌼','🍁','🌿','🍀','🌵','🌾'];
const fruits=['🍎','🍊','🍌','🍇','🍓','🍐','🍉','🍒','🍑','🥝'];
const objects=[...animals,...plants,...fruits];
const groups=['記憶','注意','計算','言葉','空間','判断'];
const games=[
['pairs','絵合わせ','記憶','🃏'],['digits','数字を覚える','記憶','🔢'],['animalMemory','動物を覚える','記憶','🐾'],['position','場所を覚える','記憶','📍'],
['odd','仲間外れ','注意','🌷'],['find','同じ絵を探す','注意','🔎'],['count','いくつある？','注意','🍎'],['letterFind','文字を探す','注意','🔍'],
['add','足し算','計算','➕'],['sub','引き算','計算','➖'],['shop','お買い物','計算','🛒'],['compare','大きい数字','計算','🔢'],
['proverb','ことわざ','言葉','📖'],['word','言葉を並べる','言葉','✏️'],['name','動植物の名前','言葉','🌿'],['kanji','漢字の読み','言葉','📚'],
['direction','矢印の向き','空間','🧭'],['mirror','左右を考える','空間','↔️'],['pattern','模様の続き','空間','🧩'],['shape','形を見分ける','空間','🔶'],
['order','順番に押す','判断','👆'],['category','仲間分け','判断','🍀'],['sequence','数字の続き','判断','🔢'],['routine','次にすること','判断','☕']
].map(([id,name,group,icon])=>({id,name,group,icon}));
const gameMap=Object.fromEntries(games.map(g=>[g.id,g]));
const bank={
proverb:[['猿も木から','落ちる','登る','笑う','走る'],['花より','団子','魚','山','空'],['石の上にも','三年','一日','一月','十日'],['犬も歩けば','棒に当たる','花が咲く','雨が降る','空を飛ぶ'],['急がば','回れ','止まれ','眠れ','走れ'],['笑う門には','福来る','雪が降る','風が吹く','鳥が鳴く'],['七転び','八起き','三歩','五分','六年'],['河童の','川流れ','山登り','空飛び','花見'],['継続は','力なり','夢なり','雨なり','花なり'],['ちりも積もれば','山となる','海となる','星となる','川となる'],['二兎を追う者は','一兎をも得ず','二兎を得る','山に登る','海を渡る'],['良薬は口に','苦し','甘し','冷たし','美し']],
word:[['さ・く・ら','さくら','くらさ','らさく','くさら'],['み・か・ん','みかん','かんみ','んみか','かみん'],['す・ず・め','すずめ','ずめす','めすず','すめず'],['ひ・ま・わ・り','ひまわり','まひわり','りわまひ','わりひま'],['た・ん・ぽ・ぽ','たんぽぽ','ぽんたぽ','ぽぽたん','んたぽぽ'],['あ・じ・さ・い','あじさい','じあいさ','さいじあ','いあさじ'],['つ・ば・め','つばめ','めつば','ばめつ','つめば'],['か・た・つ・む・り','かたつむり','たかつむり','むりかたつ','りむつたか'],['こ・す・も・す','こすもす','すもすこ','もすこす','すこすも'],['ほ・た・る','ほたる','たるほ','るほた','ほるた']],
name:[['🐘','ぞう','きりん','うさぎ','ぱんだ'],['🌻','ひまわり','さくら','すみれ','ばら'],['🐧','ペンギン','つばめ','からす','すずめ'],['🍇','ぶどう','りんご','もも','みかん'],['🦒','きりん','ぞう','しか','うま'],['🌷','チューリップ','たんぽぽ','ひまわり','あさがお'],['🐰','うさぎ','ねこ','いぬ','きつね'],['🍓','いちご','すいか','りんご','なし'],['🌵','サボテン','まつ','さくら','うめ'],['🦉','ふくろう','すずめ','つる','はと'],['🐼','パンダ','コアラ','うさぎ','さる'],['🍌','バナナ','レモン','りんご','ぶどう']],
kanji:[['山','やま','かわ','うみ','そら'],['鳥','とり','うま','ねこ','いぬ'],['花','はな','くさ','き','みず'],['森','もり','はやし','やま','たに'],['海','うみ','いけ','かわ','みず'],['桜','さくら','うめ','まつ','もも'],['蝶','ちょう','はち','とんぼ','せみ'],['雲','くも','あめ','ゆき','かぜ'],['湖','みずうみ','うみ','かわ','いずみ'],['紅葉','もみじ','さくら','つばき','うめ'],['燕','つばめ','すずめ','はと','つる'],['蒲公英','たんぽぽ','ひまわり','あじさい','すみれ']],
routine:[['お茶を飲むために、カップにお茶を入れました。次は？','飲む','靴を履く','洗濯する','傘をさす'],['外は雨です。出かけるときに持つものは？','傘','はさみ','お皿','枕'],['花の土が乾いています。何をしますか？','水をやる','火をつける','砂糖を入れる','靴を履く'],['手を洗うために水でぬらしました。次は？','石けんで洗う','靴を履く','本を閉じる','料理を食べる'],['郵便を出すために封筒に手紙を入れました。次は？','封をする','お湯を沸かす','窓を開ける','花を植える'],['夜、寝る前に部屋を暗くしたい。何をする？','照明を消す','窓を洗う','靴を磨く','本を買う'],['冷たい飲み物を入れる器は？','コップ','靴','かばん','帽子'],['買い物を終えてレジで何をしますか？','代金を払う','歌を歌う','歯を磨く','洗濯する']]
};
const recentBank={};
function getBank(id,l){let a=bank[id];let pool=id==='kanji'?a.slice(0,Math.min(a.length,4+l*2)):a;let last=recentBank[id]||[];let options=pool.filter(x=>!last.includes(x[0]));if(!options.length)options=pool;let x=pick(options);recentBank[id]=[x[0],...last].slice(0,3);return x}
function choice(prompt,stim,answer,others,l,extra={}){let n=l===1?3:4;let opts=shuffle(unique(others).filter(x=>x!==String(answer))).slice(0,n-1);return {type:'choice',prompt,stim:String(stim),answer:String(answer),opts:shuffle([String(answer),...opts]),...extra}}
function numeric(prompt,stim,a,l){let d=shuffle([a-1,a+1,a-2,a+2,a-3,a+3,a+5].filter(x=>x>=0));return choice(prompt,stim,a,d,l)}
function generate(id,l){l=Math.max(1,Math.min(5,l));let a,b,c,arr,ans,idx,x,y,n,grid;
switch(id){
case'pairs':n=[2,3,4,6,8][l-1];arr=shuffle(objects).slice(0,n);return {type:'pairs',prompt:'同じ絵を2枚ずつ見つけましょう。',tiles:shuffle([...arr,...arr]),n};
case'digits':n=l+1;ans=Array.from({length:n},()=>rand(0,9)).join('');arr=[];for(let i=0;i<n;i++){let s=ans.split('');s[i]=String((+s[i]+rand(1,9))%10);arr.push(s.join(''))}while(unique(arr).length<3){arr.push(Array.from({length:n},()=>rand(0,9)).join(''))}return choice('数字を思い出して選びましょう。','',ans,arr,l,{memory:ans.split('').join('　'),memorize:'数字を覚えてください。'});
case'animalMemory':n=Math.min(5,l+1);arr=shuffle(animals).slice(0,n);ans=pick(arr);return choice('覚えた動物はどれですか？','',ans,shuffle(animals.filter(z=>!arr.includes(z))),l,{memory:arr.join(' '),memorize:'動物を覚えてください。',emoji:true});
case'position':n=l>2?4:3;idx=rand(0,n*n-1);grid=Array(n*n).fill('·');grid[idx]='🌷';return {type:'choice',prompt:'花があった場所を選びましょう。',stim:'',answer:String(idx),opts:grid.map((_,i)=>String(i)),labels:grid.map(()=> '□'),cols:n,memoryGrid:grid,memoryCols:n,memorize:'花の場所を覚えてください。'};
case'odd':n=l>2?4:3;[x,y]=shuffle(l<3?plants:objects).slice(0,2);idx=rand(0,n*n-1);arr=Array(n*n).fill(x);arr[idx]=y;return {type:'choice',prompt:'1つだけ違う絵を選びましょう。',stim:'',answer:String(idx),opts:arr.map((_,i)=>String(i)),labels:arr,cols:n,emoji:true};
case'find':n=l>3?4:3;arr=shuffle(objects).slice(0,n*n>objects.length?objects.length:n*n);idx=rand(0,arr.length-1);return {type:'choice',prompt:'同じ絵を探しましょう。',stim:arr[idx],answer:String(idx),opts:arr.map((_,i)=>String(i)),labels:arr,cols:n,emoji:true};
case'count':n=rand(2,4+l);x=pick(fruits);y=pick(animals);arr=shuffle([...Array(n).fill(x),...Array(rand(1,l+1)).fill(y)]);return numeric(x+' はいくつありますか？',arr.join(' '),n,l);
case'letterFind':n=l>2?4:3;x=pick(['あ','き','ぬ','め','さ']);y=({あ:'お',き:'さ',ぬ:'め',め:'ぬ',さ:'き'})[x];idx=rand(0,n*n-1);arr=Array(n*n).fill(y);arr[idx]=x;return {type:'choice',prompt:'「'+x+'」を探しましょう。',stim:'',answer:String(idx),opts:arr.map((_,i)=>String(i)),labels:arr,cols:n};
case'add':a=rand(1,l<3?5:l*8);b=rand(1,l===1?5:l*5);return numeric('答えを選びましょう。',a+' ＋ '+b,a+b,l);
case'sub':a=rand(3,l<3?10:l*10);b=rand(1,a);return numeric('答えを選びましょう。',a+' − '+b,a-b,l);
case'shop':a=rand(1,l+3)*100;b=rand(1,l+2)*100;return choice('合計はいくらですか？','🍎 '+a+'円\n🍊 '+b+'円',(a+b)+'円',[a+b+100,a+b-100,a+b+200,a+b+300].map(v=>v+'円'),l);
case'compare':arr=unique(Array.from({length:20},()=>rand(1,l===1?20:l*30))).slice(0,l===1?3:4);ans=Math.max(...arr.map(Number));return choice('一番大きな数字はどれですか？','',ans,arr,l);
case'proverb':case'word':case'name':case'kanji':case'routine':x=getBank(id,l);return choice(({proverb:'ことわざの続きを選びましょう。',word:'正しい言葉を選びましょう。',name:'この絵の名前は何ですか？',kanji:'漢字の読みを選びましょう。',routine:x[0]})[id],id==='routine'?'':id==='word'?shuffle(x[0].split('・')).join('　'):x[0],x[1],x.slice(2),l);
case'direction':arr=['↑','↓','←','→'];idx=rand(0,3);return choice('矢印はどちらを向いていますか？',arr[idx],['上','下','左','右'][idx],['上','下','左','右'],l);
case'mirror':x=pick(['←','→','↖','↗','↙','↘'].slice(0,l<3?2:6));ans=({'←':'→','→':'←','↖':'↗','↗':'↖','↙':'↘','↘':'↙'})[x];return choice('左右を反対にすると、どの矢印になりますか？',x,ans,['←','→','↑','↓','↖','↗','↙','↘'],l);
case'pattern':arr=shuffle(['●','▲','■','◆','★']).slice(0,l<3?2:3);n=arr.length*2+rand(0,arr.length-1);return choice('次に来る形はどれですか？',Array.from({length:n},(_,i)=>arr[i%arr.length]).join(' ')+' ？',arr[n%arr.length],['●','▲','■','◆','★'],l);
case'shape':arr=['●','▲','■','◆','★'];idx=rand(0,l===1?2:4);return choice('同じ形を選びましょう。',arr[idx],arr[idx],arr,l);
case'order':n=l+3;return {type:'order',prompt:'1から順番に数字を押しましょう。',tiles:shuffle(Array.from({length:n},(_,i)=>i+1)),n};
case'category':x=pick([animals,plants,fruits]);ans=pick(x);arr=shuffle([animals,plants,fruits].filter(z=>z!==x).flat());return choice(({[animals]:'動物',[plants]:'植物',[fruits]:'果物'})[x]+'を選びましょう。','',ans,arr,l,{emoji:true});
case'sequence':a=rand(1,l+3);b=l===1?1:rand(1,l);n=4;return numeric('次に来る数字は何ですか？',Array.from({length:n},(_,i)=>a+i*b).join('　')+'　？',a+n*b,l);
default:throw Error(id)}}

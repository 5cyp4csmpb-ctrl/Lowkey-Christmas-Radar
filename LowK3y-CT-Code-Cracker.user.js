// ==UserScript==
// @name         LowK3y CT Code Cracker
// @namespace    lowk3y-industries
// @version      1.0.0
// @updateURL    https://raw.githubusercontent.com/5cyp4csmpb-ctrl/Lowkey-Christmas-Radar/main/LowK3y-CT-Code-Cracker.user.js
// @downloadURL  https://raw.githubusercontent.com/5cyp4csmpb-ctrl/Lowkey-Christmas-Radar/main/LowK3y-CT-Code-Cracker.user.js
// @description  Manual Christmas Town combination chest helper. No network or game automation.
// @match        https://www.torn.com/christmas_town.php*
// @match        https://torn.com/christmas_town.php*
// @grant        none
// @run-at       document-end
// ==/UserScript==
(() => {
  'use strict';
  if (document.getElementById('lk-ct-code-cracker')) return;
  const POLICY = {"g":"123","n":{"0":{"g":"456","n":{"0":{"g":"789","n":{"13":{"g":"897"},"14":{"g":"879"},"16":{"g":"987"},"22":{"g":"798"}}},"1":{"g":"678","n":{"10":{"g":"869"},"11":{"g":"968"},"12":{"g":"769"},"13":{"g":"867"},"14":{"g":"768"},"19":{"g":"689"},"20":{"g":"698"},"21":{"g":"697"},"22":{"g":"687"},"24":{"g":"679"}}},"2":{"g":"786","n":{"5":{"g":"896"},"8":{"g":"986"},"11":{"g":"976"},"14":{"g":"876"},"20":{"g":"796"}}},"3":{"g":"578","n":{"10":{"g":"895"},"12":{"g":"795"},"13":{"g":"785"},"15":{"g":"975"},"16":{"g":"875"},"19":{"g":"589"},"20":{"g":"598"},"21":{"g":"597"},"22":{"g":"587"},"24":{"g":"579"}}},"4":{"g":"768","n":{"3":{"g":"695"},"4":{"g":"685"},"6":{"g":"569"},"7":{"g":"865"},"8":{"g":"568"},"12":{"g":"675"},"15":{"g":"567"},"24":{"g":"765"}}},"5":{"g":"178","n":{"0":{"g":"596"},"1":{"g":"586"},"6":{"g":"576"}}},"6":{"g":"758","n":{"7":{"g":"859"},"8":{"g":"958"},"15":{"g":"957"},"16":{"g":"857"},"24":{"g":"759"}}},"7":{"g":"178","n":{"0":{"g":"659"},"2":{"g":"658"},"3":{"g":"657"}}},"8":{"g":"178","n":{"0":{"g":"956"},"1":{"g":"856"},"3":{"g":"756"}}},"9":{"g":"748","n":{"4":{"g":"894"},"7":{"g":"849"},"8":{"g":"948"},"12":{"g":"974"},"13":{"g":"874"},"15":{"g":"947"},"16":{"g":"847"},"21":{"g":"794"},"22":{"g":"784"},"24":{"g":"749"}}},"10":{"g":"678","n":{"9":{"g":"964"},"10":{"g":"864"},"12":{"g":"764"},"18":{"g":"649"},"19":{"g":"684"},"20":{"g":"648"},"21":{"g":"647"},"24":{"g":"674"}}},"11":{"g":"178","n":{"0":{"g":"946"},"1":{"g":"846"},"3":{"g":"746"}}},"12":{"g":"578","n":{"9":{"g":"945"},"10":{"g":"845"},"12":{"g":"745"},"18":{"g":"549"},"19":{"g":"584"},"20":{"g":"548"},"21":{"g":"547"},"24":{"g":"574"}}},"13":{"g":"564","n":{"13":{"g":"645"}}},"14":{"g":"546"},"15":{"g":"178","n":{"0":{"g":"954"},"1":{"g":"854"},"3":{"g":"754"}}},"16":{"g":"654"},"18":{"g":"478","n":{"19":{"g":"489"},"20":{"g":"498"},"21":{"g":"497"},"22":{"g":"487"},"24":{"g":"479"}}},"19":{"g":"178","n":{"0":{"g":"469"},"2":{"g":"468"},"3":{"g":"467"}}},"20":{"g":"178","n":{"0":{"g":"496"},"1":{"g":"486"},"6":{"g":"476"}}},"21":{"g":"178","n":{"0":{"g":"495"},"1":{"g":"485"},"6":{"g":"475"}}},"22":{"g":"465"},"24":{"g":"178","n":{"0":{"g":"459"},"2":{"g":"458"},"3":{"g":"457"}}}}},"1":{"g":"456","n":{"0":{"g":"378","n":{"10":{"g":"839"},"11":{"g":"938"},"12":{"g":"739"},"13":{"g":"837"},"14":{"g":"738"},"19":{"g":"389"},"20":{"g":"398"},"21":{"g":"397"},"22":{"g":"387"},"24":{"g":"379"}}},"1":{"g":"378","n":{"9":{"g":"639"},"11":{"g":"638"},"12":{"g":"637"},"18":{"g":"369"},"20":{"g":"368"},"21":{"g":"367"}}},"2":{"g":"378","n":{"9":{"g":"936"},"10":{"g":"836"},"12":{"g":"736"},"18":{"g":"396"},"19":{"g":"386"},"24":{"g":"376"}}},"3":{"g":"738","n":{"3":{"g":"395"},"4":{"g":"385"},"6":{"g":"539"},"7":{"g":"835"},"8":{"g":"538"},"12":{"g":"375"},"15":{"g":"537"},"24":{"g":"735"}}},"4":{"g":"365","n":{"14":{"g":"635"}}},"5":{"g":"536"},"6":{"g":"178","n":{"0":{"g":"359"},"2":{"g":"358"},"3":{"g":"357"}}},"8":{"g":"356"},"9":{"g":"378","n":{"9":{"g":"934"},"10":{"g":"834"},"12":{"g":"734"},"18":{"g":"349"},"19":{"g":"384"},"20":{"g":"348"},"21":{"g":"347"},"24":{"g":"374"}}},"10":{"g":"364","n":{"14":{"g":"634"}}},"11":{"g":"346"},"12":{"g":"345","n":{"13":{"g":"534"}}},"15":{"g":"354"},"18":{"g":"178","n":{"0":{"g":"439"},"2":{"g":"438"},"3":{"g":"437"}}},"20":{"g":"436"},"21":{"g":"435"}}},"2":{"g":"456","n":{"0":{"g":"783","n":{"5":{"g":"893"},"8":{"g":"983"},"11":{"g":"973"},"14":{"g":"873"},"20":{"g":"793"}}},"1":{"g":"678","n":{"9":{"g":"963"},"10":{"g":"863"},"12":{"g":"763"},"18":{"g":"693"},"19":{"g":"683"},"24":{"g":"673"}}},"3":{"g":"178","n":{"0":{"g":"593"},"1":{"g":"583"},"6":{"g":"573"}}},"4":{"g":"563"},"6":{"g":"178","n":{"0":{"g":"953"},"1":{"g":"853"},"3":{"g":"753"}}},"7":{"g":"653"},"9":{"g":"178","n":{"0":{"g":"943"},"1":{"g":"843"},"3":{"g":"743"}}},"10":{"g":"643"},"12":{"g":"543"},"18":{"g":"178","n":{"0":{"g":"493"},"1":{"g":"483"},"6":{"g":"473"}}},"19":{"g":"463"},"24":{"g":"453"}}},"3":{"g":"456","n":{"0":{"g":"278","n":{"10":{"g":"892"},"12":{"g":"792"},"13":{"g":"782"},"15":{"g":"972"},"16":{"g":"872"},"19":{"g":"289"},"20":{"g":"298"},"21":{"g":"297"},"22":{"g":"287"},"24":{"g":"279"}}},"1":{"g":"768","n":{"3":{"g":"692"},"4":{"g":"682"},"6":{"g":"269"},"7":{"g":"862"},"8":{"g":"268"},"12":{"g":"672"},"15":{"g":"267"},"24":{"g":"762"}}},"2":{"g":"178","n":{"0":{"g":"296"},"1":{"g":"286"},"6":{"g":"276"}}},"3":{"g":"278","n":{"9":{"g":"592"},"10":{"g":"582"},"15":{"g":"572"},"18":{"g":"295"},"19":{"g":"285"},"24":{"g":"275"}}},"4":{"g":"265","n":{"16":{"g":"562"}}},"6":{"g":"278","n":{"9":{"g":"952"},"10":{"g":"852"},"12":{"g":"752"},"18":{"g":"259"},"20":{"g":"258"},"21":{"g":"257"}}},"7":{"g":"652"},"8":{"g":"256"},"9":{"g":"278","n":{"9":{"g":"942"},"10":{"g":"842"},"12":{"g":"742"},"18":{"g":"249"},"19":{"g":"284"},"20":{"g":"248"},"21":{"g":"247"},"24":{"g":"274"}}},"10":{"g":"264","n":{"13":{"g":"642"}}},"11":{"g":"246"},"12":{"g":"245","n":{"16":{"g":"542"}}},"15":{"g":"254"},"18":{"g":"178","n":{"0":{"g":"492"},"1":{"g":"482"},"6":{"g":"472"}}},"19":{"g":"462"},"24":{"g":"452"}}},"4":{"g":"456","n":{"0":{"g":"738","n":{"3":{"g":"392"},"4":{"g":"382"},"6":{"g":"239"},"7":{"g":"832"},"8":{"g":"238"},"12":{"g":"372"},"15":{"g":"237"},"24":{"g":"732"}}},"1":{"g":"362","n":{"14":{"g":"632"}}},"2":{"g":"236"},"3":{"g":"235","n":{"16":{"g":"532"}}},"6":{"g":"352"},"9":{"g":"234","n":{"13":{"g":"342"}}},"18":{"g":"432"}}},"5":{"g":"145","n":{"0":{"g":"678","n":{"0":{"g":"293"},"1":{"g":"283"},"6":{"g":"273"},"9":{"g":"263"}}},"1":{"g":"253"},"6":{"g":"243"}}},"6":{"g":"456","n":{"0":{"g":"728","n":{"7":{"g":"829"},"8":{"g":"928"},"15":{"g":"927"},"16":{"g":"827"},"24":{"g":"729"}}},"1":{"g":"178","n":{"0":{"g":"629"},"2":{"g":"628"},"3":{"g":"627"}}},"2":{"g":"178","n":{"0":{"g":"926"},"1":{"g":"826"},"3":{"g":"726"}}},"3":{"g":"578","n":{"9":{"g":"925"},"10":{"g":"825"},"12":{"g":"725"},"18":{"g":"529"},"20":{"g":"528"},"21":{"g":"527"}}},"4":{"g":"625"},"5":{"g":"526"},"9":{"g":"178","n":{"0":{"g":"924"},"1":{"g":"824"},"3":{"g":"724"}}},"10":{"g":"624"},"12":{"g":"524"},"18":{"g":"178","n":{"0":{"g":"429"},"2":{"g":"428"},"3":{"g":"427"}}},"20":{"g":"426"},"21":{"g":"425"}}},"7":{"g":"145","n":{"0":{"g":"678","n":{"0":{"g":"329"},"2":{"g":"328"},"3":{"g":"327"},"9":{"g":"326"}}},"2":{"g":"325"},"3":{"g":"324"}}},"8":{"g":"145","n":{"0":{"g":"678","n":{"0":{"g":"923"},"1":{"g":"823"},"3":{"g":"723"},"18":{"g":"623"}}},"1":{"g":"523"},"3":{"g":"423"}}},"9":{"g":"456","n":{"0":{"g":"718","n":{"4":{"g":"891"},"7":{"g":"819"},"8":{"g":"918"},"12":{"g":"971"},"13":{"g":"871"},"15":{"g":"917"},"16":{"g":"817"},"21":{"g":"791"},"22":{"g":"781"},"24":{"g":"719"}}},"1":{"g":"678","n":{"9":{"g":"961"},"10":{"g":"861"},"12":{"g":"761"},"18":{"g":"619"},"19":{"g":"681"},"20":{"g":"618"},"21":{"g":"617"},"24":{"g":"671"}}},"2":{"g":"178","n":{"9":{"g":"916"},"10":{"g":"816"},"12":{"g":"716"}}},"3":{"g":"578","n":{"9":{"g":"915"},"10":{"g":"815"},"12":{"g":"715"},"18":{"g":"519"},"19":{"g":"581"},"20":{"g":"518"},"21":{"g":"517"},"24":{"g":"571"}}},"4":{"g":"561","n":{"13":{"g":"615"}}},"5":{"g":"516"},"6":{"g":"178","n":{"9":{"g":"951"},"10":{"g":"851"},"12":{"g":"751"}}},"7":{"g":"651"},"9":{"g":"718","n":{"3":{"g":"941"},"4":{"g":"841"},"6":{"g":"914"},"7":{"g":"814"},"21":{"g":"741"},"24":{"g":"714"}}},"10":{"g":"614","n":{"22":{"g":"641"}}},"12":{"g":"514","n":{"22":{"g":"541"}}},"18":{"g":"718","n":{"3":{"g":"491"},"4":{"g":"481"},"6":{"g":"419"},"8":{"g":"418"},"12":{"g":"471"},"15":{"g":"417"}}},"19":{"g":"461"},"20":{"g":"416"},"21":{"g":"415"},"24":{"g":"451"}}},"10":{"g":"456","n":{"0":{"g":"378","n":{"9":{"g":"931"},"10":{"g":"831"},"12":{"g":"731"},"18":{"g":"319"},"19":{"g":"381"},"20":{"g":"318"},"21":{"g":"317"},"24":{"g":"371"}}},"1":{"g":"361","n":{"14":{"g":"631"}}},"2":{"g":"316"},"3":{"g":"315","n":{"13":{"g":"531"}}},"6":{"g":"351"},"9":{"g":"314","n":{"22":{"g":"341"}}},"18":{"g":"431"}}},"11":{"g":"145","n":{"9":{"g":"678","n":{"0":{"g":"913"},"1":{"g":"813"},"3":{"g":"713"},"18":{"g":"613"}}},"10":{"g":"513"},"12":{"g":"413"}}},"12":{"g":"456","n":{"0":{"g":"278","n":{"9":{"g":"912"},"10":{"g":"812"},"12":{"g":"712"},"18":{"g":"219"},"19":{"g":"281"},"20":{"g":"218"},"21":{"g":"217"},"24":{"g":"271"}}},"1":{"g":"261","n":{"13":{"g":"612"}}},"2":{"g":"216"},"3":{"g":"215","n":{"16":{"g":"512"}}},"6":{"g":"251"},"9":{"g":"214","n":{"22":{"g":"241"}}},"18":{"g":"412"}}},"13":{"g":"123","n":{"13":{"g":"231","n":{"13":{"g":"312"}}}}},"14":{"g":"213"},"15":{"g":"145","n":{"9":{"g":"678","n":{"0":{"g":"921"},"1":{"g":"821"},"3":{"g":"721"},"18":{"g":"621"}}},"10":{"g":"521"},"12":{"g":"421"}}},"16":{"g":"321"},"18":{"g":"456","n":{"0":{"g":"178","n":{"19":{"g":"189"},"20":{"g":"198"},"21":{"g":"197"},"22":{"g":"187"},"24":{"g":"179"}}},"1":{"g":"178","n":{"18":{"g":"169"},"20":{"g":"168"},"21":{"g":"167"}}},"2":{"g":"178","n":{"18":{"g":"196"},"19":{"g":"186"},"24":{"g":"176"}}},"3":{"g":"178","n":{"18":{"g":"195"},"19":{"g":"185"},"24":{"g":"175"}}},"4":{"g":"165"},"6":{"g":"178","n":{"18":{"g":"159"},"20":{"g":"158"},"21":{"g":"157"}}},"8":{"g":"156"},"9":{"g":"748","n":{"3":{"g":"194"},"4":{"g":"184"},"6":{"g":"149"},"8":{"g":"148"},"12":{"g":"174"},"15":{"g":"147"}}},"10":{"g":"164"},"11":{"g":"146"},"12":{"g":"145"},"15":{"g":"154"}}},"19":{"g":"145","n":{"18":{"g":"678","n":{"0":{"g":"139"},"2":{"g":"138"},"3":{"g":"137"},"9":{"g":"136"}}},"20":{"g":"135"},"21":{"g":"134"}}},"20":{"g":"145","n":{"18":{"g":"678","n":{"0":{"g":"193"},"1":{"g":"183"},"6":{"g":"173"},"9":{"g":"163"}}},"19":{"g":"153"},"24":{"g":"143"}}},"21":{"g":"145","n":{"18":{"g":"678","n":{"0":{"g":"192"},"1":{"g":"182"},"6":{"g":"172"},"9":{"g":"162"}}},"19":{"g":"152"},"24":{"g":"142"}}},"22":{"g":"132"},"24":{"g":"145","n":{"18":{"g":"678","n":{"0":{"g":"129"},"2":{"g":"128"},"3":{"g":"127"},"9":{"g":"126"}}},"20":{"g":"125"},"21":{"g":"124"}}}}};
  const all = [];
  for (let a=1;a<=9;a++) for (let b=1;b<=9;b++) for (let c=1;c<=9;c++)
    if (a!==b && b!==c && a!==c) all.push(''+a+b+c);
  const feedback = (guess, answer) => [...guess].reduce((v,d,i)=>v*3+(answer[i]===d?2:answer.includes(d)?1:0),0);
  let node=POLICY, history=[], marks=[null,null,null], candidates=all.slice(), finished=false, message='';
  const host=document.createElement('div');
  host.id='lk-ct-code-cracker';
  document.body.appendChild(host);
  const root=host.attachShadow({mode:'open'});
  root.innerHTML=`
    <style>
      :host{all:initial;display:block;font:15px -apple-system,BlinkMacSystemFont,Arial,sans-serif;color:#f5f6fa}
      *{box-sizing:border-box}
      button{font:inherit;cursor:pointer;color:inherit;touch-action:manipulation}
      #launch{position:fixed;right:9px;top:31%;z-index:2147483646;background:#131b22;color:#ffc76b;border:1px solid #bb924c;border-radius:12px;padding:12px 10px;box-shadow:0 4px 20px #0007;font-weight:800;letter-spacing:.05em}
      #panel{position:fixed;z-index:2147483647;left:50%;top:50%;transform:translate(-50%,-50%);width:min(370px,calc(100vw - 24px));max-height:calc(100dvh - 32px);overflow:auto;background:#121a21;border:1px solid #42515b;border-radius:16px;box-shadow:0 12px 50px #000a;padding:15px}
      [hidden]{display:none!important}
      header{display:flex;justify-content:space-between;align-items:center;gap:8px}
      .brand{font-size:11px;letter-spacing:.16em;color:#ffc76b;font-weight:800}
      h2{font-size:20px;line-height:1.1;margin:4px 0 0}
      #close{background:#26333d;border:0;border-radius:9px;width:43px;height:42px;font-size:24px}
      #body{margin-top:14px}
      .top{display:flex;justify-content:space-between;color:#a9b9c7;font-size:12px}
      .digits{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
      .digit{display:flex;align-items:center;justify-content:center;font-size:36px;font-weight:800;background:#25323c;color:#f6f9fc;border-radius:10px;height:56px;border:1px solid #40505d}
      .digit[data-val="0"]{background:#562a2e;border-color:#d46b71}
      .digit[data-val="1"]{background:#66491b;border-color:#f2b95c}
      .digit[data-val="2"]{background:#15533c;border-color:#64d39a}
      .pick{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
      .pick button{font-weight:800;border:1px solid transparent;border-radius:7px;min-height:40px;font-size:15px;padding:0}
      .red{background:#562a2e;color:#ffb5b9}.amber{background:#674819;color:#ffdb8a}.green{background:#15533c;color:#a4f5c8}
      .pick button[aria-pressed="true"]{border:2px solid white}
      .hint{font-size:12px;color:#b8c6d0;margin:8px 0;line-height:1.4}
      .actions{display:flex;gap:7px;margin-top:12px}
      .actions button{min-height:43px;border:1px solid #40505d;background:#26333d;border-radius:9px;padding:8px 10px;font-weight:700}
      .actions .main{flex:1;background:#ffcc74;color:#17212a;border-color:#ffcc74}
      button:disabled{opacity:.45;cursor:default}
      .history{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}
      .attempt{display:flex;gap:2px;font-size:12px;font-weight:700}
      .attempt span{padding:4px 6px;border-radius:4px}
      .notice{margin-top:10px;font-size:13px;color:#ffd38c;line-height:1.4}
      .success{font-size:25px;color:#a4f5c8;font-weight:800;margin:10px 0}
    </style>
    <button id="launch" aria-label="Open LowK3y Code Cracker">🔓 LK</button>
    <section id="panel" hidden aria-label="LowK3y Code Cracker">
      <header><div><div class="brand">LOWK3Y INDUSTRIES</div><h2>CT Code Cracker</h2></div><button id="close" aria-label="Hide solver">×</button></header>
      <div id="body"></div>
    </section>`;
  const panel=root.getElementById('panel'), body=root.getElementById('body'), launcher=root.getElementById('launch');
  launcher.addEventListener('click',()=>{panel.hidden=false;launcher.hidden=true;render();});
  root.getElementById('close').addEventListener('click',()=>{panel.hidden=true;launcher.hidden=false;});
  const colors=['red','amber','green'], symbols=['✕','↔','✓'], names=['Red – absent','Amber – wrong position','Green – correct position'];
  function render(){
    let html='';
    if(finished){
      html='<div class="success">'+(message==='opened'?'Chest cracked! 🔓':'No attempts left')+'</div><div class="hint">'+(message==='opened'?'Nice work. Start a new chest whenever you find one.':'Some codes are indistinguishable before the final guess. Start a new chest when ready.')+'</div>';
    }else{
      html='<div class="top"><span>Attempt '+(history.length+1)+' / 4</span><span>'+candidates.length+' possible code'+(candidates.length===1?'':'s')+'</span></div>';
      const final=history.length===3;
      html+='<div class="hint">'+(final?'Final guess — enter this in Torn.':'Enter this combination in Torn, then record the three colours.')+'</div>';
      html+='<div class="digits">'+[...node.g].map((d,i)=>'<div class="digit" data-val="'+marks[i]+'">'+d+'</div>').join('')+'</div>';
      html+='<div class="digits">'+[0,1,2].map(i=>'<div class="pick">'+colors.map((cl,v)=>'<button class="'+cl+'" data-pos="'+i+'" data-color="'+v+'" aria-label="Digit '+(i+1)+': '+names[v]+'" aria-pressed="'+(marks[i]===v)+'">'+symbols[v]+'</button>').join('')+'</div>').join('')+'</div>';
      html+='<div class="hint">✕ Red = absent · ↔ Amber = wrong spot · ✓ Green = correct spot</div>';
      if(final&&candidates.length>1)html+='<div class="notice">Last attempt: '+candidates.length+' codes still fit. '+node.g+' is an equally likely choice.</div>';
      html+='<div class="actions"><button class="main" id="apply" '+(marks.some(v=>v===null)?'disabled':'')+'>'+ (final?'Record result':'Next combination')+'</button></div>';
      if(message)html+='<div class="notice">'+message+'</div>';
    }
    if(history.length)html+='<div class="history">'+history.map(h=>'<div class="attempt">'+[...h.guess].map((d,i)=>'<span class="'+colors[h.marks[i]]+'">'+d+'</span>').join('')+'</div>').join('')+'</div>';
    html+='<div class="actions"><button id="undo" '+(!history.length?'disabled':'')+'>Undo</button><button id="reset">New chest</button><button id="hide">Hide</button></div>';
    body.innerHTML=html;
    body.querySelectorAll('[data-pos]').forEach(btn=>btn.addEventListener('click',()=>{marks[Number(btn.dataset.pos)]=Number(btn.dataset.color);message='';render();}));
    body.querySelector('#apply')?.addEventListener('click',apply);
    body.querySelector('#undo').addEventListener('click',undo);
    body.querySelector('#reset').addEventListener('click',()=>{if(history.length&&!finished&&!window.confirm('Clear current chest?'))return;node=POLICY;history=[];marks=[null,null,null];candidates=all.slice();finished=false;message='';render();});
    body.querySelector('#hide').addEventListener('click',()=>{panel.hidden=true;launcher.hidden=false;});
  }
  function apply(){
    if(finished || marks.some(v=>v===null))return;
    const key=marks.reduce((acc,x)=>acc*3+x,0);
    const next=candidates.filter(a=>feedback(node.g,a)===key);
    if(!next.length){message='Those colours contradict earlier results. Check the colours or undo a guess.';render();return;}
    history.push({guess:node.g,marks:marks.slice(),previousNode:node,previousCandidates:candidates});
    candidates=next;
    if(key===26){finished=true;message='opened';}
    else if(history.length>=4){finished=true;message='failed';}
    else if(node.n&&node.n[key]){node=node.n[key];message='';}
    else {finished=true;message='failed';}
    marks=[null,null,null];render();
  }
  function undo(){
    if(!history.length)return;
    const h=history.pop();node=h.previousNode;candidates=h.previousCandidates;marks=h.marks.slice();finished=false;message='';render();
  }
  render();
})();

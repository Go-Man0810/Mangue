/* ============================================================
   ★★★ CUSTOMIZATION — edit everything personal here ★★★
   ============================================================ */
const CONFIG = {
  herName: "Manasa",              // ← her name
  yourName: "Gowtham",        // ← your name (used in letter/signature)
  anniversary: "2026-04-03",       // ← the day it all began (YYYY-MM-DD)
  startLabel: "Since April 3, 2026", // ← label shown under hero
  herBirthday: "2009-02-10",       // ← her birthday (YYYY-MM-DD)
  yourBirthday: "2006-11-08",      // ← your birthday (YYYY-MM-DD)
};

/* Content pools */
const TIMELINE = [
  { date:"The Beginning", title:"The Day We Met", text:"That day was not just a day; it was a miracle. The phone call, the sound of your voice, the night we spent talking for so long—everything about it was a miracle.<br><br>That day is so special that no other day in my life could ever replace it. It was the longest phone call of my life, and I never imagined that there would be even longer calls after that.<br><br>But somehow, my soul already knew that you were my soulmate, even before April 3. The moment I heard your voice, my soul found its home, found its peace. The search was finally over on April 3. Completely.<br><br>That day, we both felt a strange connection between us. It was something neither of us had ever experienced before. We could feel it, but we couldn't quite understand what was happening. There was this unspoken feeling lingering in the background, growing stronger with every passing moment.<br><br>We started sharing so many things that day. What began as an ordinary conversation after 2 PM slowly turned into something special. As the hours passed — 3 PM, 6 PM, 9 PM, 11 PM — that strange feeling kept growing. The little spark between us slowly began to glow, and eventually, it started turning into a flame.<br><br>Even while talking casually, we began dropping little hints. Neither of us could ignore what we were feeling anymore. As time went by, the night arrived, and somehow, words were no longer enough to express what was happening between us.<br><br>It felt as though our connection had moved beyond the physical world, from bones and blood to something much deeper — a connection of souls. We weren't saying much, but somehow, our souls were speaking for us. All we could do was softly whisper each other's names.<br><br>With every passing moment, that connection grew stronger. And finally, we both understood what that strange feeling had been all along.<br><br>Its midnight, and I couldn't able to hold back my feelings anymore. I wasn't waiting for a perfectly planned moment, nor had I prepared a grand proposal. When that moment arrived, my heart spoke before my mind could even think.<br><br><span class='tl-quote'>&ldquo;Ithey mari life full-ah irukalama?&rdquo;</span><br><br>And just like that, the soul's search finally came to an end. It is simply intertwined with yours, forever.", verse:"&ldquo;I have found the one whom my soul loves.&rdquo;<br><span class='tl-ref'>Song of Solomon 3:4</span>", emoji:"✨" },
  { date:"Milestone", title:"Our First Adventure", text:"Our first adventure wasn't just a phrase; it was truly an adventure. The day I met you on your terrace was nothing less than a movie scene. You literally turned me into Spider-Man that day!<br><br>Before making that jump onto your terrace, I got to see your face up close. I was overwhelmed with fear and happiness, with just one desire—to see you closer, touch you, and feel your presence. I had this desperate feeling of bringing our rib cages together, as if I had finally found the missing piece of my own rib in you.<br><br>I kept thinking for so long while you waited downstairs on your terrace, carrying a little hope mixed with fear. Suddenly, my soul couldn't resist anymore, and before I could overthink it, I made that jump!<br><br>We had a thousand questions running through our minds. We were nervous and scared, but neither of us wanted to waste a single second. We had waited long enough to finally be together.<br><br>When I approached you for our first hug, you stepped back a little out of anxiety. For a moment, we stood silently, looking into each other's eyes, overwhelmed by fear and emotions. I was nervous too, so I gently took your hand and placed it against my chest, letting you feel what words couldn't express, and that was your first touch.<br><br>And somehow, that little moment changed everything. As you felt my heartbeat, the distance between us slowly disappeared. We moved closer, and finally, I felt as though I had found the missing piece of my own rib in your embrace.<br><br>Slowly, our first hug turned into our first passionate kiss. It wasn't just a kiss; it was the moment when everything we had felt from a distance finally became real.<br><br>That was the day our connection grew stronger than ever. Our first terrace adventure wasn't just a memory; it was the day all our waiting finally turned into reality.", verse:"&ldquo;Two are better than one.&rdquo;<br><span class='tl-ref'>Ecclesiastes 4:9</span>", emoji:"🌙" },
  { date:"Milestone", title:"Effortlessly Us", text:"There are so many little moments between us that I could never fit them all into words. We laughed endlessly, had countless silly conversations, made fun of people, and shared the kind of happiness that comes when two people are completely comfortable with each other. We became so open that we could share almost anything without the fear of being judged. We never had to pretend; we could simply be ourselves and enjoy every little moment.<br><br>One of my favourite things is how desperately we both want to share everything that happens in our day or life. The funniest part is our little competition: \"Iru, naan soldren first!\" \"Illa, naan soldren first!\" 😂 We both want to tell our stories first, and sometimes we barely have enough time to share everything. Neither of us can resist keeping those little incidents and funny stories to ourselves.<br><br>I still remember how uncontrollably we laughed at the sound of Deepak's burp, that was hilarious 😭😂. And there are more funny moments we have with each other, sometimes we used to make fun of our each families, and there are time when we laughed until we said \"Vaai valikuthu\", Those gibberish words we used to speak, the ridiculous conversations, and the funny faces we made, doing these things without even a little embarrassment—we had our own little world of madness!<br><br>I absolutely love how comfortable we are with each other. We don't always need romantic conversations or special occasions to feel happy. Sometimes, our silliest jokes and most meaningless conversations become our most precious memories.<br><br>And I especially love your little gestures. The way you do those tiny dance moves whenever you're excited about something is one of the cutest things ever. I still remember how happy and excited you were while getting ready for church for the Harvest Festival. Your little gestures and that beautiful excitement on your face made me think that I wanted to give you countless more moments like that, just to see you that happy again and again.<br><br>I don't just love our big milestones; I love these tiny, silly, ordinary moments just as much. Whether it's fun or romance, everything comes effortlessly to us, while others have to struggle to create the same connection.", verse:"&ldquo;A merry heart doeth good like a medicine.&rdquo;<br><span class='tl-ref'>Proverbs 17:22</span>", emoji:"☕" },
  { date:"Milestone", title:"Our Beautiful Chaos", text:"After all those beautiful moments, we also went through our share of chaos. Even though what we had was beautiful and real, there were times when we fought, argued, and even separated. But somehow, none of those separations lasted beyond 24 hours. Because no matter how much we argued or how complicated things became, our souls always knew one thing: we were each other's home.<br><br>As the days passed, we slowly started understanding each other more deeply. We learned to understand our emotions, our fears, and even the little things that once caused misunderstandings. And through every situation, we never let go of each other's hands.<br><br>Life wasn't always easy for either of us. We faced difficulties at home, in our studies, in our study places, and with family responsibilities. Sometimes, everything seemed to become difficult at the same time. But through it all, we stood beside each other, becoming each other's strength when one of us felt weak, each other's peace when life became overwhelming, and each other's support when everything else felt uncertain.<br><br>We didn't just share the beautiful days; we stood together through the difficult ones too. We learned to balance each other, take care of each other, and grow together. And perhaps that's what makes our connection even more special—not that we never had chaos, but that even in the middle of all that chaos, we kept finding our way back to each other.", verse:"&ldquo;Beareth all things, believeth all things, hopeth all things, endureth all things.&rdquo;<br><span class='tl-ref'>1 Corinthians 13:7</span>", emoji:"💌" },
  { date:"Milestone", title:"When Our Souls Began to Seek Him", text:"As time passed, we began understanding each other more deeply. We shared countless beautiful moments, created so many memories, and grew closer with each passing day. But looking back now, I realise that our closeness wasn't just about spending more time together. We began moving closer to each other because, somewhere along the way, we also started moving closer to God.<br><br>I still remember that day in June when I first told you to read the Bible and pray. That was the very first step we took towards bringing God into our journey. Neither you nor I had planned it, and no third person had told me to do it. Something within me moved that day, and I genuinely believe it was the Holy Spirit guiding me to tell you.<br><br>By then, we had sorted out so many things between us. We started meeting more often, spending more time together, and naturally becoming closer. Yet, deep down, there was still something missing. Neither of us could really understand what it was.<br><br>We had fed our hearts with love, our minds with thoughts of each other, and our lives with beautiful memories. We had brought our hearts and bodies closer, but we hadn't yet learned to nourish our souls with God's Word and His presence. Our souls were still longing for something deeper—a connection that only God could fulfil.<br><br>And I believe that was what we were missing all along.<br><br>The moment we started recognising that and consciously seeking God together, something beautiful began to change. Our connection grew deeper, our understanding became stronger, and our love began finding a different kind of peace. It was no longer just about you and me; it was about God being at the centre of us.", verse:"&ldquo;A threefold cord is not quickly broken.&rdquo;<br><span class='tl-ref'>Ecclesiastes 4:12</span>", emoji:"🙏" },
  { date:"Today & Forever", title:"And We're Just Getting Started", text:"Our story is filled with countless little moments, unexpected adventures, laughter, love, lessons, and memories that I will cherish forever. Somehow, every chapter has made us understand each other a little more and love each other a little deeper. We've experienced so much already, yet I believe the most beautiful moments are still waiting for us.<br><br>There are so many places to explore, memories to create, laughs to share, prayers to pray, and dreams to fulfil together. I don't want our story to be just about the beautiful moments we've already lived; I want it to be about all the beautiful moments we're yet to experience.<br><br>I dream of the future when we'll finally live under the same roof, in our own little house, just the two of us, exploring the world and discovering even more about each other. It's amazing to think that even in this distance-filled place, we've managed to create dozens of beautiful memories. Imagine how many more we'll create when distance is no longer between us!<br><br>There are so many beautiful chapters waiting for us—building our house, travelling together, growing in faith, supporting each other's dreams, and experiencing all those little everyday moments we've wished for, and definitely we are going to build our house in Switzerland.<br><br>And no matter what life brings, I pray that nothing ever comes between the bond we've built. I want us to keep choosing each other, growing together, and keeping God at the centre of everything.<br><br>Our story doesn't end with finding each other. It's about building a lifetime together. It's always going to be GOD, you, and me—through every season, every adventure, every prayer, and every tomorrow. Not just for now, but forever.", verse:"&ldquo;For I know the plans I have for you, to give you hope and a future.&rdquo;<br><span class='tl-ref'>Jeremiah 29:11</span>", emoji:"🚀" },
];

/* ★ Video edits — files live in /public/Edits */
const VIDEOS = [
  { src:"public/Edits/My heart has found its one and only home in you.mp4", cap:"My heart has found its one and only home in you" },
  { src:"public/Edits/No words could ever capture how beautiful you are.mp4", cap:"No words could ever capture how beautiful you are" },
  { src:"public/Edits/Through every season, every storm, it's still you and me.mp4", cap:"Through every season, every storm, it's still you and me" },
  { src:"public/Edits/My God’s greatest blessing.mp4", cap:"My God’s greatest blessing" },
];


const NOTES = [
  "epoavuthu ni sirikuratha call la ketrukiya? oru day evlo bad ah irunthalum adha kekumpodhu avlo comforting ah irukum pattu ma",
  "ni evlo azhaguu teriyuma pattuu?? serious ah onnu soldren ketuko... 'en vaazhvil un pol azhagu evarum kandathilai, kaana povathum illai'",
  "un voice ku na evloo adict teriyuma? un voice ey avlo cute uh bby... 'maargali maadhem pani thuli pol un kural en anbae'",
  "ithu varaikum life la na yarayu romba watch panathu illa, but ni pandra ella chinna chinna vishayathayum na virumbi paakren.. cuz ellamey avlo azhagu di pattuu",
  "you know whatt... i really love the way you care me, literally like 'thaai madiyil thavalugindra kolandhayai pol, un madiyil thavalgiraen en azhagae'",
  "you used to say me.. 'naan un aruginilae dheivam unarugiraen', but whenever i see you... ill be like, 'naan un azhaginilae dheivam unarugiraen', i can feel GOD's work in your beauty",
  "unna love pandrathu oru kanava irundha, na vaazhka mulusoom thoogunalum paravala... because, i love you sooo muchhh pattu ma, no one will ever love you like i do",
];

/* ★ Photo collections — files live in /public/Him Pics and /public/Her Pics.
     Add or remove entries freely; each side cycles through its own list. */
const HIS_PHOTOS = [
  { src:"public/Him Pics/IMG_20261124_202305.jpg", pos:"top" },
  "public/Him Pics/IMG_20261124_200536.jpg",
  "public/Him Pics/IMG_20261124_200600.jpg",
  "public/Him Pics/IMG_20261124_200627.jpg",
  "public/Him Pics/IMG_20261124_200941.jpg",
  "public/Him Pics/IMG_20261124_201910.jpg",
  "public/Him Pics/IMG_20261124_201921.jpg",

  "public/Him Pics/IMG_20261124_201945.jpg",
  "public/Him Pics/20261127_092253.jpg",
  "public/Him Pics/IMG_20261127_211307.jpg",
  "public/Him Pics/IMG_20261127_211930.jpg",
  "public/Him Pics/IMG_20261127_212046.jpg",
].map(p=>typeof p==="string"?{src:p}:p);
const HER_PHOTOS = [
  "public/Her Pics/IMG_20260623_213134_822.jpg",
  "public/Her Pics/IMG_20260623_213419_461.jpg",
  "public/Her Pics/IMG_20260720_191152_363.jpg",

  "public/Her Pics/IMG_20260905_210405_390.jpg",
  "public/Her Pics/IMG_20260905_210405_420.jpg",
  "public/Her Pics/IMG_20260905_210405_647.jpg",
  "public/Her Pics/IMG_20261112_225503_653.jpg",
  "public/Her Pics/IMG_20261112_230538_750.jpg",
  "public/Her Pics/IMG_20261115_031805.jpg",
].map(p=>typeof p==="string"?{src:p}:p);

const FAITH = [
  { t:"Delight in His Word",      r:"Psalm 1:2" },
  { t:"Pray Without Ceasing",     r:"1 Thessalonians 5:17" },
  { t:"Seek First His Kingdom",   r:"Matthew 6:33" },
  { t:"Walk by the Spirit",       r:"Galatians 5:25" },
];
const FAITH_MSGS = [
  "The path begins with a single step, beloved.",
  "Every step you take is seen and cherished.",
  "You're drawing nearer to Him — keep going.",
  "One more step to the cross.",
  "We reached Him together. Well done, beloved.",
];

const LOVE_LETTER = [
  "My dearest Pondati,",
  "",
  "I hope you loved this webpage, my love. As I have already told you, I will always give you the best of myself. If football were my greatest talent, I would play football for you and give you my best performance as a gift. If I were good at painting, I would create a beautiful painting for you. If I were talented at playing music and singing, I would compose a song just for you. But beyond all those things, this is what I am best at right now. So, I wanted to give you the best version of one of my skills as a gift.",
  "",
  "Even if you asked me to play football or sing a song for you, I would still do it, my love. I would do anything for you. I will always do my best to make sure you never feel that anything is lacking in your life with me. And you have never been lacking in any way to me. You have always been, and will always be, perfect in my eyes — the finest creation of my beloved God.",
  "",
  "There are countless things I love about you. I love your talent for singing. Your voice itself is like music — so soothing, soft, and sweet that it brings peace to my soul. I love the way you play the keyboard. And I am your biggest fan when it comes to your artwork and paintings. I genuinely love watching you do the things you are passionate about. I love everything about you.",
  "",
  "The way I love and take care of you today is exactly how I will continue to love and care for you until the very end of my life. I will adore and konchify you just as much as I do now. I will hold your wrinkled hands, tell you how cute they are, and I will konchify same as i used to do now. I will look into your eyes and kiss you, I will play with your cheeks, with your nose and evrything with the same love I have for you today.",
  "",
  "And perhaps, someday, when we have grown old together, you will look at me and say, “This reminds me of how you used to kiss me and konchify me when I was seventeen.” This gonna definitely happen.",
  "",
  "I love you more than words could ever express.",
  "",
  "Perhaps everyone has their own reasons for loving you. Your father loves you because you are his daughter, your sister loves you because she is her sister, your brother loves you because he is her brother, and your friends love you because of the friendships and memories you have built together. Others may love you for different reasons and circumstances that brought you into their lives.",
  "",
  "But I love you because God tied our souls together that night. I do not need any worldly reason to love you. If my love were built upon a worldly reason, it might fade when that reason ceased to exist. But the heavenly knot that God tied between our souls will never come undone.",
  "",
  "My love for you is not bound by circumstances, appearances, time, or age. It is bound by something far greater than anything this world could ever offer.",
  "",
  "And that is why my love for you will never fade, never fail, and never come to an end.",
  "",
  "I will love you through every season of life, through every change, through every passing year, and beyond the boundaries of time itself.",
  "",
  "I will always love you, my love. Not just for a lifetime, but for all eternity.",
];
const LETTER_FINAL = "This is not the end.\nUntil the last page of time — and then we'll turn it together.";

/* ============================================================
   1. UTILITIES
   ============================================================ */
const $  = (s, c=document) => c.querySelector(s);
const $$ = (s, c=document) => [...c.querySelectorAll(s)];
const store = {
  get(k, fb){ try{ const v = localStorage.getItem("love_"+k); return v===null?fb:JSON.parse(v);}catch(e){return fb;} },
  set(k,v){ try{ localStorage.setItem("love_"+k, JSON.stringify(v)); }catch(e){} }
};
const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = matchMedia("(pointer: coarse)").matches;

/* ============================================================
   1b. BACKGROUND MUSIC — loops quietly, pauses while a video
   plays, resumes 2s later (works over file:// and http)
   ============================================================ */
const bgmAudio=new Audio("public/bgm.mp3");
bgmAudio.volume=.32; bgmAudio.preload="auto";
let bgmOn=false, bgmResumeT=null;
function bgmStart(){ if(bgmOn)return; bgmOn=true; bgmAudio.play().catch(()=>{}); }
/* when the track ends, wait 3s then play it again */
bgmAudio.addEventListener("ended",()=>{
  clearTimeout(bgmResumeT);
  bgmResumeT=setTimeout(()=>{ if(bgmOn)bgmAudio.play().catch(()=>{}); },2000);
});
function pauseBgm(){ clearTimeout(bgmResumeT); bgmAudio.pause(); }
function resumeBgm(){
  clearTimeout(bgmResumeT);
  bgmResumeT=setTimeout(()=>{ if(bgmOn)bgmAudio.play().catch(()=>{}); },2000);
}
document.addEventListener("click",bgmStart,{once:true});

/* ============================================================
   2. LOADER → WELCOME
   ============================================================ */
(function initLoader(){
  const fill = $("#loaderFill");
  let p = 0;
  const tick = setInterval(()=>{
    p = Math.min(100, p + Math.random()*14 + 6);
    fill.style.width = p + "%";
    if(p >= 100){ clearInterval(tick); setTimeout(()=>$("#loader").classList.add("done"), 350); }
  }, 180);
})();

/* ============================================================
   3. SOUND ENGINE (Web Audio, procedural)
   ============================================================ */
const Sound = (()=>{
  let ctx=null, muted = store.get("muted", false);
  function ensure(){
    try{
      if(!ctx){ const AC=window.AudioContext||window.webkitAudioContext; if(AC) ctx=new AC(); }
      if(ctx&&ctx.state==="suspended") ctx.resume();
    }catch(e){}
  }
  function tone(freq, dur=.18, type="sine", vol=.15, when=0){
    if(muted) return;
    ensure();
    if(!ctx) return;
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t+.015);
    g.gain.exponentialRampToValueAtTime(.001, t+dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t+dur+.05);
  }
  return {
    get muted(){return muted},
    toggle(){ muted=!muted; store.set("muted",muted); return muted; },
    chime(){ tone(880,.3,"sine",.12); tone(1320,.4,"sine",.08,.08); tone(1760,.5,"sine",.05,.16); },
    pop(){ tone(520,.12,"triangle",.15); tone(780,.15,"sine",.1,.05); },
    heartbeat(){ tone(70,.14,"sine",.3); tone(65,.16,"sine",.25,.22); },
    sparkle(){ tone(1568,.25,"sine",.07); tone(2093,.3,"sine",.05,.07); },
    success(){ [523,659,784,1047].forEach((f,i)=>tone(f,.35,"sine",.1,i*.09)); },
    fail(){ tone(220,.3,"sawtooth",.06); tone(180,.4,"sawtooth",.05,.12); },
  };
})();

/* ============================================================
   4. CUSTOM CURSOR + PARTICLES + FLOATING HEARTS
   ============================================================ */
(function cursor(){
  if(isTouch || prefersReduced) return;
  const dot=$("#cursorDot"), heart=$("#cursorHeart");
  let mx=innerWidth/2,my=innerHeight/2,hx=mx,hy=my;
  addEventListener("mousemove",e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+"px";dot.style.top=my+"px";});
  (function loop(){ hx+=(mx-hx)*.16; hy+=(my-hy)*.16; heart.style.left=hx+"px"; heart.style.top=hy+"px"; requestAnimationFrame(loop); })();
  document.addEventListener("mouseover",e=>{
    if(e.target.closest("a,button,.ve-card,.duo-frame,.faith-item")) heart.classList.add("grow");
  });
  document.addEventListener("mouseout",e=>{
    if(e.target.closest("a,button,.ve-card,.duo-frame,.faith-item")) heart.classList.remove("grow");
  });
})();

(function particles(){
  const cv=$("#particles"), ctx=cv.getContext("2d");
  let W,H,ps=[],running=true;
  const COUNT = isTouch?24:60;
  function resize(){
    const dpr=Math.min(devicePixelRatio||1,2);
    W=innerWidth;H=innerHeight;
    cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function spawn(){ return { x:Math.random()*W, y:Math.random()*H, r:Math.random()*2.2+.6, vy:-(Math.random()*.35+.12), vx:(Math.random()-.5)*.2, a:Math.random()*.5+.15, tw:Math.random()*Math.PI*2, gold:Math.random()<.7, heart:Math.random()<.18 }; }
  function drawHeart(x,y,s,a){
    ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(s/16,s/16);ctx.fillStyle="#f5d67b";
    ctx.beginPath();ctx.moveTo(0,5);
    ctx.bezierCurveTo(-10,-4,-4,-12,0,-6);ctx.bezierCurveTo(4,-12,10,-4,0,5);
    ctx.fill();ctx.restore();
  }
  function frame(t){
    if(!running) return;
    ctx.clearRect(0,0,W,H);
    for(const p of ps){
      p.y+=p.vy;p.x+=p.vx+Math.sin(t/1400+p.tw)*.15;
      if(p.y<-20){Object.assign(p,spawn(),{y:H+20});}
      if(p.x<-20)p.x=W+20; if(p.x>W+20)p.x=-20;
      const tw=p.a*(0.6+0.4*Math.sin(t/700+p.tw));
      if(p.heart) drawHeart(p.x,p.y,p.r*3.2,tw);
      else{ ctx.globalAlpha=tw; ctx.fillStyle=p.gold?"#f5d67b":"#ff8fa3"; ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill(); }
    }
    requestAnimationFrame(frame);
  }
  resize(); addEventListener("resize",resize);
  for(let i=0;i<COUNT;i++){const p=spawn();p.y=Math.random()*H;ps.push(p);}
  document.addEventListener("visibilitychange",()=>{running=!document.hidden; if(running) requestAnimationFrame(frame);});
  requestAnimationFrame(frame);
})();

(function floatHearts(){
  if(isTouch||prefersReduced) return;
  const glyphs=["♥","✦","❦"];
  for(let i=0;i<8;i++){
    const s=document.createElement("span");
    s.className="float-heart"; s.textContent=glyphs[i%3];
    s.style.left=(Math.random()*90)+"vw";
    s.style.setProperty("--fs",(1+Math.random()*1.8)+"rem");
    s.style.setProperty("--col", i%2?"var(--gold)":"var(--rose)");
    s.style.animationDuration=(18+Math.random()*16)+"s";
    s.style.animationDelay=(-Math.random()*30)+"s";
    document.body.appendChild(s);
  }
})();

/* ============================================================
   5. NAV / PROGRESS / MOBILE MENU / TO-TOP / MUTE
   ============================================================ */
(function chrome(){
  const nav=$("#nav"), prog=$("#progress"), toTop=$("#toTop"), menu=$("#mobileMenu"), ham=$("#hamburger");
  let lastY=0;
  addEventListener("scroll",()=>{
    const y=scrollY, h=document.documentElement.scrollHeight-innerHeight;
    prog.style.width=(h>0?(y/h*100):0)+"%";
    nav.classList.toggle("hidden-nav", y>lastY && y>300 && !menu.classList.contains("open"));
    lastY=y;
    toTop.classList.toggle("show", y>600);
  },{passive:true});
  toTop.addEventListener("click",()=>{scrollTo({top:0,behavior:prefersReduced?"auto":"smooth"});Sound.pop();});

  const toggleMenu=open=>{
    menu.classList.toggle("open",open); menu.setAttribute("aria-hidden",!open);
    ham.setAttribute("aria-expanded",open); ham.textContent=open?"✕":"☰";
    document.body.style.overflow=open?"hidden":"";
    $$(".mobile-link",menu).forEach((l,i)=>l.style.transitionDelay=open?(i*.06+"s"):"0s");
  };
  ham.addEventListener("click",()=>{const open=!menu.classList.contains("open");toggleMenu(open);if(open)Sound.pop();});
  $$(".mobile-link",menu).forEach(l=>l.addEventListener("click",()=>toggleMenu(false)));

  const muteBtn=$("#muteBtn");
  const paintMute=()=>muteBtn.textContent=Sound.muted?"🔇":"🔊";
  paintMute();
  muteBtn.addEventListener("click",()=>{
    Sound.toggle(); paintMute();
    if(Sound.muted){ clearTimeout(bgmResumeT); bgmAudio.pause(); }
    else if(bgmOn) bgmAudio.play().catch(()=>{});
    if(!Sound.muted)Sound.chime();
  });

  /* active nav link */
  const links=$$(".nav-link");
  const secs=links.map(l=>$(l.getAttribute("href"))).filter(Boolean);
  const spy=new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ links.forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+e.target.id)); }});
  },{rootMargin:"-45% 0px -50% 0px"});
  secs.forEach(s=>spy.observe(s));
})();

/* ============================================================
   6. REVEAL ON SCROLL
   ============================================================ */
(function reveals(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target);}}),{threshold:.12});
  $$(".reveal,.reveal-left,.reveal-right").forEach(el=>io.observe(el));
})();

/* ============================================================
   7. HERO — letters, date, stats
   ============================================================ */
(function hero(){
  /* staggered letter reveal */
  const title=$("#heroTitle"), text=title.textContent.trim(); title.innerHTML="";
  [...text].forEach((ch,i)=>{
    const s=document.createElement("span");
    s.className="letter"; s.textContent=ch===" "?" ":ch;
    s.style.animationDelay=(.15+i*.045)+"s";
    title.appendChild(s);
  });
  $("#welcomeTitle").textContent=`For ${CONFIG.herName}`;
  $("#heroDate").textContent=CONFIG.startLabel;
  $("#heroSub").innerHTML=`I thank my God every time I remember you <span style="color:var(--gold-light);font-style:italic">— Philippians 1:3</span>`;
  $("#footerName").textContent="my pondati";

  /* days together */
  const start=new Date(CONFIG.anniversary+"T00:00:00");
  const days=Math.max(0,Math.floor((Date.now()-start)/86400000));
  $("#statDays").textContent=days.toLocaleString();

  /* countdowns — next occurrence of each date */
  const daysUntil=(iso)=>{
    const [y,m,d]=iso.split("-").map(Number);
    const now=new Date();
    let next=new Date(now.getFullYear(),m-1,d);
    if(next<=now) next=new Date(now.getFullYear()+1,m-1,d);
    return Math.ceil((next-now)/86400000);
  };
  $("#cdHer").textContent=daysUntil(CONFIG.herBirthday).toLocaleString();
  $("#cdHim").textContent=daysUntil(CONFIG.yourBirthday).toLocaleString();
  $("#cdAnniv").textContent=daysUntil(CONFIG.anniversary).toLocaleString();

  /* love meter animates when dashboard scrolls in */
  const meterIO=new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ $("#loveFill").style.width="97%"; meterIO.disconnect(); }});
  },{threshold:.4});
  meterIO.observe($("#dashboard"));
})();

/* ============================================================
   8. WELCOME ENTER
   ============================================================ */
(function welcome(){
  document.body.style.overflow="hidden"; /* lock scroll behind overlay */
  const btn=$("#enterBtn");
  btn.addEventListener("click",()=>{
    $("#welcome").classList.add("gone"); /* fade first — never block on audio */
    document.body.style.overflow="";      /* unlock scrolling */
    setTimeout(()=>$("#welcome").remove(),1200);
    try{ Sound.ensure(); Sound.chime(); Sound.heartbeat(); }catch(e){}
  });
})();

/* ============================================================
   9. TIMELINE
   ============================================================ */
(function timeline(){
  $("#timelineList").innerHTML=TIMELINE.map((t,i)=>`
    <article class="tl-item ${i%2?"reveal-right":"reveal-left"}">
      <span class="tl-dot" aria-hidden="true"></span>
      <div class="glass tl-card">
        <span class="tl-emoji" aria-hidden="true">${t.emoji}</span>
        <div class="tl-date">${t.date}</div>
        <h3 class="tl-title">${t.title}</h3>
        <p class="tl-text">${t.text}</p>
        ${t.verse?`<div class="tl-verse">${t.verse}</div>`:""}
      </div>
    </article>`).join("");
  /* re-observe dynamically added reveals */
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target);}}),{threshold:.12});
  $$("#timelineList .reveal-left,#timelineList .reveal-right").forEach(el=>io.observe(el));
})();

/* ============================================================
   10. VIDEO EDITS — 3-CARD CAROUSEL
   ============================================================ */
(function edits(){
  const wrap=$("#editsCarousel");
  wrap.innerHTML=VIDEOS.map((v,i)=>`
    <article class="ve-card" data-v="${i}" tabindex="0" role="button" aria-label="Show ${v.cap}">
      <div class="ve-media">
        ${v.src
          ? `<video controls preload="metadata" playsinline disablepictureinpicture disableremoteplayback controlsList="nodownload noplaybackrate" src="${encodeURI(v.src)}"></video><div class="ve-poster" data-cap="${v.cap}"><span class="ve-play">▶</span><span class="ve-tap">Tap to open</span></div>`
          : `<div class="ve-placeholder"><span class="ph-icon">🎬</span><span class="ph-hint">Drop your edit here</span></div>`}
      </div>
      <div class="ve-cap">${v.cap}</div>
    </article>`).join("");

  /* sliding window of 3 around `cur` — works for any number of videos */
  const n=VIDEOS.length;
  let cur=0;
  function apply(){
    const L=(cur-1+n)%n, C=cur, R=(cur+1)%n;
    $$(".ve-card",wrap).forEach(card=>{
      const v=+card.dataset.v;
      const pos = v===C?"center" : v===L?"left" : v===R?"right" : "hidden";
      card.className="ve-card "+pos;
      card.setAttribute("aria-label", pos==="center"?"Now showing: "+VIDEOS[v].cap:"Show "+VIDEOS[v].cap);
    });
  }
  function next(){ cur=(cur+1)%n; apply(); Sound.pop(); }
  function prev(){ cur=(cur-1+n)%n; apply(); Sound.pop(); }

  $("#editsPrev").addEventListener("click",prev);
  $("#editsNext").addEventListener("click",next);
  $$(".ve-card",wrap).forEach(c=>{
    c.addEventListener("click",()=>{ const v=+c.dataset.v; if(v===cur)return; if(v===(cur-1+n)%n)prev(); else next(); });
    c.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();c.click();} });
  });
  apply();

  /* auto-generate a thumbnail — tries a few timestamps, picks the first non-dark frame */
  $$("video",wrap).forEach(v=>{
    const poster=v.parentElement.querySelector(".ve-poster");
    const grabFrame=()=>{
      try{
        const w=v.videoWidth,h=v.videoHeight; if(!w||!h)return null;
        const c=document.createElement("canvas"), scale=480/w;
        c.width=480; c.height=Math.max(1,Math.round(h*scale));
        const ctx=c.getContext("2d"); ctx.drawImage(v,0,0,c.width,c.height);
        const d=ctx.getImageData(0,0,Math.min(64,c.width),Math.min(64,c.height)).data;
        let sum=0,n=0;
        for(let i=0;i<d.length;i+=16){sum+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;n++;}
        return {url:c.toDataURL("image/jpeg",.72),lum:sum/n};
      }catch(e){return null;}
    };
    let times=[],ti=0,done=false;
    const onSeek=()=>{
      if(done)return;
      const r=grabFrame(); if(!r)return;
      if(r.lum<30 && ti<times.length-1){ v.currentTime=times[++ti]; return; }
      done=true; v.removeEventListener("seeked",onSeek);
      v.poster=r.url;
      if(poster)poster.style.backgroundImage=`url(${r.url})`;
    };
    v.addEventListener("loadeddata",()=>{
      const d=v.duration||0;
      times=[0.5,d*0.3,d*0.6].filter(t=>t>0.05&&t<d-0.1);
      if(times.length){ v.currentTime=times[0]; } else onSeek();
    },{once:true});
    v.addEventListener("seeked",onSeek);
  });

  /* big (non-fullscreen) player lightbox */
  const lb=$("#veLightbox"), lbv=$("#veLightboxVideo"), lbc=$("#veLightboxCap");
  const openPlayer=(src,cap,cardVideo)=>{
    lbc.textContent=cap; lbv.src=src; lb.classList.add("open");
    document.body.style.overflow="hidden";
    pauseBgm();
    lbv.play().catch(()=>{});
    if(cardVideo)cardVideo.pause();
  };
  const closePlayer=()=>{
    lb.classList.remove("open"); lbv.pause();
    document.body.style.overflow="";
    resumeBgm();
  };
  lbv.addEventListener("ended",resumeBgm);
  $$(".ve-poster",wrap).forEach(p=>{
    p.addEventListener("click",()=>{
      const card=p.closest(".ve-card"), v=card.querySelector("video");
      openPlayer(v.currentSrc||v.src,p.dataset.cap,v);
    });
  });
  $("#veLightboxX").addEventListener("click",closePlayer);
  lb.addEventListener("click",e=>{ if(e.target===lb)closePlayer(); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&lb.classList.contains("open"))closePlayer(); });
  window.openVideoPlayer=openPlayer; /* shared with the voice section */
})();


/* ============================================================
   12. SPECIAL MOMENTS — TWO-SIDED PHOTO HOLDERS
   ============================================================ */
(function duo(){
  const COLLS={ his:HIS_PHOTOS, her:HER_PHOTOS };

  $$(".duo-side").forEach(side=>{
    const key=side.dataset.side, photos=COLLS[key];
    const frame=$(".duo-frame",side), photo=$(".duo-photo",side);
    let idx=0, revealed=false;

    const show=i=>{
      idx=(i+photos.length)%photos.length;
      /* swap the photo with a soft fade */
      photo.innerHTML=`<img src="${encodeURI(photos[idx].src)}" alt="Memory ${idx+1}" loading="lazy"${photos[idx].pos?` style="object-position:${photos[idx].pos}"`:""}>`;
      photo.style.animation="none"; void photo.offsetWidth; photo.style.animation="";
      Sound.sparkle();
    };

    const open=()=>{
      if(!revealed){
        revealed=true;
        side.classList.add("revealed");
        Sound.chime();
      }else{
        show(idx+1); /* loop to first after last */
      }
    };

    frame.addEventListener("click",open);
    frame.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();open();} });
    show(0);
  });
})();

/* ============================================================
   15. CONFETTI / HEART EXPLOSION
   ============================================================ */
function burstHearts(x,y,count=26){
  const colors=["#ff4d6d","#ff8fa3","#f5d67b","#d4af37","#fff3c4"];
  for(let i=0;i<count;i++){
    const s=document.createElement("span");
    s.className="confetti-heart"; s.textContent=Math.random()<.7?"♥":"✦";
    s.style.left=x+"px"; s.style.top=y+"px";
    s.style.color=colors[i%colors.length];
    const ang=Math.random()*Math.PI*2, dist=90+Math.random()*220;
    s.style.setProperty("--dx",Math.cos(ang)*dist+"px");
    s.style.setProperty("--dy",(Math.sin(ang)*dist-120)+"px");
    s.style.setProperty("--rot",(Math.random()*540-270)+"deg");
    s.style.setProperty("--dur",(1.6+Math.random()*1.6)+"s");
    s.style.fontSize=(1+Math.random()*1.2)+"rem";
    document.body.appendChild(s);
    s.addEventListener("animationend",()=>s.remove());
  }
}

/* ============================================================
   16. HEART CATCHER GAME
   ============================================================ */
(function catcher(){
  const wrap=$("#catcherWrap"), scoreEl=$("#catchScore"), startBtn=$("#catchStart");
  let running=false, score=0, spawnT=null, roundT=null;
  /* one-time reset of the saved best score */
  if(!store.get("catchReset2")){ store.set("catchBest",0); store.set("catchReset2",true); }
  const best=store.get("catchBest",0);
  scoreEl.textContent=`Best: ${best}`;

  function spawnHeart(){
    if(!running)return;
    const h=document.createElement("div");
    h.className="catch-heart";
    h.textContent=["❤️","💖","💗","💘","💝"][Math.floor(Math.random()*5)];
    h.style.left=(Math.random()*92+2)+"%";
    h.style.animationDuration=(5+Math.random()*2.5)+"s"; /* slower fall */
    wrap.appendChild(h);
    const die=()=>{ if(h.classList.contains("caught"))return; h.remove(); };
    h.addEventListener("animationend",die);
    h.addEventListener("click",e=>{
      e.stopPropagation(); if(h.classList.contains("caught"))return;
      h.classList.add("caught"); score++;
      const r=h.getBoundingClientRect();
      Sound.pop(); burstHearts(r.left+r.width/2,r.top,6);
      scoreEl.textContent=`Score: ${score} · Best: ${Math.max(best,score)}`;
      if(score>best){store.set("catchBest",score);}
    });
    h.addEventListener("touchstart",e=>{e.preventDefault();h.click();},{passive:false});
  }
  function endGame(){
    if(!running)return;
    running=false; clearInterval(spawnT); clearTimeout(roundT); clearTimeout(startBtn._t);
    $$(".catch-heart",wrap).forEach(h=>h.remove());
    Sound.success();
    showResult(`Game Over! You caught ${score} heart${score===1?"":"s"}.`);
    startBtn.textContent="Play Again";
  }
  function showResult(msg){
    const d=document.createElement("div"); d.className="game-result"; d.textContent=msg;
    wrap.appendChild(d); setTimeout(()=>d.remove(),3000);
  }
  startBtn.addEventListener("click",()=>{
    clearInterval(spawnT); clearTimeout(roundT); clearTimeout(startBtn._t);
    running=true; score=0;
    $$(".catch-heart",wrap).forEach(h=>h.remove());
    scoreEl.textContent=`Score: 0 · Best: ${best}`;
    startBtn.textContent="Playing…";
    spawnHeart();
    spawnT=setInterval(spawnHeart, 900);
    roundT=setTimeout(()=>{ if(running) endGame(); }, 45000); /* 45s round */
    clearTimeout(startBtn._t); startBtn._t=setTimeout(()=>{ if(running)startBtn.textContent="Play Again"; },45000);
  });
})();

/* ============================================================
   18. RANDOM LOVE NOTE GENERATOR
   ============================================================ */
(function noteGen(){
  const btn=$("#noteGen"), disp=$("#noteDisplay");
  btn.addEventListener("click",()=>{
    let n; do{ n=NOTES[Math.floor(Math.random()*NOTES.length)]; }while(n===disp.dataset.last);
    disp.dataset.last=n;
    disp.style.animation="none"; void disp.offsetWidth; disp.style.animation="";
    disp.textContent="“"+n+"”";
    Sound.sparkle();
  });
})();

/* ============================================================
   19a. FAITH JOURNEY — checkpoints walk to the cross
   ============================================================ */
(function faith(){
  const area=$("#faithArea");
  if(!area)return;
  const saved=store.get("faithDone",[]);
  const done=FAITH.map((_,i)=>!!saved[i]);

  area.innerHTML=`
    <div class="faith-list">
      ${FAITH.map((f,i)=>`
        <label class="faith-item ${done[i]?"done":""}">
          <input type="checkbox" data-i="${i}" ${done[i]?"checked":""} aria-label="${f.t}">
          <span class="faith-check">✓</span>
          <span class="faith-txt"><b>${f.t}</b><i>${f.r}</i></span>
        </label>`).join("")}
    </div>
    <div class="faith-path">
      <div class="faith-line"></div>
      ${FAITH.map((_,i)=>`<span class="faith-dot" data-d="${i}"></span>`).join("")}
      <span class="faith-goal">✝</span>
      <div class="faith-walkers" id="faithWalkers">
        <span class="f-avatar">🧑</span><span class="f-avatar">👩</span>
      </div>
    </div>
    <div class="faith-msg" id="faithMsg"></div>`;

  const walkers=$("#faithWalkers",area), msg=$("#faithMsg",area);
  const dots=$$(".faith-dot",area);
  const TOTAL=FAITH.length;
  dots.forEach((d,i)=>d.style.left=posFor(i+1)+"%");

  function posFor(n){ /* n checkpoints done → 0..1 along the path */
    return 4 + (n/TOTAL)*92; /* keep inside 4%..96% padding */
  }
  function update(){
    const n=done.filter(Boolean).length;
    walkers.style.left=posFor(n)+"%";
    dots.forEach((d,i)=>d.classList.toggle("lit",done[i]));
    msg.textContent=FAITH_MSGS[n];
    if(n===TOTAL){ Sound.chime(); burstHearts(innerWidth/2,innerHeight/2,16); }
  }
  $$("input[type=checkbox]",area).forEach(cb=>{
    cb.addEventListener("change",()=>{
      const i=+cb.dataset.i;
      done[i]=cb.checked;
      cb.closest(".faith-item").classList.toggle("done",cb.checked);
      store.set("faithDone",done);
      update(); Sound.pop();
    });
  });
  update();
})();

/* ============================================================
   19b. POEMS IN MY VOICE — template
   ============================================================ */
(function voice(){
  const frame=$("#voiceFrame");
  if(!frame)return;
  const VOICE_SRC="public/Specially For You -compressed.mp4";
  const open=()=>{
    if(window.openVideoPlayer)
      window.openVideoPlayer(encodeURI(VOICE_SRC),"Specially For You, My Honey",null);
  };
  frame.addEventListener("click",open);
  frame.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();open();} });
})();

/* ============================================================
   22. LOVE LETTER — TYPEWRITER
   ============================================================ */
(function letter(){
  const paper=$("#letterPaper"), sign=$("#letterSign"), final=$("#letterFinal"), skip=$("#letterSkip");
  const fullText=LOVE_LETTER.join("\n");
  let started=false, done=false, timer=null;

  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting&&!started){started=true;type();io.disconnect();}
    });
  },{threshold:.35});
  io.observe(paper);

  function type(){
    let i=0;
    paper.innerHTML='<span class="cursor-blink"></span>';
    const cursorEl=()=>paper.querySelector(".cursor-blink");
    timer=setInterval(()=>{
      if(done)return;
      const ch=fullText[i++];
      if(ch==="\n"){paper.insertAdjacentHTML("beforeend","<br>");}
      else if(ch){paper.insertAdjacentText("beforeend",ch);}
      if(i>=fullText.length)finish();
    },28);
  }
  function finish(){
    done=true; clearInterval(timer);
    paper.innerHTML=fullText.replace(/\n/g,"<br>");
    sign.textContent="— "+CONFIG.yourName+", with all my heart";
    final.innerHTML=LETTER_FINAL.replace(/\n/g,"<br>");
    skip.style.display="none";
    Sound.success(); burstHearts(innerWidth/2,innerHeight*.55,36);
  }
  skip.addEventListener("click",()=>{ if(!done){done=true;clearInterval(timer);finish();} });
})();

// ホームページの下のページの共通の動き（表紙の index.html は自分の script を持つ。メニューだけここを使う）
{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

// メニュー
const sm=$('.sheet-menu'),mb=$('.menu-btn');
if(sm&&mb){mb.addEventListener('click',()=>sm.classList.add('open'));$('.x',sm).addEventListener('click',()=>sm.classList.remove('open'));
  $$('a',sm).forEach(a=>a.addEventListener('click',()=>sm.classList.remove('open')))}

if(!document.body.classList.contains('top')){
// ふわっと出る
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);e.target.dispatchEvent(new Event('shown'))}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv').forEach(el=>{const sib=[...el.parentElement.children].filter(x=>x.classList.contains('rv'));el.style.transitionDelay=(Math.min(sib.indexOf(el),5)*.09)+'s';io.observe(el)});
// ヘッダー・読んだ量の線
const hd=$('header'),bar=$('#bar'),ct=$('.contact');
const onScroll=()=>{const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.width=(y/max*100)+'%';hd.classList.toggle('solid',y>40);
  if(ct){const r=ct.getBoundingClientRect();hd.classList.toggle('dark',r.top<60&&r.bottom>60)}};
addEventListener('scroll',onScroll,{passive:true});onScroll();
// よくある質問
$$('.faq details').forEach(d=>{const s=$('summary',d),a=$('.ans',d);s.addEventListener('click',e=>{e.preventDefault();
  if(d.open){a.style.height=a.scrollHeight+'px';requestAnimationFrame(()=>a.style.height='0px');a.addEventListener('transitionend',()=>d.open=false,{once:true})}
  else{d.open=true;a.style.height='0px';requestAnimationFrame(()=>a.style.height=a.scrollHeight+'px');a.addEventListener('transitionend',()=>a.style.height='auto',{once:true})}})});
// リップル
$$('.btn').forEach(b=>b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),i=document.createElement('span');
  i.className='rp';i.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(i);setTimeout(()=>i.remove(),800)}));
// 相談の段：粒から広がる輪
const cv=$('#lines2');
if(cv){const cx=cv.getContext('2d');let on=false;
  new IntersectionObserver(es=>{on=es[0].isIntersecting;if(on)requestAnimationFrame(draw)}).observe(cv);
  function draw(ms){const dpr=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.round(w*dpr)){cv.width=w*dpr;cv.height=h*dpr}
    cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);const T=still?0:ms/1000,c=w/2,R=w*.46;
    for(let k=0;k<14;k++){const p=((T*.06+k/14)%1),r=R*p;cx.strokeStyle=`rgba(245,241,235,${.32*Math.sin(Math.PI*p)})`;cx.lineWidth=.6;cx.beginPath();
      for(let i=0;i<=90;i++){const a=i/90*Math.PI*2,wob=1+Math.sin(a*3+T*.5+k)*.025;const x=c+Math.cos(a)*r*wob,y=c+Math.sin(a)*r*wob;i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}
    cx.fillStyle='#F5F1EB';cx.beginPath();cx.arc(c,c,w*.018*(1+Math.sin(T*1.1)*.06),0,7);cx.fill();if(on&&!still)requestAnimationFrame(draw)}}

// 見本の画面のくり返し：data-loop の要素に、step-0..n のクラスを順に付ける
$$('[data-loop]').forEach(el=>{const n=+el.dataset.loop,ms=+(el.dataset.ms||1400);let i=0,t;
  const tick=()=>{el.className=el.className.replace(/\bst-\d+\b/g,'').trim()+' st-'+i;i=(i+1)%(n+1);t=setTimeout(tick,i===0?ms*2.2:ms)};
  if(still){el.classList.add('st-'+n);return}
  new IntersectionObserver(es=>{if(es[0].isIntersecting){if(!t)tick()}else{clearTimeout(t);t=null}}).observe(el)});

// 文をコピー
$$('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const src=$(b.dataset.copy).innerText;
  try{await navigator.clipboard.writeText(src);b.textContent='コピーしました'}catch(e){b.textContent='長押しで選んでコピーしてください'}
  setTimeout(()=>b.textContent='文をコピー',2400)}));

// 料金の計算（Web制作）
const calc=$('#calc');
if(calc){const pg=$('#pg',calc),pv=$('#pv',calc),dai=$('#dai',calc),tot=$('#tot',calc),days=$('#days',calc),br=$('#br',calc);
  const f=n=>n.toLocaleString();
  const up=()=>{const n=+pg.value,d=dai.checked;const sum=95000+15000*(n-1)+(d?20000:0);
    pv.textContent=n;tot.textContent=f(sum);days.textContent=14+3*(n-1);
    br.textContent=`95,000円${n>1?` ＋ 15,000円×${n-1}`:''}${d?' ＋ 20,000円':''}`};
  pg.addEventListener('input',up);dai.addEventListener('change',up);
  $$('[data-step]',calc).forEach(b=>b.addEventListener('click',()=>{pg.value=Math.max(1,Math.min(10,+pg.value+ +b.dataset.step));up()}));up()}
}
}

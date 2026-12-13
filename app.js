const $=id=>document.getElementById(id);
function poisson(k,lambda){let p=Math.exp(-lambda),s=p;for(let i=1;i<=k;i++){p*=lambda/i;s+=p}return s}
function analyze(){
 const home=$('home').value.trim()||'میزبان',away=$('away').value.trim()||'میهمان';
 const vals=['hgf','hga','agf','aga'].map(id=>Number($(id).value));
 if(vals.some(v=>!Number.isFinite(v)||v<0||v>6)){alert('لطفاً میانگین گل معتبر بین صفر تا ۶ وارد کن.');return}
 // Simple transparent baseline: blend each team's scoring average with opponent's conceded average.
 const lh=Math.max(.05,Math.min(5,(vals[0]+vals[3])/2*1.08));
 const la=Math.max(.05,Math.min(5,(vals[2]+vals[1])/2*.92));
 let ph=0,pd=0,pa=0,over15=0,over25=0,btts=0,best={p:-1,h:0,a:0};
 for(let h=0;h<=10;h++)for(let a=0;a<=10;a++){
  const p=Math.exp(-lh)*Math.pow(lh,h)/factorial(h)*Math.exp(-la)*Math.pow(la,a)/factorial(a);
  if(h>a)ph+=p;else if(h===a)pd+=p;else pa+=p;
  if(h+a>=2)over15+=p;if(h+a>=3)over25+=p;if(h>0&&a>0)btts+=p;
  if(p>best.p)best={p,h,a};
 }
 const pct=x=>(x*100).toFixed(1)+'%';
 $('homeName').textContent=home;$('awayName').textContent=away;
 $('score').textContent=best.h+' : '+best.a;
 $('pHome').textContent=pct(ph);$('pDraw').textContent=pct(pd);$('pAway').textContent=pct(pa);
 $('over15').textContent=pct(over15);$('over25').textContent=pct(over25);$('btts').textContent=pct(btts);
 $('xg').textContent=(lh+la).toFixed(2);
 $('results').classList.remove('hidden');$('results').scrollIntoView({behavior:'smooth',block:'start'});
}
function factorial(n){let r=1;for(let i=2;i<=n;i++)r*=i;return r}
$('analyze').addEventListener('click',analyze);
if('serviceWorker'in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}

/* ===== Cosmic components: each returns an HTML string. Need the two cosmic CSS files.
   Text you pass in is escaped; "children" and "icon" arguments are trusted markup. */
const CK=(()=>{
 const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let n=0;const uid=()=>'ckg'+(++n);
 const f=v=>Math.round(v*10)/10;
 const grad=(id,x1,y1,x2,y2)=>`<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" style="stop-color:var(--ck-primary)"/><stop offset=".55" style="stop-color:var(--ck-violet)"/><stop offset="1" style="stop-color:var(--ck-orange)"/></linearGradient></defs>`;

 const GradientText=text=>`<span class="ck-grad">${e(text)}</span>`;
 const Chip=text=>`<span class="ck-chip">${e(text)}</span>`;
 const Button=({label,variant='primary',attrs=''})=>`<button type="button" class="ck-btn ck-btn--${variant==='secondary'?'secondary':'primary'}" ${attrs}>${e(label)}</button>`;
 const Navbar=({logo,links=[],cta='Contact'})=>`<div class="ck-navbar" role="navigation" aria-label="Main"><a class="ck-logo" href="#"><i></i>${e(logo)}</a><div class="ck-links">${links.slice(0,3).map(l=>`<a href="#">${e(l)}</a>`).join('')}</div><button type="button" class="ck-navcta">${e(cta)}</button></div>`;
 /* before + highlighted words + after */
 const SectionHeader=({eyebrow,before='',highlight='',after='',sub='',level=2})=>`<div class="ck-head">${eyebrow?Chip(eyebrow):''}<h${level} class="ck-h${level}">${e(before)} ${GradientText(highlight)} ${e(after)}</h${level}>${sub?`<p class="ck-sub">${e(sub)}</p>`:''}</div>`;
 const GlassCard=({icon='',title,text,active=false,children=''})=>`<article class="ck-card${active?' ck-card--active':''}">${icon?`<div class="ck-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></div>`:''}<h3>${e(title)}</h3><p>${e(text)}</p>${children}</article>`;
 const HeroGlow=()=>'<div class="ck-hero-glow" aria-hidden="true"></div>';

 /* flowing line mesh */
 const Wave=({lines=18,height=120}={})=>{const id=uid();let p='';
  for(let i=0;i<lines;i++){const t=i/(lines-1);let d='';
   for(let x=0;x<=400;x+=10){const u=x/400,y=height/2+Math.sin(u*5.4+t*2.1)*height*.24*(1-.45*t)+Math.sin(u*2.3-t*3.2)*height*.14+(t-.5)*height*.34*Math.sin(u*3.1+.6);d+=(x?'L':'M')+x+' '+f(y)}
   p+=`<path d="${d}" stroke="url(#${id})" stroke-width=".8" opacity="${f(.2+.55*Math.sin(Math.PI*t))}"/>`}
  return`<svg class="ck-art ck-wave" viewBox="0 0 400 ${height}" preserveAspectRatio="none" height="${height}" fill="none" aria-hidden="true">${grad(id,0,0,400,0)}${p}</svg>`};

 /* orbit: globe lines inside a glowing gradient ring */
 const Orbit=({size=200}={})=>{const id=uid();let g='';
  for(const r of[14,32,50,66])g+=`<ellipse cx="100" cy="100" rx="${r}" ry="72"/><ellipse cx="100" cy="100" rx="72" ry="${r}"/>`;
  const dot=(a,c)=>`<circle cx="${f(100+86*Math.cos(a))}" cy="${f(100+86*Math.sin(a))}" r="4" style="fill:var(${c});filter:drop-shadow(0 0 5px var(${c}))"/>`;
  return`<svg class="ck-art ck-orbit" viewBox="0 0 200 200" style="width:${size}px;max-width:70%;margin-inline:auto" fill="none" aria-hidden="true">${grad(id,14,170,186,30)}<g stroke="url(#${id})" stroke-width=".7" opacity=".5">${g}</g><circle cx="100" cy="100" r="72" stroke="url(#${id})" stroke-width="1"/><circle cx="100" cy="100" r="86" stroke="url(#${id})" stroke-width="3" style="filter:drop-shadow(0 0 8px var(--ck-violet))"/>${dot(-.7,'--ck-orange')}${dot(2.5,'--ck-magenta')}${dot(3.9,'--ck-primary')}<circle cx="100" cy="100" r="11" style="fill:var(--ck-white);filter:drop-shadow(0 0 12px var(--ck-head-2))"/></svg>`};

 /* fan of thin lines ending in glowing nodes */
 const Fan=({lines=11,height=130}={})=>{const id=uid(),cols=['--ck-primary','--ck-head-1','--ck-violet','--ck-head-2','--ck-magenta','--ck-head-3','--ck-peach','--ck-orange'];let p='';
  for(let i=0;i<lines;i++){const t=i/(lines-1),x=f(18+364*t),y=f(16+Math.pow(Math.abs(t-.5)*2,2)*height*.42+(i%2)*10),c=cols[Math.round(t*(cols.length-1))];
   p+=`<path d="M200 ${height}C200 ${f(height*.6)} ${x} ${f(height*.72)} ${x} ${y}" stroke="url(#${id})" stroke-width=".8" opacity=".75"/><circle cx="${x}" cy="${y}" r="${i%2?3:4.5}" style="fill:var(${c});filter:drop-shadow(0 0 6px var(${c}))"/>`}
  return`<svg class="ck-art ck-fan" viewBox="0 0 400 ${height}" fill="none" aria-hidden="true">${grad(id,0,0,400,0)}${p}</svg>`};

 /* fade up when scrolled into view */
 const reveal=els=>{if(!('IntersectionObserver'in window))return;const io=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ck-in');io.unobserve(x.target)}}),{threshold:.04});
  els.forEach((el,i)=>{el.classList.add('ck-reveal');el.dataset.ckDelay=Math.min(i,4);io.observe(el);el.addEventListener('transitionend',function done(ev){if(ev.target!==el)return;el.classList.remove('ck-reveal','ck-in');delete el.dataset.ckDelay;el.removeEventListener('transitionend',done)})})};

 return{Navbar,Button,Chip,GlassCard,SectionHeader,GradientText,HeroGlow,Wave,Orbit,Fan,reveal}
})();

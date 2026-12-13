export function build(p,stats){
  const prism=p.palette==='Prism'
  const pro=p.palette==='Harbor'
  const files={}, lines=['<div align="center">','']
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const url=s=>{if(!/^https:\/\/[^\s<>"()]+$/.test(s))throw Error('Use an HTTPS link without spaces or parentheses');return esc(s)}
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/i.test(p.handle)||p.handle.length>39)throw Error('Invalid GitHub handle')
  const repo=r=>`https://github.com/${p.handle}/${r[1]}`
  const day=i=>new Date(Date.parse(stats.date)-86400000*i).toISOString().slice(0,10)
  const counts=!stats.date?[]:Array.from({length:84},(_,i)=>stats.days[day(83-i)]||0)
  let best=0,run=0
  for(const v of counts){run=v?run+1:0;best=Math.max(best,run)}
  let bg,fg,muted,a,b,panel,edge
  const rect=(x,y,w,h,r=12,c=panel,attr='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${attr}/>`
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  function label(x,y,value,size=24,color=fg,weight=500,width=950,anchor='start'){
    const units=[...value].reduce((v,c)=>v+(/[WM@]|[^\x00-\x7f]/.test(c)?1.05:/[il .]/.test(c)?.31:/[A-Z]/.test(c)?.74:.56),0)
    const font=Math.min(size,Math.floor(width/units))
    if(font<13)throw Error('Shorten this field: '+value)
    return `<text x="${x}" y="${y}" font-size="${font}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${esc(value)}</text>`
  }
  function frame(w,h,body){
    const style=p.motion?'@media (prefers-reduced-motion:no-preference){.turn{animation:spin 36s linear infinite}.pulse{animation:breathe 3s ease-in-out infinite alternate}.flow{animation:slide 9s linear infinite}.type{animation:reveal 7s steps(32,end) infinite}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes breathe{to{opacity:.42}}@keyframes slide{to{stroke-dashoffset:-240}}@keyframes reveal{0%{clip-path:inset(0 100% 0 0)}45%,100%{clip-path:inset(0 0 0 0)}}':''
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><style>text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}${style}</style><defs><linearGradient id="g" x2="1" y2=".5"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">${dot(3,3,1.2,edge)}</pattern></defs>${rect(0,0,w,h,pro?18:26,bg)}${body}</svg>`
  }
  function card(id,alt,h,draw,link='',w=1040,percent=100){
    if(prism)id='prism-'+id
    if(pro)id='harbor-'+id
    for(const dark of [false,true]){
      ;[bg,fg,muted,panel,edge]=dark?['#0d182b','#f6f8ff','#bacbe4','#182941','#334864']:['#f1f5ff','#122040','#435978','#ffffff','#c9d8ed']
      if(prism){
        ;[bg,fg,muted,panel,edge,a,b]=dark?['#1c1c20','#fafafa','#c3c3cb','#303039','#40404a','#70baff','#ba9cff']:['#f5f5f7','#1d1d1f','#51515b','#e5ecfa','#dae0ec','#005fca','#6242bd']
      }else if(pro){
        ;[bg,fg,muted,panel,edge,a,b]=dark?['#101f2e','#f3f8fc','#c2d3df','#193749','#294256','#69dfcc','#91bded']:['#f2f6f9','#102942','#405871','#deeeef','#cddde6','#006c66','#285d8a']
      }else [a,b]=({Ion:dark?['#68e3ff','#ff91c3']:['#005eba','#b0206a'],Ember:dark?['#ffc475','#ff9989']:['#9c4c00','#ad2545'],Jade:dark?['#70edd1','#c7adff']:['#006956','#613daf']})[p.palette]
      files[`art/${id}-${dark?'dark':'light'}.svg`]=frame(w,h,draw())
      if(prism&&id.startsWith('prism-project-'))files[`art/${id}-phone-${dark?'dark':'light'}.svg`]=frame(624,236,draw(true))
    }
    const responsive=prism&&id.startsWith('prism-project-')?
      `<source media="(max-width: 767px) and (prefers-color-scheme: dark)" srcset="art/${id}-phone-dark.svg"><source media="(max-width: 767px)" srcset="art/${id}-phone-light.svg">`:''
    const pic=`<picture>${responsive}<source media="(prefers-color-scheme: dark)" srcset="art/${id}-dark.svg"><img src="art/${id}-light.svg" width="${percent}%" alt="${esc(alt)}"></picture>`
    lines.push(link?`<a href="${url(link)}">${pic}</a>`:pic)
  }
  const title=(n,s)=>prism?label(36,56,s,36,fg,700,620):label(38,53,n,22,a,700)+label(101,55,s,34,fg,700,880)
  const nav=(id,items)=>{
    if(!items.length)return
    if(items.length>3)throw Error('Use up to three buttons per row')
    items.forEach(([s,l],i)=>card(id+i,s,74,()=>prism?label(149,47,s,26,a,600,253,'middle')+label(296,47,'↗',26,a,600):label(146,46,s,25,fg,700,243,'middle')+label(298,47,'↗',27,a,700),l,340,31))
    lines.push('')
  }
  if(prism)card('intro',[p.name,p.role,p.location].join(' · '),386,function prismHero(){
  const grad=(id,colors,x='1',y='.6')=>`<linearGradient id="${id}" x2="${x}" y2="${y}">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
  const ribbons=[
    ['#388df8','#6e5cee','#f3adfd'],
    ['#0a4cbc','#478afd','#8ceaff'],
    ['#2a156c','#7052f4','#f8b7fa'],
    ['#7848ff','#f78cb9','#ffdfa8'],
    ['#0c2769','#334fe4','#a5bafb']
  ]
  const curves=[
    'M0 235 Q230 -52 502 81 T1040 -50',
    'M0 173 C327 425 473 2 772 2 Q928 -3 1040 113',
    'M0 246 C406 470 718 -152 1040 84',
    'M0 313 C529 486 712 -18 1040 110',
    'M0 354 C725 440 729 36 1040 201'
  ]
  const initials=p.name.trim().split(/\s+/).slice(0,2).map(v=>v[0]).join('').toUpperCase()
  return `<defs><clipPath id="mask">${rect(0,0,1040,386,30)}</clipPath>
    ${grad('sky',['#092363','#3751db','#a987ff'])}
    ${grad('glass',['#172153','#14205a','#483489'])}
    ${grad('tile',['#fbffff','#d6e4ff','#eebffe'])}
    ${ribbons.map((r,i)=>grad('w'+i,r,'1','.25')).join('')}
    </defs><g clip-path="url(#mask)">${rect(0,0,1040,386,0,'url(#sky)')}
    ${curves.map((d,i)=>`<path d="${d}V400H0Z" fill="url(#w${i})" stroke="#fff" stroke-opacity=".28" stroke-width="2"/>`).join('')}
    ${rect(42,46,956,311,30,'#101534','opacity=".18"')}
    ${rect(42,37,956,311,30,'url(#glass)','fill-opacity=".76" stroke="white" stroke-opacity=".58" stroke-width="2"')}
    ${['#ff605c','#ffc449','#36d16b'].map((c,i)=>dot(79+27*i,70,8.5,c)).join('')}
    ${label(520,78,'@'+p.handle,22,'#e4ebff',600,604,'middle')}
    <path d="M43 102H997" stroke="white" opacity=".22"/>
    <g letter-spacing="-2">${label(80,200,p.name,78,'white',700,638)}</g>
    ${label(83,254,p.role,31,'#f2f4ff',500,626)}
    ${label(84,305,p.location,24,'#ccd9fa',500,610)}
    ${rect(767,153,166,166,43,'#170e50','opacity=".33"')}
    ${rect(767,141,166,166,43,'url(#tile)','stroke="#fff" stroke-width="2"')}
    <path d="M773 222Q837 249 926 191V181Q925 146 891 146H813Q773 146 773 186Z" fill="white" opacity=".32"/>
    <g letter-spacing="-4">${label(848,249,initials,74,'#243482',700,132,'middle')}</g></g>`
})
  else card('intro',`${p.name} · ${p.role} · ${p.location}`,350,()=>{
    if(pro)return (function blueprint(){
    const initials=p.name.trim().split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()
    const plate=(y,fill,stroke)=>`<g transform="translate(823 ${y})">
      <path d="M-142 0V12L0 86L142 12V0L0 74Z" fill="#122f46" stroke="${stroke}" stroke-width="1.6"/>
      <path d="M-142 0L0-74L142 0L0 74Z" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      ${repeat(4,j=>dot(-113+13*j,22+6.8*j,2.2,stroke))}
    </g>`
    return `<defs><linearGradient id="navy" x2="1" y2=".35"><stop stop-color="#091c32"/><stop offset="1" stop-color="#10394a"/></linearGradient><pattern id="mesh" width="76" height="40" patternUnits="userSpaceOnUse"><path d="M0 0L76 40M0 40L76 0" stroke="#62dbc8" stroke-width=".8" opacity=".25"/></pattern></defs>`+
      rect(0,0,1040,350,20,'url(#navy)')+rect(624,0,416,350,20,'url(#mesh)')+
      plate(226,'#0e2b42','#428697')+plate(171,'#115360','#63dbc9')+plate(116,'#15364b','#95edda')+
      `<path d="M681 116V226M965 116V226M823 190V300" stroke="#8fead9" stroke-dasharray="4 6"/>
      <g transform="translate(823 116) scale(1 .54) rotate(-45)">${rect(-76,-76,152,152,15,'#85efda')}${label(0,22,initials,68,'#0d2c42',700,138,'middle')}</g>`+
      rect(49,55,41,5,2,'#72e7d0')+label(106,66,'@'+p.handle,24,'#90e6d9',600,487)+
      label(43,168,p.name,79,'#f8fbff',700,583)+label(48,225,p.role,32,'#d8e8f5',500,560)+
      (p.location?`<g transform="translate(59 286)" fill="none" stroke="#72e7d0" stroke-width="2.7"><path d="M0 12Q-11 0-10-5A10 10 0 1 1 10-5Q11 0 0 12Z"/><circle cy="-5" r="3"/></g>`+label(83,293,p.location,25,'#c1d5e5',500,512):'')
})()
    const rings=repeat(42,i=>`<ellipse rx="158" ry="68" transform="rotate(${(i*360/42).toFixed(2)}) translate(25 0)"/>`)
    return rect(0,0,1040,350,26,'url(#grid)')+`<g transform="translate(831 175)"><g class="turn" stroke="url(#g)" stroke-width="1.65" fill="none">${rings}</g><circle r="47" fill="${panel}" stroke="${a}"/>${label(0,11,p.name.split(/\s+/).map(v=>v[0]).slice(0,2).join('').toUpperCase(),33,fg,700,74,'middle')}</g>`+
      dot(51,60,7,b)+label(71,68,'@'+p.handle,23,a,700,534)+label(40,163,p.name,78,fg,700,580)+`<g class="type">${label(44,217,p.role,32,fg,500,571)}</g>`+rect(45,267,5,27,2,b)+label(65,289,p.location,24,muted,600,550)
  })
  lines.push('')
  nav('nav',p.links)
  if(prism){
    lines.push('</div>','',...p.about.map(esc).flatMap(s=>[s,'']),'## Selected projects','','<div align="center">','')
  }else{
  if(p.about.length)card('about',p.about.join(' '),92+49*p.about.length,()=>title('01','About me')+p.about.map((s,i)=>dot(48,96+i*49,5,i%2?b:a)+label(73,104+i*49,s,26,fg,500,927)).join(''))
  lines.push('')
  if(p.skills.length)card('tools',p.skills.map(r=>r.join(' · ')).join(' / '),90+70*p.skills.length,()=>title('02',pro?'Skills and tools':'My workbench')+p.skills.map(([k,...v],i)=>label(39,118+70*i,k,24,muted,600,154)+rect(199,81+i*70,804,53,10)+label(220,116+70*i,v.join('   ·   '),25,i%2?b:a,700,762)).join(''))
  lines.push('')
  card('index','Selected projects',84,()=>title('03','Selected projects')+label(995,52,String(p.projects.length).padStart(2,'0')+'  /  SOURCE ↗',18,muted,700,245,'end'))
  lines.push('')
  }
  p.projects.forEach(([name,path,tool,desc],i)=>{
    if(!/^[\w./-]+$/.test(path)||path.includes('..'))throw Error('Invalid project path')
    if(prism){
      card('project-'+i,[name,tool,desc].join(' · '),146,function prismProject(small=false){
  const colors=[['#ffbf59','#f26117'],['#3fc8ff','#1250de'],['#bc8bff','#6037ce'],['#4adeac','#00876b'],['#799dff','#414add'],['#ff7898','#d9154b']][i%6]
  const glyphs=[
    'M14 11H50V53H14Z M21 20H43M23 32H25M38 32H40M23 43H25M38 43H40',
    'M7 33H18L26 13L36 51L44 25L49 33H57',
    'M23 18L8 32L23 46M41 18L56 32L41 46M36 11L28 53',
    'M22 7H42Q47 7 47 12V52Q47 57 42 57H22Q17 57 17 52V12Q17 7 22 7Z M28 14H36M29 49H35',
    'M5 25L32 12L59 25L32 38ZM16 32V44Q32 55 48 44V32M57 27V43',
    'M32 6C28 17 14 28 14 38A18 18 0 0 0 50 38C50 28 36 17 32 6Z M24 37H40M32 29V45'
  ]
  return `<defs><linearGradient id="tile" x2=".35" y2="1"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs>`+
    rect(28,27,92,92,24,'url(#tile)')+`<path transform="translate(42 41)" d="${glyphs[i%6]}" fill="none" stroke="white" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`+
    (small?label(144,63,name,40,fg,700,405)+label(145,108,tool,30,a,600,390)+split(desc,35).map((line,j)=>label(30,167+39*j,line,32,muted,500,565)).join('')+label(567,73,'↗',34,a,600):label(149,61,name,37,fg,700,495)+label(914,59,tool,25,muted,500,233,'end')+
    label(149,105,desc,28,muted,500,803)+dot(976,73,29,panel)+`<path d="M967 82l18-18m-17 0h17v17" stroke="${a}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`)
},repo(p.projects[i]))
      lines.push('')
      return
    }
    if(pro){
      card('project-'+i,[name,tool,desc].join(' · '),128,function row(){
  const icons=[
    'M7 4H41V44H7Z M14 11H34V19H14Z M15 27H17M24 27H26M33 27H35M15 36H17M24 36H26M33 36H35',
    'M4 6H44V36H4Z M17 43H31M24 36V43 M10 23H17L21 14L27 29L31 20H38',
    'M17 11L4 24L17 37M31 11L44 24L31 37M27 6L21 42',
    'M14 3H34Q38 3 38 7V41Q38 45 34 45H14Q10 45 10 41V7Q10 3 14 3Z M20 9H28M22 39H26',
    'M5 39V29H15V39ZM19 39V21H29V39ZM33 39V9H43V39ZM5 20L18 8L24 12L32 4',
    'M24 4C17 15 9 21 9 29A15 15 0 0 0 39 29C39 21 31 15 24 4Z M18 29H30M24 23V35'
  ]
  return rect(27,23,82,82,18,panel)+`<g transform="translate(44 40)" stroke="${a}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${icons[i%icons.length]}"/></g>`+
    label(135,52,name,34,fg,700,512)+label(910,49,tool,23,a,700,235,'end')+
    label(135,94,desc,26,muted,500,828)+`<path d="M968 53l20-20m-18 0h18v18" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
},repo(p.projects[i]))
      lines.push('')
      return
    }
    card('project-'+i,`${name} · ${tool} · ${desc}`,182,()=>{
      const c=i%2?b:a
      return rect(0,30,6,48,3,c)+label(28,47,name,32,fg,700,412)+label(465,46,'↗',26,c,700)+label(29,85,tool,19,c,700,430)+split(desc,36).map((s,j)=>label(29,122+29*j,s,22,muted,500,450)).join('')
    },repo(p.projects[i]),510,49)
    if(i%2)lines.push('')
  })
  function split(s,n){
    let at=s.lastIndexOf(' ',n)
    return s.length>n&&at>0?[s.slice(0,at),s.slice(at+1)]:[s]
  }
  lines.push('')
  if(prism&&p.features.length)lines.push('</div>','','## Try the tools','','<div align="center">','')
  p.features.forEach(([tag,heading,subtitle,link,kind],i)=>{
    card('detail-'+i,`${heading} ${subtitle}`,227,()=>{
      const art=kind==='bearing'?`<g transform="translate(844 113)"><g class="turn">${[92,80,48,35].map(r=>`<circle r="${r}" fill="none" stroke="${a}" stroke-width="3"/>`).join('')}${repeat(12,j=>`<g transform="rotate(${j*30})">${dot(0,-64,13,'url(#g)')}${dot(-3,-68,3,bg)}</g>`)}</g><path d="M-110 0H110M0-110V110" stroke="${muted}" stroke-dasharray="4 7"/></g>`:
        rect(690,28,310,171,15,panel)+rect(690,28,310,171,15,'url(#grid)')+`<path d="M702 122L732 122L752 84L771 164L796 51L820 130L844 88L874 142L904 97L941 123L986 123" stroke="url(#g)" stroke-width="5" fill="none" stroke-linejoin="round" stroke-dasharray="212 28" class="flow"/>`
      return art+label(41,55,tag.toUpperCase()+'   /   ↗',20,a,700,610)+label(39,120,heading,40,fg,700,615)+label(40,173,subtitle,25,muted,500,625)
    },link)
    lines.push('')
  })
  if(p.note)lines.push(esc(p.note),'')
  if(prism&&p.skills.length)lines.push('</div>','','## Skills and tools','',...p.skills.map(([k,...v])=>'- **'+esc(k)+'** · '+v.map(esc).join(', ')),'','<div align="center">','')
  if(stats.date&&Object.keys(stats.days).length){
    const total=counts.reduce((x,y)=>x+y,0),active=counts.filter(Boolean).length
    card('activity',`${total} public commits on ${active} days in 84 days ending ${stats.date}`,247,()=>title('04','Public commits')+label(999,53,'84 DAYS  /  '+stats.date,20,muted,600,370,'end')+label(38,158,String(total),72,fg,700,150)+label(40,203,'commits',23,muted)+label(239,158,String(active),72,fg,700)+label(241,203,'active days',23,muted)+counts.map((v,i)=>rect(468+44*Math.floor(i/7),81+21*(i%7),37,16,5,v>5?b:v?a:edge,`opacity="${v?Math.min(1,.55+v*.12):.54}"`)).join(''))
    lines.push('')
    card('streak',`Commit streak through ${stats.date}: ${run} ${run===1?"day":"days"}. Best over 84 days: ${best}.`,119,()=>label(38,50,'Commit streak',29,fg,700)+label(39,87,'UTC  /  84-day window',20,muted)+label(535,75,String(run),47,a,700,80,'end')+label(557,72,'current',24,fg,600)+label(806,75,String(best),47,b,700,80,'end')+label(830,72,'best',24,fg,600))
    lines.push('')
  }
  if(!prism)card('wave','',pro?24:80,()=>pro?rect(34,11,972,2,1,edge)+rect(448,10,144,4,2,a):repeat(7,i=>`<path d="M0 ${18+i*7} Q130 ${83-i*7} 260 40 T520 40T780 40T1040 40" stroke="url(#g)" fill="none" stroke-width="2" opacity=".8" class="pulse"/>`))
  lines.push('')
  nav('end',p.footer)
  lines.push('</div>','','<details>','<summary>Text version and project links</summary>','',`## ${esc(p.name)} · ${esc(p.role)}`,'',...p.about.map(esc),'',...p.skills.map(r=>'- '+esc(r.join(' · '))),'',...p.projects.map(r=>`- [${esc(r[0])}](${repo(r)}) — ${esc(r[3])}`),'',...[...p.links,...p.features.map(r=>[r[0],r[3]]),...p.footer].map(r=>`- [${esc(r[0])}](${r[1]})`),'','</details>','')
  files['README.md']=lines.join('\n')
  return files
}

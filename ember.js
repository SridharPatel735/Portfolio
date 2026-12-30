const scopes=[
 ['Interfaces','I build React interfaces that make complex workflows easier to follow.',0],
 ['APIs','I connect web applications to their data with FastAPI, Flask and SQL.',1],
 ['Data tools','I use Python to explore datasets and make the results easier to read.',3]
]
const journeyProjects=[13,null,10,1,3,0,null]
const skillSymbols=["M3 4h18v16H3zM3 9h18M9 9v11", "M4 3H20V10H4z M4 14H20V21H4z M7 6.5H9 M7 17.5H9", "M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18", "M6 2h12v20H6z M10 18h4 M10 5h4", "M4 5c0-4 16-4 16 0s-16 4-16 0v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0", "M5 5h14v14H5zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3", "M3 3v18h18M7 16l4-5 4 2 6-8", "M6 19a5 5 0 0 1-.4-10 6.5 6.5 0 0 1 12.6.8A4.6 4.6 0 0 1 18 19Z", "M6 5a2 2 0 1 0 0 .01M20 5a2 2 0 1 0 0 .01M6 19a2 2 0 1 0 0 .01M4 7v10M18 7c0 9-14 1-14 10", "M12 2 3 6v6q1 7 9 10 8-3 9-10V6zM8 12l3 3 5-6", "M20 13a9 9 0 1 1-6-9M8 11l4 4 9-10", "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10"]
// The map and the index use the same curated set of skills.
const disciplines=[
 ['Web interfaces','I build interfaces that keep their place as people move between forms, results and detail views.',
  'React|Next.js|HTML|Tailwind CSS|CSS|Responsive UI',
  'Reusable components and shared state|Routing and server-rendered pages|Semantic structure and form controls|Consistent spacing and responsive layouts|Grid, transitions and keyframe animation|Adapting interactions for touch, mouse and keyboard',0],
 ['APIs & services','I design the requests, responses and permission checks behind an application.',
  'FastAPI|Flask|Node.js|Express.js|REST APIs|Validation',
  'Typed routes and request schemas|JSON endpoints and SQL-backed search|Server-side JavaScript and asynchronous tasks|Route handlers and middleware|Resource design and HTTP status codes|Checking request data and returning useful errors',1],
 ['Languages','I move between browser code, server logic, data queries and automation scripts.',
  'JavaScript|TypeScript|Python|PowerShell|SQL|C#',
  'Browser events and asynchronous services|Typed components and API clients|Data processing, scripts and web services|Windows setup scripts and release checks|Joins, filters and query tuning|Desktop utilities, graphics and game logic',2],
 ['Desktop & graphics','I build Windows tools and games that respond to input, draw each frame and remember user settings.',
  'Windows Forms|.NET|2D graphics|Game logic|Animation|File I/O',
  'Event-driven controls and custom drawing|Windows applications and utilities|Rendering shapes, sprites and game scenes|Handling input, collisions and level changes|Timing movement and transitions|Reading layouts and saving state between sessions',3],
 ['Databases','I design how applications store records, query them and keep them consistent when schemas change.',
  'PostgreSQL|MySQL|MongoDB|Data modelling|Migrations|SQLite',
  'Relational schemas and transactional updates|Table design and queries with several filters|Document storage and retrieval|Defining relationships, keys and constraints|Checking existing records after a schema change|Local storage and lightweight test databases',4],
 ['Data & ML','I clean datasets, explore patterns and compare how well different models perform.',
  'pandas|NumPy|Clustering|Visualization|scikit-learn|Regression',
  'Cleaning, joining and aggregating tables|Array operations and numerical calculations|Grouping observations by similarity|Building charts to compare trends and distributions|Training and comparing predictive models|Estimating continuous values and measuring prediction error',6],
 ['Cloud & delivery','I automate builds, run services in containers and verify deployments.',
  'Git|Docker|AWS|GitHub Actions|Firebase|CI/CD',
  'Branching, code review and version history|Packaging services and bringing them up together|Cloud storage and application services|Automated builds and test runs|User authentication and hosted application data|Checking builds and deployments before release',7],
 ['Testing & access','I test complete workflows, including what people can see and change with different permissions.',
  'API testing|Playwright|pytest|Role-based access|Authentication|End-to-end tests',
  'Testing response formats and failure cases|Automating browser interactions|Reusable fixtures and regression tests|Checking permissions for different user roles|Sign-in flows and session handling|Verifying a user action through to the saved result',10]
].map(([name,summary,items,notes,symbol])=>({name,summary,tools:items.split('|'),notes:notes.split('|'),symbol:skillSymbols[symbol]}))

const mark=(d,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`
const emailAddress='vasudev0703'+'@'+'gmail.com'


const paths={
 ui:'M3 4h18v16H3z M3 9h18M9 9v11',
 api:'M4 3H20V10H4z M4 14H20V21H4z M7 6.5H9 M7 17.5H9',
 data:'M3 20V4 M3 20h18 M7 15l4-6 4 3 6-8',
 menu:'M4 7h16M4 12h16M4 17h16',
 pause:'M8 5v14M16 5v14', play:'M6 4l13 8-13 8Z',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 stack:'M2 7l10-5 10 5-10 5Z M2 12l10 5 10-5M2 17l10 5 10-5',
 mouse:'M5 8a7 7 0 0 1 14 0v8a7 7 0 0 1-14 0zM12 6v4',
 search:'M16 10a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0M14.5 14.5L21 21',
}
const icon=(id,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[id]}"/></svg>`
const ids=['intro','projects','journey','skills','contact'],labels=['Home','Projects','Journey','Skills','Contact']
const searchKey=`<button class="jumpKey" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" aria-label="Quick navigation" title="Quick navigation (Ctrl + K)">${icon('search')}</button>`
const title=(s,tag='h2')=>`<${tag} class="display" data-reveal>${s}</${tag}>`
const plate=(n,i)=>`<button class="plate" aria-label="Select ${n}" data-layer="${i}"><div class="face"><div class="print">${art(i)}</div><div class="engrave">${n}</div><div class="edge"></div></div></button>`
const gridCard=(n,i)=>`<button class="tile" data-p="${i}">${art(i)}<div><strong>${n}</strong><p>${D[i]}</p></div></button>`
const secNav=list(labels,(n,i)=>`<a href="#${ids[i]}">${n}</a>`)
const timelineAll=list(J,([date,name,role],i)=>`<button data-year="${i}"><time>${date}</time><strong>${name}</strong><span>${role}</span></button>`)
mount(`<section id="intro" class="hero panel">
<div class="paper"></div><header class="row"><div class="wrap brand">${logo}<span class="mono wide">Sridhar Patel</span></div><div class="navside">${nav()}${searchKey}</div></header>
<div class="lead"><div data-reveal class="mono">Full-stack software engineer</div>
<h1 class="display" data-reveal>Sridhar<br>Patel<em>.</em></h1>
<div class="wrap" data-reveal><a class="act" href="#projects">Explore work</a><a class="simple" href="#journey">My journey</a></div></div>
<canvas id="fold" role="button" aria-label="Switch engineering focus" tabindex="0"></canvas>
<div class="specialty" data-reveal><div class="mono">What I build</div><div id="focusStory" aria-live="polite"></div><div class="scopeTabs">${list(scopes,([s],i)=>`<button aria-label="Show ${s}" title="${s}">${icon(['ui','api','data'][i],22)}</button>`)}</div><small class="hint">Drag the fold to switch focus</small></div>
<div class="location mono">Stratford, Ontario</div><div class="utilities"><button id="motion">${icon('pause',16)} Pause motion</button></div></section>
<section class="work panel" id="projects">
<div class="inner"><div class="row topline">${title('Selected work')}<div class="switch view">
<button data-view="stack" aria-label="Layers" aria-pressed="true">${icon('stack')}<span>Layers</span></button><button data-view="grid" aria-label="Grid" aria-pressed="false">${icon('grid')}<span>Grid</span></button></div></div>
<div id="layerView">
<div class="stack" role="group" aria-label="Drag the layers or select a project"><div class="glass">${list(N,plate)}</div></div>
<div class="workDescription"><div id="workStory" aria-live="polite"></div>
<div class="picker"><button id="less" aria-label="Previous project">−</button><div class="tracklet">${list(N,(n,i)=>`<button aria-label="Show ${n}"></button>`)}</div><button id="more" aria-label="Next project">+</button></div></div></div>
<div id="gridView" hidden>${list(N,gridCard)}</div>
<div class="row tail"><span id="workHint">Drag the glass or choose a layer</span><button id="browseAll" aria-haspopup="dialog">${mark('M2 6l10-4 10 4-10 4zM2 12l10 4 10-4M2 18l10 4 10-4',21)}Browse all repositories</button></div></div></section>
<section id="journey" class="journey panel"><div class="inner">
<div class="row topline">${title('My journey')}<div class="switch"><button id="overview">${icon('menu')} All years</button></div></div>
<div class="chronicle">
<div id="milestone" aria-live="polite"></div>
<div id="scrubber"><div class="graph">
<svg viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true">
<defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fa4a0a" stop-opacity=".31"/><stop offset="1" stop-color="#fa4a0a" stop-opacity="0"/></linearGradient><clipPath id="progress"><rect id="fillwidth" width="0" height="160"/></clipPath></defs>
<path id="area" fill="url(#wash)"/><path id="trace" stroke="#ffc2a7" stroke-width="2.5" fill="none" vector-effect="non-scaling-stroke"/><use href="#trace" clip-path="url(#progress)" style="color:#ff4e0f"/>
<path id="live" stroke="#fc521c" stroke-width="3" fill="none" clip-path="url(#progress)" vector-effect="non-scaling-stroke"/></svg>
<div class="milestones">${list(Y,(year,i)=>`<button aria-label="Go to ${year}" data-year="${i}"></button>`)}</div><div class="needle"></div><div class="emberdot"></div></div>
<div class="scale" role="slider" tabindex="0" aria-label="Journey year" aria-valuemin="0" aria-valuemax="6">
<div class="ruler">${seq(17,k=>`<button style="left:${(k-5)*100}%" tabindex="-1" ${Y[k-5]?'data-year="'+(k-5)+'"':'aria-hidden="true" disabled'}><span>${tickLabels(16)}</span><b>${Y[k-5]||''}</b></button>`)}</div><div class="pointer"></div></div></div>
<div class="row dateControls"><button id="earlier">Earlier</button><span>${icon('mouse',16)}<span class="wide">Scroll or drag the scale</span><span class="mobile">Swipe the scale</span></span><button id="later">Later</button></div></div>
<div class="allYears" hidden>${timelineAll}</div></div></section>
<section id="skills" class="skills panel"><div class="inner">
<div class="row skillTitle">${title('Skills')}<div class="wrap"><span class="skillHelp">Select a skill to see how I use it</span><div class="switch skillView"><button aria-pressed="true" id="mapMode">${mark('M8 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 6.5l8 4M8 17.5l8-4')}Map</button><button aria-pressed="false" id="indexMode">${icon('menu')}Index</button></div></div></div>
<div class="matrix" id="skillMap">
<div class="discipline">${list(disciplines,d=>`<button>${mark(d.symbol,21)}<span>${d.name}</span><i></i></button>`)}</div>
<div class="pickerShell selectArea" id="skillPicker"></div>
<svg id="threads" aria-hidden="true" preserveAspectRatio="none"></svg>
<div class="tools"><div id="network" role="group" aria-label="Skill connections"></div>
<div class="skillFoot" aria-live="polite"><p></p></div></div>
</div><div id="allSkills" hidden>${list(disciplines,(d,i)=>`<button data-area="${i}"><strong>${mark(d.symbol)}${d.name}</strong><span>${d.tools.join(' · ')}</span></button>`)}</div>
</div></section>
<footer class="panel" id="contact"><button class="portrait" data-reveal aria-label="Toggle portrait colour" aria-pressed="false"><span class="photo"><img src="sridhar.webp" loading="lazy" alt="Sridhar Patel by the lake"></span></button>
<div class="outro"><span class="mono" data-reveal>Stratford, Ontario</span>${title('Get in touch.')}<div class="wrap socials" data-reveal><a class="act" href="${LI}" target="_blank" rel="noopener">LinkedIn</a><a class="linebtn" href="${GH}" target="_blank" rel="noopener">GitHub</a><button class="linebtn" id="showMail" aria-controls="emailPanel" aria-expanded="false">${mark('M2 5h20v14H2zM2 6l10 7L22 6',18)}Email</button></div>
<div class="emailSlot"><div id="emailPanel" hidden><a id="mailTo" title="Open email app"></a><button id="copyMail" aria-label="Copy email address" title="Copy email address">${mark('M8 8h12v13H8zM16 5V3H4v13h1',18)}</button><span role="status" id="mailStatus"></span></div></div></div>
<div class="bottom row"><div class="wrap">${logo} Sridhar Patel</div><a href="#intro">Back to top</a></div></footer>

<nav class="dock" inert>${secNav}${searchKey}<i></i></nav>
<dialog class="sheet quick" aria-label="Quick navigation">
<div class="findBar">${icon('search',23)}
<input type="text" id="find" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="destinations" aria-label="Search portfolio" autocomplete="off" spellcheck="false" autofocus placeholder="Search projects, skills or years">
<button id="clearSearch" aria-label="Clear search" hidden>Clear</button><button class="dismiss" aria-label="Close search">${mark('M6 6l12 12M6 18 18 6',18)}</button></div>
<div id="destinations" role="listbox" aria-label="Results"></div>
<div class="searchFoot"><span id="searchStatus" role="status"></span><span><kbd>↑</kbd><kbd>↓</kbd> Move <kbd>↵</kbd> Open <kbd>Esc</kbd> Close</span></div>
</dialog>`)

const root=document.documentElement
let still=reduce
const act=(el,keys,opts={})=>!still&&el.animate(keys,{duration:570,easing:'cubic-bezier(.2,.77,.23,1)',...opts})
const fill=(el,html)=>{el.innerHTML=html;act(el,[{opacity:.22,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:360})}
const smooth=()=>still?'instant':'smooth'
function bindKeys(el,controller){el.addEventListener('keydown',e=>{let action={ArrowLeft:-1,ArrowRight:1,ArrowDown:1,ArrowUp:-1}[e.key];if(action){
  e.preventDefault();controller.next(action)
  const target=e.target.closest('.plate')?'.plate':e.target.closest('.tracklet')?'.tracklet button':e.target.closest('.scopeTabs')?'.scopeTabs button':null
  if(target)all(target)[controller.index]?.focus({preventScroll:true})
 }})}
let twist=0,scrub=0,foldChoice=0,heroReady=false
const focus=use('.scopeTabs button',i=>{
 foldChoice=i;let [name,desc,p]=scopes[i];fill($('#focusStory'),`<h2>${name}<em>.</em></h2><p>${desc}</p><button class="exampleBtn" data-p="${p}">${N[p]} <span>+</span></button>`)
 if(heroReady){
  if(still){twist=i;renderFold()}
  else typeIn($('#focusStory h2'),false,true)
 }
})
bindKeys($('.scopeTabs'),focus)
let initial=0
const sculpture=$('#fold')
sculpture.addEventListener('pointerdown',()=>initial=focus.index)
drag(sculpture,(_,d)=>{scrub=clamp(d/140,-1,1);let i=idx(initial-round(d/min(136,innerWidth*.22)),3);if(i!==focus.index)focus.show(i)},()=>{scrub=0})
sculpture.addEventListener('click',()=>focus.next())
sculpture.onpointercancel=()=>scrub=0
sculpture.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();focus.next()}}
let phase=0,lastTime=0,px=.5,py=.5,mx=.5,my=.5,fw,fh
let brush=sculpture.getContext('2d')
function sizeFold(){fw=sculpture.clientWidth;fh=sculpture.clientHeight;let density=min(2,devicePixelRatio,1720/max(fw,fh));sculpture.width=fw*density;sculpture.height=fh*density;brush.setTransform(density,0,0,density,0,0);renderFold()}
function renderFold(){
 const c=brush,w=fw,h=fh,t=phase,x=px,y=py
 if(!w||!h)return
 c.clearRect(0,0,w,h);c.save()
 let travel=still?0:clamp(scrollY/innerHeight)
 let z=min(w/655,h/815)*(1-travel*.18)
 c.translate(w*.516,h*(.50+travel*.18));c.scale(z*.8,z*.95)
 c.rotate(.28+(x-.5)*.35+.35*scrub-travel*.93)
 let n=82
 for(let i=0;i<=n;i++){
  let u=i/n,q=u-.5,a=sin(q*5+t*.47)*.11+q*(3.95+.55*cos(t*.47)+.7*(x-.5)-twist*.65)+.86+twist*1.53-travel*1.8,r=168+52*cos(q*5.9+2.1+twist*1.2+t*.38)
  c.save();c.translate(42*sin(6*q+3.6+twist+t*.39),q*554);c.transform(cos(a),sin(a)*.49,-sin(a),cos(a)*.49,0,0)
  let b=99+39*sin(q*5-t*.46+y*2)
  c.beginPath();c.roundRect(-r,-b,r*2,b*2,min(61,b))
  c.fillStyle=gradient(c,-r,-b,r,b,['#ffcca1','#ff4a00','#9c1701','#330604','#160603','#360a04','#ef3703','#ff8a3e'])
  c.fill()
  c.lineWidth=2.2;c.strokeStyle=gradient(c,-r,b,r,-b,['#ee3000','#ff9952','#fff1ce','#ff4800','#580b02','#240400','#ff6920']);c.stroke()
  c.clip();c.globalCompositeOperation='screen'
  let shine=cos(a*2+t*.41)*r*.86
  c.fillStyle=gradient(c,shine-65,-20,shine+58,20,['#15030000','#ff4b001a','#ff995564','#ff650008','#00000000']);c.fillRect(-r,-b,r*2,b*2);c.restore()
 }
 c.restore()
}
let inHero=true,frameId=0
function paintFrame(ms){
 if(still||!inHero||document.hidden||$('dialog[open]')){frameId=0;return}
 if(ms-lastTime>22){phase+=min(.05,(ms-lastTime)/1000);lastTime=ms;px+=(mx-px)*.1;py+=(my-py)*.1;twist+=(foldChoice-twist)*.067;renderFold()}
 frameId=requestAnimationFrame(paintFrame)
}
function resume(){if(!frameId&&!still)frameId=requestAnimationFrame(paintFrame)}
new IntersectionObserver(([e])=>{inHero=e.isIntersecting;if(inHero)resume()}).observe(sculpture)
document.addEventListener('visibilitychange',resume)
all('dialog').forEach(d=>d.addEventListener('close',resume))
new ResizeObserver(sizeFold).observe(sculpture)
$('.hero').onpointermove=e=>{mx=e.clientX/innerWidth;my=e.clientY/innerHeight}
$('.hero').onpointerleave=()=>mx=my=.5
function motion(){
 root.classList.toggle('quiet',still)
 $('#motion').innerHTML=icon(still?'play':'pause',16)+(still?'Play motion':'Pause motion')
 if(still){document.getAnimations().forEach(a=>{if(a.effect?.getTiming().iterations!==Infinity)try{a.finish()}catch{}});twist=foldChoice;renderFold()}else resume()
}
$('#motion').onclick=()=>{still=!still;motion();portrait.style.transform='';requestScroll();if(!still)revealVisibleTitle();else headings.forEach(el=>el.classList.remove('waiting'))}

motion()

// Project explorer
heroReady=true
const projectViews=['stack','grid'],plates=all('.plate')
let selectedProject=0,projectStart=0,workReady=false
const desk=$('.stack'),glass=$('.glass')
const projectPicker=use('.tracklet button',i=>{
 selectedProject=i;let p=P[i]
 glass.style.setProperty('--balance',(i-2.5)*3.2+'%')
 plates.forEach((b,k)=>{
  let distance=k-i
  b.style.setProperty('--lift',((k-2.5)*.131+Math.sign(distance)*.16)*100+'%')
  b.style.zIndex=!distance?12:10-k
  b.setAttribute('aria-pressed',!distance)
  b.style.opacity=!distance?1:distance<0?.43:.73
 })
 fill($('#workStory'),`<div class="mono">${p.category} &nbsp; / &nbsp; <button class="toYear" title="Jump to this year" aria-label="See ${p.year} in my journey">${p.year} ${mark('M5 4h14v16H5zM5 9h14M9 2v4M15 2v4',15)}</button></div><h3>${N[i]}</h3><p>${D[i]}</p><div class="workTools">${p.stack}</div><div class="wrap"><button class="act" data-p="${i}">Open project</button></div>`)
 if(workReady)typeIn($('#workStory h3'),false,true)
})
workReady=true
plates.forEach((b,k)=>b.onclick=()=>{if(k!==selectedProject)projectPicker.show(k);else detail(k)})
$('#less').onclick=()=>projectPicker.next(-1);$('#more').onclick=()=>projectPicker.next()
bindKeys($('#layerView'),projectPicker)
desk.onpointerdown=()=>projectStart=selectedProject
drag(desk,(_,dx)=>{let to=clamp(projectStart+round(dx/clamp(desk.offsetWidth*.13,50,95)),0,5);if(to!==selectedProject)projectPicker.show(to)})
desk.onpointermove=e=>{
 if(still)return
 let r=desk.getBoundingClientRect()
 glass.style.setProperty('--turn',((e.clientX-r.left)/r.width-.5)*26+'deg')
 glass.style.setProperty('--tilt',.52+((e.clientY-r.top)/r.height-.5)*.18)
}
desk.onpointerleave=()=>{glass.style.removeProperty('--turn');glass.style.removeProperty('--tilt')}
$('#workStory').addEventListener('click',e=>{if(e.target.closest('.toYear')){
 const year=Y.indexOf(P[selectedProject].year)
 if(year!==-1){overview(false);chooseYear(year);jumpTo('journey',strip)}
 }
})
function viewMode(mode){
 all('.view button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===mode))
 const parts=[$('#layerView'),$('#gridView')]
 parts.forEach((v,i)=>v.hidden=mode!==projectViews[i])
 const panel=parts[projectViews.indexOf(mode)]
 $('#workHint').textContent=['Drag the glass or choose a layer','Open a project for details'][projectViews.indexOf(mode)]
 if(mode==='stack')act(panel,[{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'none'}])
 else all('button',panel).forEach((b,i)=>act(b,[{opacity:0,translate:'0 65px',scale:.82},{opacity:1,translate:'0 0',scale:1}],{duration:600,delay:i*54,fill:'backwards'}))
}
all('.view button').forEach(b=>b.onclick=()=>viewMode(b.dataset.view))
const strip=$('.scale'),ruler=$('.ruler'),scrubber=$('#scrubber'),graph=$('.graph')
const gY=[132,113,104,68,75,43,15],gx=i=>12+i*976/6
let curve='M12 '+gY[0]
gY.forEach((y,i)=>{
 if(i>0)curve+=` C${gx(i)-81.33} ${gY[i-1]} ${gx(i)-81.33} ${y} ${gx(i)} ${y}`
 const b=all('.milestones button')[i];b.style.left=gx(i)/10+'%';b.style.top=y/1.5+'%'
})
$('#area').setAttribute('d',curve+' L988 150 H12Z')
$('#live').setAttribute('d',curve);$('#trace').setAttribute('d',curve)
let chosen=-1,timePos=0,timeGoal=0,seekFrame=0,lastSeek=0,dragYear=0
const dots=all('.milestones button')
function plot(v){
 const i=min(5,Math.floor(v)),x=v-i
 // Interpolate both axes along the same cubic segment as the graph.
 const xx=gx(i)+976/6*(1.5*x-1.5*x*x+x*x*x), yy=gY[i]+(gY[i+1]-gY[i])*(x*x*(3-2*x))
 graph.style.setProperty('--spot',xx/10+'%');graph.style.setProperty('--high',yy/1.5+'%')
 $('#fillwidth').setAttribute('width',xx)
 ruler.style.transform=`translate3d(${-v*100}%,0,0)`
}
function moveSeek(t){let step=clamp((t-lastSeek)/1000,.01,.04);lastSeek=t;timePos+=(timeGoal-timePos)*(1-Math.exp(-step*15))
 if(abs(timeGoal-timePos)<.002){timePos=timeGoal;seekFrame=0}else seekFrame=requestAnimationFrame(moveSeek)
 plot(timePos)}
const symbols=[
 '<path d="M8 46Q3 55 8 57T23 46H40Q51 59 57 56T55 28Q53 16 43 18H21Q12 15 10 27Z M16 31h12M22 25v12M44 27h1M39 33h1"/>',
 '<path d="M3 24L32 10l29 14-29 14zM14 31v14q17 12 36 0V31M59 26v20"/>',
 '<path d="M10 43H54V54H10Z M26 43V26H36V43M43 39H49M31 9a8 8 0 1 0 1 0Z"/>',
 '<path d="M4 12h56v40H4Z M5 22H59M11 17h1m5 0h1M23 29l-7 7 7 7M41 29l7 7-7 7M35 27l-6 18"/>',
 '<path d="M31 4 55 14V32Q50 51 31 60Q12 51 8 32V14Z M21 31L28 39 43 23"/>',
 '<path d="M10 7C10 35 54 29 54 57M54 7C54 35 10 29 10 57M11 12H53M17 21H47M17 43H47M11 52H53"/>',
 '<path d="M4 21 32 6l28 15-28 15z M4 32l28 15 28-15M4 43l28 15 28-15"/>'
]
function chooseYear(value,immediate=false){
 timeGoal=clamp(value,0,6)
 if(immediate||still){if(seekFrame)cancelAnimationFrame(seekFrame);seekFrame=0;timePos=timeGoal;plot(timePos)}
 else if(!seekFrame)seekFrame=requestAnimationFrame(moveSeek)
 let i=round(timeGoal)
 if(i===chosen)return
 chosen=i
 let [date,name,role,story]=J[i],p=journeyProjects[i]
 strip.setAttribute('aria-valuenow',i);strip.setAttribute('aria-valuetext',date+' · '+name)
 all('[data-year]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.year===i))
 dots.forEach((b,n)=>b.classList.toggle('passed',n<i))
 $('#earlier').disabled=i===0;$('#later').disabled=i===6
 fill($('#milestone'),`<div class="yearDisplay${i===0?' yearRange':''}"><time>${date}</time><svg class="stamp" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[i]}</svg></div><div class="history"><h3>${name}</h3><strong>${role}</strong><p>${story}</p>${p!=null?`<button class="exampleBtn" data-p="${p}">${[3,4].includes(i)?'Also in '+date+' · ':''}${N[p]||P[p].name} <span>+</span></button>`:i===6?'<a class="exampleBtn" href="#skills">Explore skills</a>':''}</div>`)
}
$('#earlier').onclick=()=>chooseYear(chosen-1)
$('#later').onclick=()=>chooseYear(chosen+1)
all('[data-year]').forEach(b=>b.onclick=()=>{chooseYear(+b.dataset.year);if(b.closest('.allYears')){overview(false);jumpTo('journey',strip)}})
strip.onpointerdown=()=>dragYear=timePos
drag(strip,(_,dx)=>chooseYear(dragYear-dx/ruler.offsetWidth,true),()=>chooseYear(chosen))
drag(graph,(_,d,e)=>{let r=graph.getBoundingClientRect();chooseYear(6*clamp(((e.clientX-r.left)/r.width-.012)/.976),true)},()=>chooseYear(chosen))
graph.addEventListener('click',e=>{if(e.target.closest('button'))return;let r=graph.getBoundingClientRect();chooseYear(round(6*(e.clientX-r.left)/r.width))})
$('#scrubber').onkeydown=e=>{
 const jump={Home:0,End:6,ArrowRight:chosen+1,ArrowLeft:chosen-1,ArrowUp:chosen-1,ArrowDown:chosen+1}
 if(e.key in jump){e.preventDefault();chooseYear(jump[e.key]);if(e.target.closest('.milestones'))dots[chosen].focus({preventScroll:true})}
}
// Keep wheel handling local. Once the end is reached, pass the next gesture to normal page scrolling.
let previousWheel=-9999,stepped=-9999,total=0,direction=0
scrubber.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||!e.cancelable)return
 const delta=(abs(e.deltaX)>abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode===1?18:e.deltaMode===2?120:1)
 if(!delta)return
 const now=performance.now(),sg=Math.sign(delta),gap=now-previousWheel
 if(direction!==sg||gap>155)total=0
 direction=sg;previousWheel=now
 if(chosen+sg<0||chosen+sg>6){total=0;return}
 e.preventDefault()
 total+=delta
 if(abs(total)>=36&&(gap>145||now-stepped>215||direction!==Math.sign(timeGoal-timePos)&&now-stepped>140)){
   stepped=now;total=0;chooseYear(chosen+sg)
 }
},{passive:false})
function overview(show){
 $('.allYears').hidden=!show;$('.chronicle').hidden=show
 $('#overview').innerHTML=show?icon('mouse')+' Slider':icon('menu')+' All years'
 act(show?$('.allYears'):$('.chronicle'),[{opacity:.2},{opacity:1}])
}
$('#overview').onclick=()=>overview($('.allYears').hidden)
chooseYear(0,true)

// Both pickers share the same keyboard, focus and dismissal behaviour.
function picker(host,label,items,choose){
 const key=host.id
 const path=key==='sortMenu'?mark('M4 6h16M4 12h11M4 18h6',18):''
 host.innerHTML=`<button class="pickToggle" aria-haspopup="listbox" aria-controls="${key}List" aria-expanded="false">${path}<span></span>${mark('M6 9l6 6 6-6',16)}</button>
 <div class="pickList" id="${key}List" role="listbox" aria-label="${label}" hidden>${list(items,(name,i)=>`<button type="button" role="option" id="${key}Opt${i}" tabindex="-1">${name}${mark('M5 12l4 4L19 6',18)}</button>`)}</div>`
 const button=$('.pickToggle',host),panel=$('.pickList',host),options=all('[role=option]',panel)
 let selected=0
 function select(i){
  selected=i
  $('span',button).textContent=items[i]
  button.setAttribute('aria-label',label+', '+items[i])
  options.forEach((b,n)=>b.setAttribute('aria-selected',i===n))
 }
 function hide(restore=false){
  panel.hidden=true;button.setAttribute('aria-expanded','false')
  if(restore)button.focus({preventScroll:true})
 }
 function open(i=selected){
  panel.hidden=false;button.setAttribute('aria-expanded','true')
  const field=host.getBoundingClientRect()
  const room=host.closest('dialog')?.getBoundingClientRect().bottom??innerHeight
  panel.style.maxHeight=max(120,min(410,room-field.bottom-20))+'px'
  options[i].focus({preventScroll:true});options[i].scrollIntoView({block:'nearest',behavior:'instant'})
  act(panel,[{opacity:.1,transform:'translateY(-5px) scale(.975)'},{opacity:1,transform:'none'}],{duration:185})
 }
 button.onclick=()=>panel.hidden?open():hide(true)
 options.forEach((b,i)=>b.onclick=()=>{select(i);hide(true);choose(i)})
 host.addEventListener('keydown',e=>{
  const i=options.indexOf(e.target)
  if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopPropagation();hide(true);return}
  if(e.key==='Tab'){if(!panel.hidden)hide(true);return}
  const next={ArrowDown:idx(i+1,items.length),ArrowUp:idx(i-1,items.length),Home:0,End:items.length-1}[e.key]
  if(next==null)return
  e.preventDefault();e.stopPropagation()
  if(panel.hidden)open(selected)
  else options[next].focus()
 })
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!host.contains(e.target))hide()})
 document.addEventListener('focusin',e=>{if(!panel.hidden&&!host.contains(e.target))hide()})
 host.closest('dialog')?.addEventListener('close',()=>hide())
 select(0)
 return {select,hide}
}

// A moving set of drawn connections runs directly from a field to its skills.
const skillMap=$('#network'),matrix=$('#skillMap'),threadLayer=$('#threads'),caption=$('.skillFoot p')
const areaPicker=picker($('#skillPicker'),'Skill category',disciplines.map(d=>d.name),i=>selectSkill.show(i))
let currentSkill=0,selectedTool=-1,originY=0,connectionFrame=0
const lineGroups=disciplines[0].tools.map((_,i)=>{
 const g=document.createElementNS('http://www.w3.org/2000/svg','g')
 g.innerHTML=seq(7,()=>'<path/>')+'<path class="pulse" pathLength="100"/>';threadLayer.append(g)
 g.style.setProperty('--delay',-i*.52+'s')
 return g
})
function drawConnections(animate=false) {
 cancelAnimationFrame(connectionFrame)
 if(matrix.hidden||!matrix.offsetWidth)return
 const frame=matrix.getBoundingClientRect(),compact=innerWidth<=800
 const pin=$(compact?'#skillPicker button':'.discipline [aria-pressed=true] i').getBoundingClientRect()
 const x0=compact?min(24,frame.width*.065):pin.left+pin.width/2-frame.left
 const y0=(compact?pin.bottom:pin.top+pin.height/2)-frame.top
 const points=all('.node i',skillMap).map(n=>{const r=n.getBoundingClientRect();return [r.left+r.width/2-frame.left,r.top+r.height/2-frame.top]})
 const first=originY||y0,started=performance.now()
 threadLayer.setAttribute('viewBox',`0 0 ${frame.width} ${frame.height}`)
 function draw(time){
  const progress=still||!animate?1:clamp((time-started)/570)
  originY=y0+(first-y0)*pow(1-progress,4)
  points.forEach(([x1,y1],i)=>{
   let dx=x1-x0,dy=y1-originY
   const midX=x0+dx*.47,midY=originY+dy*.58
   const wave=compact?0:(sin(i*1.66+currentSkill)*15)
   const strings=lineGroups[i].children
   for(let k=0;k<strings.length;k++){
    const strand=k===7?0:k-3,offset=strand*(compact?1.8:3.2)
    const d=compact?`M${x0} ${originY} C${x0+offset} ${originY+dy*.48} ${x0+offset*1.9} ${y1} ${x1} ${y1}`:
     `M${x0} ${originY} C${x0+dx*.32} ${originY+offset*.3} ${x0+dx*.24} ${midY+wave+offset} ${midX} ${midY+wave+offset} S${x1-dx*.36} ${y1} ${x1} ${y1}`
    strings[k].setAttribute('d',d)
   }
  })
  if(progress<1)connectionFrame=requestAnimationFrame(draw)
 }
 draw(started)
}
function illuminate(n){
 lineGroups.forEach((g,k)=>{g.classList.toggle('lit',k===n);g.classList.toggle('dim',n>=0&&k!==n)})
}
function describeTool(n=-1){
 selectedTool=n
 all('.node',skillMap).forEach((b,k)=>b.setAttribute('aria-pressed',n===k))
 illuminate(n)
 const area=disciplines[currentSkill]
 fill(caption,n<0?area.summary:`<strong>${area.tools[n]}</strong> ${area.notes[n]}`)
}
function showSkillIndex(on){
 $('#allSkills').hidden=!on;matrix.hidden=on;$('.skillHelp').hidden=on
 $('#mapMode').setAttribute('aria-pressed',!on);$('#indexMode').setAttribute('aria-pressed',on)
 if(!on)drawConnections()
 act(on?$('#allSkills'):matrix,[{opacity:0},{opacity:1}],{duration:320})
}
$('#indexMode').onclick=()=>showSkillIndex(true)
$('#mapMode').onclick=()=>showSkillIndex(false)
const selectSkill=use('.discipline button',i=>{
 currentSkill=i;areaPicker.select(i)
 const area=disciplines[i]
 skillMap.setAttribute('aria-label',area.name+' skills')
 skillMap.innerHTML=list(area.tools,(name,j)=>`<button class="node" aria-pressed="false" style="--push:${[0,6,10,10,6,0][j]}%"><i></i><span>${name}</span>${mark('M6 12h12M12 6v12',18)}</button>`)
 all('.node',skillMap).forEach((b,n)=>{
  b.onclick=()=>describeTool(n===selectedTool?-1:n)
  b.onpointerenter=e=>{if(e.pointerType==='mouse')illuminate(n)}
  b.onpointerleave=()=>illuminate(selectedTool)
  b.onfocus=()=>illuminate(n);b.onblur=()=>illuminate(selectedTool)
  b.onkeydown=e=>{
   let to={ArrowUp:n-1,ArrowDown:n+1,Home:0,End:area.tools.length-1}[e.key]
   if(to!=null){e.preventDefault();all('.node',skillMap)[idx(to,area.tools.length)].focus()}
  }
  act($('span',b),[{opacity:0,transform:'translateX(-15px)'},{opacity:1,transform:'none'}],{delay:n*45,duration:460,fill:'backwards'})
 })
 describeTool();drawConnections(true)
})
new ResizeObserver(()=>drawConnections()).observe(matrix)
document.fonts.ready.then(()=>drawConnections())
$('.discipline').addEventListener('keydown',e=>{
 const n={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key]
 if(!n)return
 e.preventDefault();selectSkill.next(n);all('.discipline button')[selectSkill.index].focus({preventScroll:true})
})
function openSkill(i,tool=-1){
 showSkillIndex(false);selectSkill.show(i)
 if(tool>=0)describeTool(tool)
 jumpTo('skills',tool>=0?all('.node',skillMap)[tool]:null)
}
all('#allSkills button').forEach((el,i)=>el.onclick=()=>openSkill(i))


const showMail=$('#showMail'),emailPanel=$('#emailPanel'),mailTo=$('#mailTo'),copyMail=$('#copyMail')
let mailTimer
showMail.onclick=()=>{
 const show=emailPanel.hidden
 showMail.setAttribute('aria-expanded',String(show))
 emailPanel.hidden=!show
 if(!show){clearTimeout(mailTimer);$('#mailStatus').textContent='';mailTo.textContent='';mailTo.removeAttribute('href');return}
 mailTo.textContent=emailAddress;mailTo.href='mailto:'+emailAddress
 act(emailPanel,[{opacity:0,transform:'translateY(-10px) scale(.97)'},{opacity:1,transform:'none'}],{duration:380})
}
copyMail.onclick=async()=>{
 let copied=false
 try{await navigator.clipboard.writeText(emailAddress);copied=true}catch{
  const sel=getSelection(),rg=document.createRange()
  rg.selectNodeContents(mailTo);sel.removeAllRanges();sel.addRange(rg)
  try{copied=document.execCommand('copy')}catch{}
  if(copied)sel.removeAllRanges()
 }
 const status=$('#mailStatus')
 status.textContent=copied?'Email copied':'Address selected. Use Copy to save it.'
 clearTimeout(mailTimer);mailTimer=setTimeout(()=>status.textContent='',2600)
}

// The repository index uses a two-pane browser on desktop and a drill-down view on phones.
const normalizeQuery=s=>String(s).toLowerCase().replace(/[_.–\/-]+/g,' ').trim().replace(/\s+/g,' ')
function repoKeywords(i){
 const p=P[i]
 return [N[i]||'',p.name,p.year,p.category,p.desc,p.stack.includes('not listed')?'':p.stack,p.url.split('/').pop(),i===0?'capstone':'',p.year==='2019–20'?'2020':''].join(' ')
}
const repoIndex=P.map((p,i)=>normalizeQuery(repoKeywords(i)))
const collection=$('.library')
const arrangeCollection=()=>{
 const topics=['All','Web & tools','Data & research','Games & graphics','Archive & practice']
 const labels=['All','Web & tools','Data','Games','Practice']
 const small=matchMedia('(max-width:800px)')
 const glyphs=[
 'M9 3q0 5 6 9t0 9M15 3q0 5-6 9t0 9M9 5h6M9 19h6M8 12h8','M2 6h20v14H2zM6 7v12M18 7v12M3 10h3M3 16h3M18 10h3M18 16h3M10 10l4 3-4 3z',skillSymbols[4],
 'M3 5c3-1 6 0 9 2 3-2 6-3 9-2v14q-5-1-9 2-4-3-9-2zM12 7v14','M3 8l4-3 5 3 5-3 4 3-2 9-4-2-3 3-3-3-4 2zM7 10l3 2M17 10l-3 2',skillSymbols[7],
 skillSymbols[0],skillSymbols[2],'M4 5l14 14M20 5 6 19M15 17l4-4M5 13l4 4M4 5l1 4M20 5l-1 4',skillSymbols[6],
 'M4 21h16v-5H4zM12 16V9M12 3a3 3 0 1 0 .01 0M16 13h2','M3 4h18v16H3zM3 8h18M6 12h6M6 16h10','M3 19h5V9h5v9h8V5H10M3 13V4h4',
 'M3 3h18v8H3zM9 3v4m6 0v4M3 7h18M7 21h10M12 16h.1','M5 16q-4-1-3-5t5-3q3-8 9 0Q22 7 22 12q0 4-4 4zM8 19l-1 2m5-2-1 2m5-2-1 2',
 'M3 4h18v16H3zM8 8a2 2 0 1 0 .01 0M5 16q3-5 6 0M14 9h4M14 13h4','M3 4h18v16H3zM3 9h18M9 4v16M15 4v16M3 14h18',
 'M5 3h10l4 4v14H5zM14 3v6h5M8 13h8M8 17h5','M8 15L6 9l8-6 7 0v7l-6 8zM10 18l-3 3M6 14l-3 3M14 9h.1',
 skillSymbols[11],'M6 20q0-6 6-6t6 6zM12 3a4 4 0 1 0 .1 0z',skillSymbols[4],'M2 14l4-7h12l4 7v4H2zM4 14h3M17 14h3M5 18v2M19 18v2',
 'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z','M7 8a5 5 0 1 1 8 4q-3 1-3 4M12 20v.2','M3 19L12 3l9 16zM9 16l3-6 3 6',
 'M5 6h14v12H5zM3 3h18M3 21h18','M4 5h16v14H4zM12 5v14M4 12h16','M18 6a9 9 0 1 0 0 12l-7-6zM20 12h1M11 7h.2',
 'M12 2v20M2 12h20M5 5l14 14M5 19 19 5','M3 3l18 18M21 3 3 21M3 7l14 14M21 7 7 21','M12 22v-9L5 6M12 13l7-7M5 11V5h6M19 11V5h-6',
 'M4 3h16v18H4zM8 7h8M8 12h1m3 0h1m3 0h1M8 16h1m3 0h5','M3 5h18v14H3zM3 6l9 7 9-7','M8 3h8v18H8zM8 12h8M11 7h.1M13 16h.1',
 'M3 4h10v10H3zM16 9a6 6 0 1 1-6 6']
 const nameOf=i=>P[i].name
 const shortStack=i=>P[i].stack.includes('not listed')?'':P[i].stack
 const repoGlyph=i=>mark(glyphs[i]||paths.ui,22)

 collection.innerHTML=`<div class="catalogue">
 <div class="repoExplorer"><div class="repoHead">
 <div class="row"><h2 id="library-title">Repositories</h2><button class="dismiss" aria-label="Close repositories">${mark('M5 5l14 14M5 19 19 5',18)}</button></div>
 <div class="queryBar"><label>${icon('search',19)}<input type="search" aria-label="Search repositories" placeholder="Search by name, tool or year" autocomplete="off"></label>
 <div class="pickerShell sorting" id="sortMenu"></div></div>
 <div class="repoTabs" role="group" aria-label="Filter by category">${list(labels,(t,i)=>`<button data-topic="${i}">${t}</button>`)}</div>
 <div class="row repoMeta"><span role="status"></span><button id="resetFilter" hidden>Clear filters</button></div>
 </div><div class="results" role="group" aria-label="Repository list"></div></div>
 <article id="repoInfo" aria-live="polite" aria-atomic="true"></article></div>`
 const query=$('input',collection),results=$('.results',collection),pane=$('#repoInfo'),count=$('.repoMeta span',collection),reset=$('#resetFilter')
 const orders=['picks','recent','early','az']
 let selected=0,cat=0,shown=[],order=orders[0]
 const sortPicker=picker($('#sortMenu'),'Sort repositories',['Featured','Newest','Oldest','A to Z'],i=>{order=orders[i];refresh()})
 function preview(i){
  selected=i
  for(const b of all('[data-repo]',results))b.setAttribute('aria-pressed',+b.dataset.repo===i)
  if(i===-1){
   pane.innerHTML=`<div class="emptyMark">${mark('M3 6h6l2 3h10v10H3zM9 14h6',72)}</div>`
   return
  }
  let p=P[i]
  pane.innerHTML=`<div class="repoVisual">${i<6?art(i):`<div class="prism"><div>${repoGlyph(i)}</div></div>`}</div>
  <div class="repoCopy"><div class="mono">${p.year} &nbsp; / &nbsp; ${p.category}</div><h3>${p.name}</h3><p>${p.desc}</p>
  ${shortStack(i)?chips(shortStack(i).replaceAll(' · ',', ')):''}
  <a class="act" target="_blank" rel="noopener" href="${p.url}">View on GitHub</a></div>`
  pane.scrollTop=0
  act($('.repoVisual',pane),[{opacity:.2,transform:'translateY(12px) scale(.9)'},{opacity:1,transform:'none'}],{duration:480})
  act($('.repoCopy',pane),[{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:350})
 }
 function refresh(){
  let q=normalizeQuery(query.value)
  all('.repoTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',cat===i))
  reset.hidden=!q&&!cat&&order==='picks'
  shown=P.map((p,i)=>i).filter(i=>{
   const p=P[i],words=repoIndex[i]
   return (!cat||p.category===topics[cat])&&q.split(/\s+/).every(word=>words.includes(word))
  })
  if(order==='az')shown.sort((a,b)=>nameOf(a).localeCompare(nameOf(b)))
  if(order==='early'||order==='recent')shown.sort((a,b)=>(P[a].year-P[b].year)*(order==='early'?1:-1))
  results.innerHTML=list(shown,i=>`<button class="repoRow" data-repo="${i}" aria-label="${nameOf(i)}"><span class="repoGlyph">${repoGlyph(i)}</span><span class="repoName"><strong>${nameOf(i)}</strong><small>${shortStack(i).split(' · ').slice(0,3).join(' · ')||'Archived files'}</small></span><time>${P[i].year}</time></button>`)
  if(!shown.length)results.innerHTML='<div class="emptyRepo"><strong>No matching repositories</strong><p>Try a different year or a shorter search.</p><button class="linebtn" id="retryRepo">Show all repositories</button></div>'
  count.textContent=shown.length+' '+(shown.length===1?'repository':'repositories')
  results.scrollTop=0
  preview(shown[0]??-1)
 }
 function clear(){cat=0;order=orders[0];sortPicker.select(0);sortPicker.hide();query.value='';refresh()}
 $('#browseAll').onclick=()=>{
  clear();collection.showModal();collection.scrollTop=0
  if(!small.matches)query.focus({preventScroll:true})
  else $('.dismiss',collection).focus({preventScroll:true})
 }
 reset.onclick=()=>{clear();query.focus()}
 query.oninput=refresh
 all('.repoTabs button').forEach((b,i)=>b.onclick=()=>{cat=i;refresh()})
 results.onclick=e=>{
  if(e.target.closest('#retryRepo')){clear();query.focus();return}
  const b=e.target.closest('[data-repo]');if(!b)return
  const i=+b.dataset.repo
  preview(i)
  if(small.matches)detail(i)
 }
 collection.addEventListener('keydown',e=>{
  if(!shown.length||e.target.closest('#sortMenu'))return
  if(e.key==='Enter'&&e.target===query){
   e.preventDefault()
   if(small.matches)$('.repoRow',results)?.click()
   else $('.repoRow',results)?.focus()
   return
  }
  if(!['ArrowUp','ArrowDown'].includes(e.key)||!(e.target===query||e.target.closest('.repoRow')))return
  e.preventDefault()
  let i=e.target===query?0:clamp(shown.indexOf(selected)+(e.key==='ArrowDown'?1:-1),0,shown.length-1)
  preview(shown[i]);const b=all('.repoRow',results)[i];b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',behavior:'instant'})
 })
}
arrangeCollection()

const menu=$('.quick'),input=$('#find'),hits=$('#destinations'),clearSearch=$('#clearSearch')
const arrow=mark('M5 12h14m-6-6 6 6-6 6',17)
const shortcuts=['M3 11l9-8 9 8v10H3zM9 21v-7h6v7',paths.stack,'M3 18l6-7 5 3 7-10M15 4h6v6','M7 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M7 8l9 4-8 6','M3 5h18v14H3zM3 6l9 7 9-7']
function jumpTo(id,focusTarget){
 const section=$('#'+id)
 section.tabIndex=-1
 const title=$('.display',section)
 if(title&&seen.has(title)&&!still&&title.getBoundingClientRect().top>=0)typeIn(title,id==='intro')
 ;(focusTarget||section).focus({preventScroll:true})
 section.scrollIntoView({behavior:smooth()})
}
const jumps=labels.map((name,i)=>({
 name,group:'Go to',symbol:shortcuts[i],extra:['introduction home Sridhar Patel about','selected work portfolio','timeline experience work education','technologies stack tools','get in touch email linkedin github'][i],
 go:()=>jumpTo(ids[i])
}))
const browse={name:'Browse all repositories',group:'Go to',symbol:paths.grid,extra:'archive github all projects',go:()=>$('#browseAll').click()}
const works=P.map((p,i)=>({
 name:p.name,group:'Projects',symbol:paths.stack,hint:p.year,extra:repoKeywords(i),go:()=>detail(i)
}))
const learning=J.map(([date,name,role],i)=>({
 name,group:'Journey',symbol:shortcuts[2],hint:date,extra:date+' '+role+(i===0?' 2020':''),
 go:()=>{overview(false);chooseYear(i,true);jumpTo('journey',strip)}
}))
const skillEntries=disciplines.flatMap(({name,tools,symbol},i)=>[
 {name,group:'Skills',symbol,hint:'Category',extra:['frontend front end web','backend back end','programming','windows games','storage','machine learning data science analytics','devops deployment','quality security'][i],go:()=>openSkill(i)},
 ...tools.map((tool,k)=>({name:tool,group:'Skills',symbol,hint:name,extra:({JavaScript:'js',TypeScript:'ts',PostgreSQL:'postgres','C#':'csharp','Responsive UI':'responsive design',AWS:'amazon web services','scikit-learn':'sklearn','Node.js':'nodejs','Next.js':'nextjs','End-to-end tests':'e2e'})[tool]||'',go:()=>openSkill(i,k)}))
])
const entries=[...jumps,browse,...skillEntries,...learning,...works]
let matches=[],activeHit=-1
function setActiveHit(i,scroll=true){
 const buttons=all('[data-hit]',hits)
 if(!buttons.length){input.removeAttribute('aria-activedescendant');return}
 buttons[activeHit]?.setAttribute('aria-selected','false')
 activeHit=idx(i,buttons.length)
 let item=buttons[activeHit]
 item.setAttribute('aria-selected','true')
 input.setAttribute('aria-activedescendant',item.id)
 if(scroll)item.scrollIntoView({block:'nearest',behavior:'instant'})
}
function searchEntries(){
 const q=normalizeQuery(input.value),tokens=q.split(' ')
 clearSearch.hidden=!input.value
 let groups=new Map()
 const add=(group,e)=>{if(!groups.has(group))groups.set(group,[]);groups.get(group).push(e)}
 if(!q){
  ;[...jumps.filter((_,i)=>!$('#'+ids[i]).matches('.hero')||scrollY>innerHeight*.6),browse].forEach(e=>add('Go to',e))
  works.slice(0,3).forEach(e=>add('Featured projects',e))
 }else{
  let ranked=[]
  for(const e of entries){
   const name=normalizeQuery(e.name),details=normalizeQuery(e.extra+' '+(e.hint||''))
   const text=name+' '+details
   if(!tokens.every(s=>text.includes(s)))continue
   const score=name===q?0:name.startsWith(q)?1:name.includes(q)?2:details===q||e.hint===q?3:tokens.every(s=>name.includes(s))?4:5
   ranked.push({e,score})
  }
  ranked.sort((a,b)=>a.score-b.score).forEach(({e})=>add(e.group,e))
 }
 matches=[];activeHit=-1
 hits.innerHTML=list([...groups],([group,items])=>`<div role="group" aria-label="${group}"><div class="findGroup" aria-hidden="true">${group}</div>${list(items,e=>{
  const n=matches.push(e)-1
  return `<div id="hit-${n}" role="option" data-hit="${n}" aria-selected="false">${mark(e.symbol,19)}<strong>${e.name}</strong>${e.hint?`<small>${e.hint}</small>`:''}${arrow}</div>`
 })}</div>`)||`<div class="noHits">${icon('search',28)}<strong>No results found</strong><span>Try a project, a skill or a year.</span></div>`
 hits.scrollTop=0
 $('#searchStatus').textContent=q?matches.length+(matches.length===1?' result':' results'):'Quick links'
 setActiveHit(0,false)
}
function openResult(i){
 let hit=matches[i]
 if(!hit)return
 fromRect=$('#hit-'+i,menu)?.getBoundingClientRect();menu.close();hit.go()
}
const tightSearch=matchMedia('(max-width:480px)'),compactArchive=matchMedia('(max-width:600px), (min-width:801px) and (max-width:1080px)')
function searchSize(){
 input.placeholder=tightSearch.matches?'Search portfolio':'Search projects, skills or years'
 $('input',collection).placeholder=compactArchive.matches?'Search repos':'Name, tool or year'
}
searchSize();tightSearch.addEventListener('change',searchSize);compactArchive.addEventListener('change',searchSize)
input.oninput=searchEntries
clearSearch.onclick=()=>{input.value='';searchEntries();input.focus()}
hits.onpointerdown=e=>{if(e.pointerType==='mouse')e.preventDefault()}
hits.onclick=e=>{let option=e.target.closest('[data-hit]');if(option)openResult(+option.dataset.hit)}
hits.onpointermove=e=>{
 if(e.pointerType!=='mouse'||!(e.movementX||e.movementY))return
 const option=e.target.closest('[data-hit]')
 if(option&&activeHit!==+option.dataset.hit)setActiveHit(+option.dataset.hit,false)
}
function showMenu(){
 if($('dialog[open]'))return
 input.value='';searchEntries();menu.showModal();input.focus({preventScroll:true})
}
all('.jumpKey').forEach(b=>b.onclick=showMenu)
document.addEventListener('keydown',e=>{
 if(e.isComposing)return
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault()
  if(collection.open&&!projectSheet.open){$('input',collection).focus();return}
  if(!e.repeat)menu.open?menu.close():showMenu()
  return
 }
 if(!menu.open||e.target!==input)return
 if(e.key==='Enter'&&!e.repeat){e.preventDefault();openResult(activeHit)}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setActiveHit(activeHit+(e.key==='ArrowDown'?1:-1))}
})

// Keep section links inside the portfolio in embedded and standalone previews.
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]')
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
 const dest=document.getElementById(link.getAttribute('href').slice(1))
 if(dest){e.preventDefault();jumpTo(dest.id)}
})
const dock=$('.dock'),sections=all('main>.panel')
let scheduled=false
function scrollUpdate(){
 scheduled=false;let current=0
 sections.forEach((part,i)=>{
   let y=part.getBoundingClientRect().top
   if(y<innerHeight*.45)current=i
   if(i>0&&!still){
    const distance=i===4?min(innerHeight,part.offsetHeight):innerHeight
    let r=clamp((innerHeight-y)/max(1,distance))
    part.style.setProperty('--peel',(1-r)*120+'px')
    part.style.setProperty('--inset',(1-r)*5+'%')
   }
 })
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)current=4
 dock.inert=scrollY<innerHeight*.68||current===4;dock.classList.toggle('visible',!dock.inert)
 all('a',dock).forEach((a,i)=>a.classList.toggle('here',i===current))
 $('i',dock).style.transform='scaleX('+clamp(scrollY/max(1,document.documentElement.scrollHeight-innerHeight))+')'
}
function requestScroll(){if(!scheduled){scheduled=true;requestAnimationFrame(scrollUpdate)}}
addEventListener('scroll',requestScroll,{passive:true});addEventListener('resize',requestScroll)
// Animate the visible title, not the panel whose edge may appear long before it.
const headings=all('.display[data-reveal]')
function prepareType(el){
 if(el.querySelector('.glyph'))return
 el.setAttribute('aria-label',Array.from(el.childNodes,n=>n.nodeName==='BR'?' ':n.textContent).join('').trim())
 for(const node of Array.from(el.childNodes)){
  if(node.nodeType!==3&&node.nodeName!=='EM')continue
  const tokens=document.createDocumentFragment()
  for(const word of node.textContent.split(/(\s+)/)){
   if(!word)continue
   if(!word.trim()){tokens.append(word);continue}
   const group=document.createElement('span')
   group.className='word';group.setAttribute('aria-hidden','true')
   for(const character of word){
    const glyph=document.createElement('span');glyph.className='glyph'
    glyph.textContent=character;group.append(glyph)
   }
   tokens.append(group)
  }
  if(node.nodeName==='EM')node.replaceChildren(tokens)
  else node.replaceWith(tokens)
 }
}
function typeIn(el,hero=false,compact=false){
 if(still||!el||document.hidden)return
 prepareType(el)
 const letters=all('.glyph',el)
 const stagger=compact?min(38,420/letters.length):hero?91:min(86,900/letters.length)
 for(const [i,ch] of letters.entries()){
  ch.getAnimations().forEach(a=>a.cancel())
  act(ch,[
   {opacity:0,transform:'translateY(.79em) rotate(7deg)',filter:'blur(9px)',offset:0},
   {opacity:.82,transform:'translateY(.13em) rotate(0deg)',filter:'blur(2px)',offset:.55},
   {opacity:1,transform:'none',filter:'blur(0px)'}
  ],{delay:(hero?220:compact?20:115)+stagger*i,duration:compact?470:760,easing:'cubic-bezier(.22,.66,.22,1)',fill:'backwards'})
 }
}
function revealVisibleTitle(){
 if(still||document.hidden)return
 for(const el of headings){
  const rect=el.getBoundingClientRect()
  if(rect.bottom>0&&rect.top<innerHeight)typeIn(el,el.tagName==='H1')
 }
}
const seen=new WeakSet()
function trackTitle(el,entry){
 if(!entry.isIntersecting){
  seen.delete(el);return
 }
 if(entry.intersectionRatio<.35||seen.has(el)||still||document.hidden)return
 seen.add(el)
 typeIn(el,el.tagName==='H1')
}
headings.forEach(el=>{prepareType(el);if(!still)el.classList.add('waiting')})
const titleObserver=new IntersectionObserver(rows=>rows.forEach(e=>{
 if(e.isIntersecting&&e.intersectionRatio>=.35){
  e.target.classList.remove('waiting')
 }
 trackTitle(e.target,e)
}),{threshold:[0,.35,.75,1]})
Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,700))]).then(()=>{
 headings.forEach(el=>titleObserver.observe(el))
})
document.addEventListener('visibilitychange',revealVisibleTitle)
window.addEventListener('pageshow',e=>{if(e.persisted)revealVisibleTitle()})
const entrance=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){
 const items=all('[data-reveal]:not(.display)',e.target)
 items.forEach((el,i)=>act(el,[{opacity:0,transform:'translateY(19px)'},{opacity:1,transform:'none'}],{delay:i*92,duration:700,fill:'backwards'}))
 if(e.target===sculpture.parentElement)act(sculpture,[{opacity:0,scale:.88},{opacity:1,scale:1}],{duration:900})
 if(e.target.id==='projects')plates.forEach((b,i)=>act(b,[{translate:'0 -45%',opacity:0},{translate:'0 0'}],{delay:65*(5-i),fill:'backwards',duration:790}))
 if(e.target.id==='journey'){
  e.target.classList.add('arrived')
  act($('.graph'),[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:1050})
 }
 entrance.unobserve(e.target)
}}),{threshold:.1})
sections.forEach(s=>entrance.observe(s))


const portrait=$('.portrait')
portrait.onpointermove=e=>{
 if(still||e.pointerType==='touch')return
 let r=portrait.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width),y=clamp((e.clientY-r.top)/r.height)
 portrait.style.transform=`perspective(770px) rotateY(${(x-.5)*25}deg) rotateX(${(.5-y)*19}deg)`
 portrait.style.setProperty('--lx',x*100+'%');portrait.style.setProperty('--ly',y*100+'%')
}
portrait.onpointerleave=()=>{portrait.style.transform='';portrait.classList.remove('unpin')}
portrait.onclick=()=>{
 const active=portrait.classList.toggle('flipped')
 portrait.classList.toggle('unpin',!active)
 portrait.setAttribute('aria-pressed',active)
}
let fromRect
document.addEventListener('click',e=>{
 const origin=e.target.closest('button')
 fromRect=null
 if(!origin)return
 const source=origin.closest('#workStory')?$('.plate[aria-pressed=true]'):origin
 fromRect=source.getBoundingClientRect()
},true)
const projectSheet=$('.detail')
new MutationObserver(()=>{
 if(!projectSheet.open||still)return
 const r=projectSheet.getBoundingClientRect(),o=fromRect
 const tx=o?o.x+o.width*.5-(r.x+r.width*.5):0
 const ty=o?o.y+o.height*.5-(r.y+r.height*.5):70
 act(projectSheet,[{transform:`translate(${tx}px,${ty}px) scale(.24) rotate(-6deg)`,opacity:0,borderRadius:'48px'},{transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1,borderRadius:'28px'}],{duration:620})
 act($('.prose',projectSheet),[{transform:'translateY(22px)',opacity:0},{transform:'none',opacity:1}],{delay:220,duration:470,fill:'backwards'})
 fromRect=null
}).observe(projectSheet,{attributes:true,attributeFilter:['open']})
scrollUpdate()

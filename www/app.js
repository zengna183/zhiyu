const $=s=>document.querySelector(s), root=$('main'), dlg=$('dialog')
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const cats=['商业与业务','需求与设计','数据分析','产品策略','技术与 AI','项目管理']
const inds='电商 本地生活 内容社区 视频娱乐 社交通信 游戏 AI产品 企业服务 效率工具 搜索 广告 出行 旅游 金融 教育 招聘'.split(' ')
const paths={
read:'M3 19 9 5l6 14M5 14h8M16 12q5-3 5 1v6m0-5q-7 0-5 4 2 2 5-1',
backup:'M12 15V3M7 8l5-5 5 5M4 14v5q0 2 2 2h12q2 0 2-2v-5',
update:'M20 9a8.5 8.5 0 0 0-15-2L3 10m0-6v6h6M4 15a8.5 8.5 0 0 0 15 2l2-3m0 6v-6h-6',
info:'M2.5 12a9.5 9.5 0 1 0 19 0 9.5 9.5 0 1 0-19 0M12 11v6M12 7v.4',
search:'M3 10.5a7.5 7.5 0 1 0 15 0 7.5 7.5 0 1 0-15 0M16 16l5 5',
down:'M5 9l7 7 7-7',
chip:'M7 5h10q2 0 2 2v10q0 2-2 2H7q-2 0-2-2V7q0-2 2-2ZM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
database:'M4 6a8 3.3 0 1 0 16 0 8 3.3 0 1 0-16 0M4 6v12a8 3.3 0 0 0 16 0V6M4 12a8 3.3 0 0 0 16 0',
bars:'M3 20h18M5 16v-5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v5M11 16V5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11M17 16V9a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v7',
route:'M12 21v-5c0-4-6.5-4-6.5-9V4M2 7.5 5.5 4 9 7.5M12 16c0-4 6.5-4 6.5-9V4M15 7.5 18.5 4 22 7.5',
compass:'M2.5 12a9.5 9.5 0 1 0 19 0 9.5 9.5 0 1 0-19 0M16.5 7.5l-3 6-6 3 3-6z',
logo:'M1 15C7 15 8 6 12 6S17 14 23 14Q14 19 1 17',
sun:'M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
books:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
code:'M3 5l7 7-7 7m10 0h9',user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-3q0-5 8-5t8 5v3z',
cal:'M3 5h18v16H3zM3 10h18M7 2v5m10-5v5',play:'M5 3l15 9-15 9z',rev:'M3 6v6h6M3 12a9 9 0 1 1 2 6',back:'M15 4l-8 8 8 8',next:'M9 4l8 8-8 8',mark:'M5 3h14v18l-7-5-7 5z',chart:'M4 20V12m8 8V4m8 16V8',check:'M3 12l6 6L21 5'}
const icon=(n,fill=false)=>'<svg viewBox="0 0 24 24"><path d="'+paths[n]+'" fill="'+(fill?'currentColor':'none')+'"/></svg>'
const btn=(a,t,c='',label='')=>'<button class="'+c+'" data-a="'+a+'" '+(label?'aria-label="'+label+'"':'')+'>'+t+'</button>'
const item=(a,t,v='',ic='')=>btn(a,(ic?icon(ic):'')+'<span class=grow>'+t+'</span><small>'+v+'</small>'+icon('next'),'item')
const header=(t,r='')=>'<header>'+btn('back',icon('back'),'','返回')+t+(r||'<span style="width:44px"></span>')+'</header>'
const box=t=>'<div class=box>'+t+'</div>',bottom=t=>'<div class=bottom>'+t+'</div>'
const pair=(a,b)=>'<div class=pair>'+a+b+'</div>', title=t=>'<h1>'+t+'</h1>'
const navs=['今日','知识库','实战','我的']
const nav=i=>'<div class=spacer></div><nav aria-label="主导航"><i aria-hidden="true"></i>'+navs.map((t,j)=>btn('nav:'+j,icon(['sun','books','compass','user'][j])+t,i===j?'on':'')).join('')+'</nav>'
function day(n=0){let d=new Date(); d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
const defaults=()=>({limit:10,levels:[],groups:[],industries:[],marks:[],history:{},dates:{},font:17,light:100,contrast:false,quiet:false})
let u={...defaults(),...JSON.parse(localStorage.zhiyu||'{}')}, db=JSON.parse(localStorage.pack||'{"version":0,"cards":[]}'),page='0',stack=[],cat=-1,filter='',query='',fav=false,selected,answer,face=0,timer
const save=()=>{try{localStorage.zhiyu=JSON.stringify(u)}catch{toast('空间不足，请导出备份')}}
function toast(t){clearTimeout(timer);$('aside').textContent=t;timer=setTimeout(()=>$('aside').textContent='',2300)}
function go(p){stack.push(page);page=p;draw()}
function back(){if(page==='card'&&trail.length){[selected,face]=trail.pop();draw();return}if(page==='1'&&cat>=0){cat=-1;filter='';draw();return}page=stack.pop()||'0';draw()}
const count=(d=day())=>u.dates[d]||[0,0]
const marked=id=>u.marks.includes(id)
const toggle=(list,k)=>list.includes(k)?list.splice(list.indexOf(k),1):list.push(k)
const find=id=>db.cards.find(c=>c.id===id)
function queue(review){
 return db.cards.filter(c=>review?u.history[c.id]?.due<=day():!u.history[c.id]&&(!u.levels.length||u.levels.includes(c.level||"L1"))&&(!u.groups.length||u.groups.includes(c.group))&&(!u.industries.length||!c.industry||c.industry==='通用'||u.industries.includes(c.industry))).slice(0,review?Infinity:Math.max(0,u.limit-count()[0])).map(c=>c.id)
}
function streak(){let i=count().some(Boolean)?0:1,n=0;while(count(day(-i++)).some(Boolean))n++;return n}
function home(){
 const label=u.groups.join('、')||u.industries.join('、')||'全部知识'
 return '<header><div class=brand>'+icon('logo')+'知屿</div>'+btn('calendar',icon('cal'),'','学习日历')+'</header>'+btn('scope','<span>'+esc(label)+'</span>'+icon('down'),'pill',esc('学习范围，'+label))+'<div class=spacer style="flex:12"></div>'+
 (db.cards.length?pair(...['开始学习','复习'].map((t,i)=>{
 let s=u.sessions?.[i],n=s?s.ids.length:queue(i).length
 return btn('start:'+i,icon(i?'rev':'play')+(s?'继续'+(i?'复习':'学习'):t)+'<small>'+n+(i?' 张待复习':' 张新卡')+'</small>','glass hero')
 })):box('<div class="center empty-home">'+icon('books')+'<h2>知识库还是空的</h2><p>导入知识包后，就可以开始学习。</p>'+btn('import','导入知识包','primary')+btn('update','检查更新','secondary')+'</div>'))+nav(0)
}
let draft,expanded=false,offset=0
function sheet(t,body){dlg.innerHTML='<header><h2>'+t+'</h2>'+btn('close','完成','accent')+'</header>'+body;if(!dlg.open)dlg.showModal()}
const levels=['L1 入门','L2 应用','L3 进阶']
function scope(){
 sheet('学习范围','<section class=scope-options><h3>业务方向</h3><div class=wrap>'+['全部行业',...inds.slice(0,expanded?16:4)].map((t,i)=>btn('ind:'+i,t,'chip '+((i?draft.industries.includes(t):!draft.industries.length)?'on':''))).join('')+(expanded?'':btn('more','更多 ›','chip'))+'</div><h3>学习难度</h3><div class=wrap>'+levels.map((t,i)=>btn('level:'+i,t,'chip '+(!draft.levels.length||draft.levels.includes(t.slice(0,2))?'on':''))).join('')+'</div><small>不选时包含全部难度</small><h3>专业能力</h3><div class=group-options>'+cats.map((t,i)=>btn('group:'+i,'<span>'+t+'</span>'+icon('check'),'item '+(draft.groups.includes(t)?'chosen':''))).join('')+'</div><div class="row limit"><span class=grow>每日新卡</span>'+btn('minus','−')+draft.limit+btn('plus','＋')+'</div></section>')
}
function calendar(){
 const d=new Date(day(offset)+'T12:00:00'),mon=offset-(d.getDay()+6)%7
 sheet('学习日历','<div class=row>'+btn('week:-7','‹')+day(mon)+' — '+day(mon+6).slice(5)+btn('week:7','›')+'</div><div class=week>'+[...'一二三四五六日'].map((t,i)=>btn('date:'+(mon+i),'<span>'+t+'<br>'+day(mon+i).slice(-2)+'</span>',mon+i===offset?'on':'')).join('')+'</div><h3>'+day(offset)+'</h3>'+box('<div class=item>新学　'+count(day(offset))[0]+' 张</div><div class=item>复习　'+count(day(offset))[1]+' 张</div>')+'<p>已连续学习 '+streak()+' 天</p>')
}
function results(){
 const list=db.cards.filter(c=>(!fav||marked(c.id))&&(cat<0||c.group===cats[cat])&&(!filter||c.topic===filter)&&[c.title,c.en,c.aliases,c.industry,c.topic,c.type,c.level,c.scenario,c.tools,c.tags].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
 return list.map(c=>'<div class="item">'+btn('open:'+c.id,'<span><h3>'+esc(c.title)+'</h3><em>'+esc(c.en)+'</em></span>','grow item')+btn('mark:'+c.id,icon('mark',marked(c.id)),'','收藏')+'</div>').join('')||'<p>暂无匹配的知识点</p>'
}
function librarySwitch(){
 return '<div class="library-switch" role="group" aria-label="知识库筛选" data-fav="'+fav+'">'+
  ['全部','已收藏'].map((label,i)=>'<button data-a="fav:'+i+'" aria-pressed="'+(!!i===fav)+'">'+label+'</button>').join('')+'</div>'
}
function library(){
 let topics=[...new Set(db.cards.filter(c=>c.group===cats[cat]).map(c=>c.topic))]
 return (cat<0?title('知识库'):header(cats[cat]))+'<label class="search-field">'+icon('search')+'<input id=search type=search placeholder="搜索知识点、别名" value="'+esc(query)+'"></label>'+(cat<0?librarySwitch():'<div class=wrap>'+['',...topics].map((t,i)=>btn('filter:'+i,esc(t||'全部'),'chip '+(filter===t?'on':''))).join('')+'</div>')+'<section id=list>'+libList()+'</section>'+nav(1)
}
function libList(){return cat<0&&!query&&!fav?'<h3 class="group-title">专业能力</h3>'+box(cats.map((t,i)=>item('cat:'+i,t,db.cards.filter(c=>c.group===t).length+' 张',['books','play','chart','rev','chip','cal'][i])).join('')):results()}
let mode=0
function start(i){
 mode=i;u.sessions??={};let s=u.sessions[i]
 if(!s){let ids=queue(i);if(!ids.length)return toast(i?'暂无到期卡片':'该范围暂无新卡，可调整学习范围')
 s=u.sessions[i]={ids,total:ids.length};save()}
 face=0;answer=null;go('study')
}
function grade(ok){
 const s=u.sessions[mode],id=s.ids.shift(), h=u.history[id],d=u.dates[day()]??=[0,0]
 if(!h||h.last!==day())d[h?1:0]++
 const level=ok?Math.min(5,(h?.level||0)+1):0
 u.history[id]={level,due:day([1,1,3,7,15,30][level]),last:day()}
 if(!ok){s.ids.push(id);s.total++;toast('已加入本轮再练')}
 if(!s.ids.length){delete u.sessions[mode];page='done'}
 save();face=0;answer=null;draw()
}
const trail=[]
function links(c){
return ['prerequisites','related'].map((key,i)=> (c[key]||[]).map(id=>item('related:'+id,esc(find(id).title),i?'关联':'前置')).join('')).join('')
}
function study(){
 const browse=page==='card',s=u.sessions?.[mode],c=browse?selected:find(s.ids[0])
 const h=header(browse?'知识库':(mode?'复习　':'')+(s.total-s.ids.length+1)+' / '+s.total,btn('mark:'+c.id,icon('mark',marked(c.id)),'','收藏'))
 const heading='<small>'+esc(c.group)+'　/　'+esc(c.topic)+'　·　'+esc(c.level||'L1')+' '+esc(c.type||'概念卡')+'</small><div>'+title(esc(c.title))+'<em>'+esc(c.en)+'</em></div>'
 if(!browse&&mode&&c.quiz){
 const q=c.quiz
 return h+heading+'<p>'+esc(q.question)+'</p>'+(answer===null?q.options.map((v,i)=>btn('answer:'+i,esc(v),'secondary')).join(''):box('<div class=item>你的回答　'+esc(q.options[answer])+'</div><div class=item>正确答案　'+esc(q.options[q.correct])+'</div>')+'<p>'+esc(q.explanation)+'</p>'+bottom(btn('next',answer===q.correct?'答对了，下一张':'稍后再练，下一张','primary')))
 }
 return h+'<div class=tabs>'+['知识点','工作应用'].map((t,i)=>btn('face:'+i,t,i===face?'on':'')).join('')+'</div>'+
 (face?'<small>'+esc(c.title)+'　/　工作应用</small>'+title(esc(c.problem))+'<p>'+esc(c.context)+'</p>'+(c.steps||[]).map(t=>'<div class=copy>'+esc(t)+'</div>').join('')+'<h2 class=accent>'+esc(c.conclusion)+'</h2><p>'+esc(c.reason)+'</p>'+bottom(browse?btn('back',trail.length?'返回上一张':'返回知识库','primary'):pair(btn('again','稍后再练','secondary'),btn('known','记住了','primary'))):
 heading+'<p>'+esc(c.definition)+'</p>'+(c.formula?'<div class=formula>'+esc(c.formula)+'</div>':'')+(c.image?'<img style="max-width:100%" src="'+esc(c.image)+'" alt="知识图解">':'')+'<h3 class=accent>举个例子</h3><p>'+esc(c.example)+'</p>'+(browse?links(c):'')+bottom(btn('face:1','看工作应用　→','primary')))
}
const drills=['SQL 查询','指标计算','策略模拟']
function practice(){
 const labels=['查询去重后的买家人数','算出每笔订单的平均金额','比较拉新与提频的成本']
 const list=drills.map((t,i)=>btn('lab:'+i,
  '<span class="symbol">'+icon(['database','bars','route'][i])+'</span>'+
  '<span class="grow"><b>'+t+'</b><small>'+labels[i]+'</small></span>'+icon('next'),'glass drill')).join('')
 const recent=u.recent==null?'':'<section class="recent"><h2>最近练习</h2>'+box(item('lab:'+u.recent,drills[u.recent],'继续'))+'</section>'
 return '<section class="practice">'+title('实战')+'<div class="drills">'+list+'</div>'+recent+'</section>'+nav(2)
}
function sim(){
 return header('策略模拟')+title('多卖一万单 · 模拟')+'<small>比较当月成本，假设每单贡献利润相同。</small>'+box(['每位新客成本','老客每增一单'].map((t,i)=>'<label class=item style="display:block">'+t+'　<output></output><input id=r'+i+' type=range min=1 max='+(i?10:50)+' value='+(i?3:24)+'></label>').join(''))+'<small>每位新客当月下 4 单，需新增 2500 人。</small><section id=compare></section>'+bottom(pair(btn('reset','重置','secondary'),btn('back','完成','primary')))
}
function compare(){
 const a=+$('#r0').value,b=+$('#r1').value,delta=Math.round((a/4-b)*10)/10
 document.querySelectorAll('output').forEach((v,i)=>v.textContent=(i?b:a)+' 元')
 $('#compare').innerHTML='<h3>成本对比</h3>'+[a/4,b].map((n,i)=>'<div class=item>'+(i?'提频':'拉新')+'<progress class=grow max="'+Math.max(a/4,b)+'" value="'+n+'"></progress>'+n+' 万元</div>').join('')+'<h2 class=accent>'+(delta?'选'+(delta>0?'提频':'拉新')+'，省 '+Math.abs(delta)+' 万元':'两种方案成本相同')+'</h2><p>每多一单，拉新花 '+a/4+' 元，提频花 '+b+' 元。</p>'
}
let question=0
const costs=[[600,30],[840,35],[1350,25]]
function calc(){
 const [sum,n]=costs[question]
 return header('指标计算')+title('平均每单花了多少？')+'<p>今天收款 '+sum+' 元，共 '+n+' 单。</p><input id=num aria-label="你的答案" type=number inputmode=decimal placeholder="你的答案（元）"><section id=result></section>'+bottom(btn('submit','提交答案','primary'))
}
function sql(){
 return header('SQL 查询',btn('hint','提示'))+title('几个人下了单？')+'<p>查出今天付款的独立买家数。</p><details open><summary>paid_orders · 今日已支付</summary><table><tr><th>order_id</th><th>user_id</th></tr><tr><td>001</td><td>A</td></tr><tr><td>002</td><td>A</td></tr><tr><td>003</td><td>B</td></tr></table></details><div class=row>SQL 编辑器'+btn('clear','↻ 重置')+'</div><textarea spellcheck=false rows=4 aria-label="SQL">'+esc(u.sql??'SELECT COUNT(*)\nFROM paid_orders;')+'</textarea><section id=result aria-live=polite></section>'+bottom(btn('run','▷　运行查询','primary'))
}
let worker
function run(){
 let out=$('#result'), b=$('[data-a=run]')
 b.disabled=true;out.textContent='运行中…'
 const w=worker=new Worker('sql.js')
 const finish=(msg,ok=false)=>{
 clearTimeout(timeout);w.terminate();b.disabled=false;out.innerHTML='<h3>'+(ok?'✓ 查询正确':'再试一次')+'</h3><p>'+esc(msg)+'</p>'
 if(ok){$('details').open=false;b.dataset.a='back';b.textContent='完成'}
 }
 const timeout=setTimeout(()=>finish('运行超时，请简化查询'),4000)
 w.onmessage=e=>finish(e.data.msg,e.data.ok)
 w.onerror=()=>finish('引擎加载失败，请检查离线包。')
 w.postMessage($('textarea').value)
}
function profile(){return title('我的')+'<div class=cover></div><div class=row>连续学习 '+streak()+' 天<span>已学 '+Object.keys(u.history).length+' 张</span></div>'+box(item('favorites','我的收藏',u.marks.length,'mark')+item('scope','学习范围','','chart')+item('read','阅读设置','','read'))+box(item('backup','数据备份','','backup')+item('update','知识库更新','','update')+item('version','应用版本','1.0.3','info'))+nav(3)}
function reading(){return header('阅读设置')+box('<div class=item><p>山色渐深，湖面映着最后一抹晚霞。</p></div>')+'正文字号<div class=tabs>'+['小','标准','大','特大'].map((t,i)=>btn('font:'+i,t,[15,17,19,22][i]===u.font?'on':'')).join('')+'</div><label>背景亮度<input id=light type=range min=40 max=120 value="'+u.light+'"></label>'+box(['quiet','contrast'].map((k,i)=>'<label class=item><span class=grow>'+['减少动态效果','增强对比度'][i]+'</span><input type=checkbox id='+k+(u[k]?' checked':'')+'></label>').join(''))}
const url='https://raw.githubusercontent.com/zengna183/zhiyu/main/www/cards.json'
let pending=null,message=''
function updates(){return header('知识库更新')+'<div class=spacer></div>'+title(pending?'发现新内容':message||'本地知识库')+box('<div class=item>当前版本　'+db.version+'</div><div class=item>本地知识点　'+db.cards.length+' 张</div>'+(pending?'<div class=item>新版 v'+pending.version+'　共 '+pending.cards.length+' 张</div>':''))+'<p>更新会保留学习记录和收藏。</p>'+bottom(btn(pending?'apply':'check',pending?'更新知识库':'检查更新','primary')+btn('import','从本地导入','secondary'))}
function validate(p){
 let ids=new Set()
 if(!Number.isSafeInteger(p.version)||p.version<0||!Array.isArray(p.cards))throw Error()
 for(let c of p.cards){
 if(!/^[A-Z0-9_-]{1,64}$/.test(c.id)||ids.has(c.id)||!cats.includes(c.group)||!['id','topic','title','definition','example','problem','context','conclusion','reason'].every(k=>typeof c[k]==='string'&&c[k].trim())||c.steps&&!Array.isArray(c.steps)||c.image&&!/^data:image\/(png|jpeg|webp);base64,/.test(c.image))throw Error()
 if(c.quiz&&(!Array.isArray(c.quiz.options)||!Number.isInteger(c.quiz.correct)||!c.quiz.options[c.quiz.correct]||!c.quiz.question||!c.quiz.explanation))throw Error()
 if(c.level&&!['L1','L2','L3'].includes(c.level))throw Error()
 ids.add(c.id)
 }
 for(const c of p.cards)for(const key of ['prerequisites','related']){
 const refs=c[key]??[]
 if(!Array.isArray(refs)||refs.some(id=>id===c.id||!ids.has(id)))throw Error()
 }
 return p
}
function apply(p){
 if(p.version<=db.version)return toast('请使用更高版本的知识包')
 localStorage.pack=JSON.stringify(p);db=p;u.sessions={};save();pending=null;page='0';stack=[];draw();toast('已更新，共 '+p.cards.length+' 张')
}
function backup(){return header('数据备份')+title('学习记录保存在本机')+'<p>换手机或卸载前，请先导出备份。</p>'+box(item('export','导出学习记录')+item('restore','从文件恢复'))+'<small>包括学习进度、收藏和复习计划。知识包需单独导入。</small><p>上次导出　'+esc(u.exported||'暂无')+'</p>'}
function loadFile(restore){
 const f=$('#file');f.value='';f.onchange=async()=>{
 try{
 const data=JSON.parse(await f.files[0].text())
 if(!restore){validate(data);if(confirm('更新为版本 '+data.version+'（'+data.cards.length+' 张）？'))apply(data);return}
 const s=data.state
 if(data.format!=='zhiyu-v1'||!['groups','industries','marks'].every(k=>Array.isArray(s[k])&&s[k].every(v=>typeof v==='string'))||!s.history||!s.dates||!Object.values(s.dates).every(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isSafeInteger))||!Number.isInteger(s.limit)||![15,17,19,22].includes(s.font)||!Number.isFinite(s.light)||s.recent!=null&&![0,1,2].includes(s.recent))throw Error()
 if(confirm('将用备份覆盖当前学习记录，是否继续？')){s.levels=Array.isArray(s.levels)?s.levels:[];s.sessions={};localStorage.zhiyu=JSON.stringify(s);location.reload()}
 }catch{toast('导入失败，请检查文件格式或可用空间')}
 };f.click()
}
function style(){
 let s=document.documentElement.style;s.setProperty('--font',u.font+'px');s.setProperty('--light',u.light/100)
 document.body.className=(['0','done'].includes(page)?'scenic ':'')+(u.quiet?'quiet ':'')+(u.contrast?'contrast':'')
}
function draw(){
 const oldPill=$('nav i')?.getBoundingClientRect()
 document.body.dataset.page=page
 style()
 root.innerHTML=({'0':home,'1':library,'2':practice,'3':profile,study,card:study,sim,calc,sql,backup,read:reading,update:updates,done:()=>'<div class=spacer></div><section class=center>'+icon('check')+title('本轮学习完成')+'<p>今日新学 '+count()[0]+' 张　复习 '+count()[1]+' 张</p></section><div style="flex:5"></div>'+btn('nav:0','返回今日','primary')})[page]()
 const active=$('nav .on')
 if(active){
  active.setAttribute('aria-current','page')
  const pill=$('nav i')
  pill.style.setProperty('--index',Array.from(active.parentNode.querySelectorAll('button')).indexOf(active))

  if(oldPill&&!u.quiet&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const dx=oldPill.left-pill.getBoundingClientRect().left
   if(Math.abs(dx)>1)pill.animate([{transform:'translateX('+dx+'px)'},{transform:'none'}],{duration:245,easing:'cubic-bezier(.2,.85,.25,1)'})
  }
 }
 if(page==='sim')compare()
 window.scrollTo(0,0)
}
document.addEventListener('click',async e=>{
 const key=e.target.closest('[data-a]')?.dataset.a
 if(!key)return
 const [a,v]=key.split(':'),n=Number(v)
 switch(a){
 case 'nav':page=v;stack=[];cat=-1;filter=query='';fav=false;break
 case 'back':return back()
 case 'scope':draft=structuredClone(u);expanded=false;return scope()
 case 'ind':if(n)toggle(draft.industries,inds[n-1]);else draft.industries=[];return scope()
 case 'more':expanded=true;return scope()
 case 'level':toggle(draft.levels,levels[n].slice(0,2));return scope()
 case 'group':toggle(draft.groups,cats[n]);return scope()
 case 'minus':case 'plus':draft.limit=Math.max(1,Math.min(100,draft.limit+(a==='plus'?1:-1)));return scope()
 case 'close':if(draft){u=draft;u.sessions={};draft=null;save()}dlg.close();break
 case 'calendar':draft=null;offset=0;return calendar()
 case 'date':offset=n;return calendar()
 case 'week':offset+=n;return calendar()
 case 'start':return start(n)
 case 'cat':cat=n;filter='';break
 case 'fav':{
  if(fav===!!n)return
  fav=!!n
  const control=$('.library-switch')
  control.dataset.fav=String(fav)
  control.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===n)))
  $('#list').innerHTML=libList()
  return
 }
 case 'favorites':fav=true;cat=-1;query=filter='';return go('1')
 case 'filter':filter=['',...new Set(db.cards.filter(c=>c.group===cats[cat]).map(c=>c.topic))][n];break
 case 'related':trail.push([selected,face]);selected=find(v);face=0;break
 case 'open':trail.length=0;selected=find(v);face=0;return go('card')
 case 'mark':toggle(u.marks,v);save();e.target.closest('button').innerHTML=icon('mark',marked(v));if(page==='1'&&fav)$('#list').innerHTML=libList();return
 case 'face':face=n;break
 case 'answer':answer=n;break
 case 'next':return grade(answer===find(u.sessions[mode].ids[0]).quiz.correct)
 case 'known':case 'again':return grade(a==='known')
 case 'lab':u.recent=n;save();return go(['sql','calc','sim'][n])
 case 'reset':break
 case 'clear':delete u.sql;save();break
 case 'hint':draft=null;return sheet('提示','<p>订单表中同一位买家可能出现多次。试试 COUNT(DISTINCT 字段名)。</p>')
 case 'run':return run()
 case 'submit':{
 let [s,m]=costs[question],num=$('#num').value
 if(num==='')return toast('请先输入金额')
 let ok=Number(num)===s/m
 $('#result').innerHTML='<h2>'+(ok?'回答正确':'参考解法')+'</h2><p class=formula>'+s+' 元 ÷ '+m+' 单 = '+s/m+' 元</p><p>每笔订单平均实付 '+s/m+' 元。</p>'
 if(ok){e.target.dataset.a='another';e.target.textContent='下一题'}return}
 case 'another':question=(question+1)%costs.length;break
 case 'read':case 'backup':return go(a)
 case 'font':u.font=[15,17,19,22][n];save();break
 case 'import':case 'restore':return loadFile(a==='restore')
 case 'export':{
 let l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify({format:'zhiyu-v1',state:u})],{type:'application/json'}));l.download='zhiyu-'+day()+'.json';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),60000);u.exported=day();save();break}
 case 'version':draft=null;return sheet('知屿 1.0.3','<p>本地离线版 · 学习记录不上传</p><a style="color:white" href="https://github.com/zengna183/zhiyu/actions" target="_blank" rel="noopener">查看应用构建 ↗</a>')
 case 'update':pending=null;message='';return go('update')
 case 'check':
 message='正在检查…';draw()
 try{let p=validate(await (await fetch(url,{cache:'no-store',signal:AbortSignal.timeout(8000)})).json())
 if(p.version>db.version)pending=p;else message='已是最新版本'
 }catch{message='暂时无法连接，保留本地内容'}
 if(page!=='update')return
 break
 case 'apply':try{return apply(pending)}catch{return toast('可用空间不足，已保留原版本')}
 }
 draw()
})
document.addEventListener('input',e=>{
 const el=e.target
 if(el.id==='search'){query=el.value;$('#list').innerHTML=libList()}
 if(el.matches('#r0,#r1'))compare()
 if(el.tagName==='TEXTAREA'){u.sql=el.value;save();$('#result').innerHTML='';const b=$('main .bottom button');b.dataset.a='run';b.textContent='▷ 运行查询'}
 if(el.matches('#light,#quiet,#contrast')){u[el.id]=el.id==='light'?+el.value:el.checked;style();save()}
})
let point
root.ontouchstart=e=>{point=e.touches[0]}
root.ontouchend=e=>{
 const p=e.changedTouches[0]
 if(point&&$('.tabs')&&['card','study'].includes(page)&&Math.abs(p.clientX-point.clientX)>70&&Math.abs(p.clientY-point.clientY)<40){face=+(p.clientX<point.clientX);draw()}
}
if(u.sessionDay!==day()){u.sessions={};u.sessionDay=day();save()}
draw()
fetch('cards.json').then(r=>r.json()).then(validate).then(p=>{if(p.version>db.version)apply(p)}).catch(()=>{})
if('serviceWorker'in navigator&&!window.Capacitor?.isNativePlatform?.())navigator.serviceWorker.register('./sw.js')
window.Capacitor?.Plugins?.App?.addListener('backButton',()=>{
 if(dlg.open)dlg.close()
 else if(stack.length||cat>=0)back()
 else if(page!=='0'){page='0';draw()}
 else window.Capacitor.Plugins.App.exitApp()
})

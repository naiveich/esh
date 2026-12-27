const tr=(a,b)=>document.documentElement.lang==='ru'?a:b
const titleOf=x=>tr(x.ru,x.en||x.ru)
const linkOf=x=>'https://drive.google.com/file/d/'+x.drive+'/view'
let active
function translate(){
 q('#works').setAttribute('aria-label',tr('Работы','Work'))
 q('#tiles').replaceChildren()
 q('#featured').replaceChildren()
 if(active)updatePlayer(active)
 for(const x of works){
 const card=document.createElement('article')
 const featured=x===works[0]
 card.innerHTML='<button class="tile"><span><img alt=""></span><strong></strong></button>'
 const img=card.querySelector('img')
 img.loading=featured?'eager':'lazy'
 if(featured)img.fetchPriority='high'
 card.querySelector('img').src=x.cover
 card.querySelector('strong').textContent=titleOf(x)
 card.firstChild.setAttribute('aria-label',tr('Смотреть ','Watch ')+titleOf(x))
 card.firstChild.onclick=()=>play(x)
 q(featured?'#featured':'#tiles').append(card)
 }
}
function updatePlayer(x){
 const title=titleOf(x)
 q('#player h2').textContent=title
 q('#screen iframe').title=title
 q('#drive').href=linkOf(x)
 q('#drive').textContent=tr('Открыть на Google Диске','Open in Google Drive')
 const next=q('#next')
 next.hidden=works.length<2
 if(!next.hidden){
   const item=works[(works.indexOf(x)+1)%works.length]
   next.textContent=tr('Следующая работа','Next project')
   next.onclick=()=>play(item)
 }
}
function play(x){
 active=x
 const frame=document.createElement('iframe')
 frame.src=linkOf(x).replace('/view','/preview')
 frame.allowFullscreen=true
 q('#screen').replaceChildren(frame)
 updatePlayer(x)
 if(!q('#player').open)q('#player').showModal()
}
q('#player').onclose=()=>{
 active=null
 q('#screen').replaceChildren()
}

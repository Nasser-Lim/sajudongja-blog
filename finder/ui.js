const types='🌳 갑목｜큰 나무형,🌿 을목｜봄꽃형,☀️ 병화｜태양형,🕯️ 정화｜촛불형,⛰️ 무토｜큰 산형,🌾 기토｜들판형,⚔️ 경금｜강철형,💎 신금｜보석형,🌊 임수｜바다형,💧 계수｜이슬형'.split(',')
const el=id=>document.getElementById(id)
let mode='solar', message=''
const fields=['year','month','day'].map(el)
const modes=document.querySelectorAll('[data-mode]')
function explain(){
  const hint=el('hint')
  const [y,m,d]=fields.map(f=>Number(f.value))
  hint.textContent='양력 생일이면 그대로 입력하세요. 음력 생일에 ‘윤’이 붙을 때만 윤달을 선택해요.'
  if(mode==='solar')return
  hint.textContent='음력에서 같은 달이 두 번 있으면 처음은 평달, 두 번째는 윤달이에요. 예를 들어 윤2월은 월에 2를 입력해요.'
  const rows=lunar.filter(r=>r[0]===y&&r[1]===m)
  if(!rows.length)return
  if(rows.length===1){
    hint.textContent=y+'년 음력 '+m+'월은 평달만 있어요.'+(mode==='leap'?' 음력 평달을 선택하세요.':'')
    return
  }
  hint.textContent=y+'년에는 음력 '+m+'월이 두 번 있어요. 처음은 평달, 두 번째는 윤달이에요.'
  if(d>0&&d<=30){
    const dates=rows.map(r=>(r[2]?'윤달':'평달')+' → '+(d>r[4]?'해당 일 없음':new Date(Date.parse(r[3])+(d-1)*86400000).toISOString().slice(0,10)))
    hint.append(document.createElement('br'),'양력 환산 날짜',document.createElement('br'),dates.join(' / '))
  }
}
explain()
for(const btn of modes)btn.onclick=()=>{
  mode=btn.dataset.mode
  explain()
  for(const item of modes)item.setAttribute('aria-pressed',String(item===btn))
  el('error').hidden=true
}
fields.forEach((input,i)=>{
  input.oninput=()=>{
    input.value=input.value.replace(/\D/g,'')
    explain()
    el('error').hidden=true
    if(input.value.length===input.maxLength&&i<2)fields[i+1].focus()
  }
  input.onkeydown=e=>{if(e.key==='Enter')el('go').click()}
})
el('go').onclick=()=>{
  try{
    const today=new Date(Date.now()+32400000).toISOString().slice(0,10)
    const {date,i,k,pillar}=readDay(...fields.map(f=>Number(f.value)),mode,today)
    const group=elements[k], line=types[i]
    message='🌙 사주동자 단 · 내 사주 유형은 '+line+'! '+symbols[i]+'처럼 '+meanings[k]+'을 상징해요.'
    const dst=(date>'1987-05-10'&&date<='1987-10-11')||(date>'1988-05-08'&&date<='1988-10-09')
    el('result').className='result-card e-result-'+k
    el('reading').innerHTML='<div class="result-guide"><img src="dani.png" width="64" height="64" alt="네 오행을 찾은 단이"><p>찾았다, 네 안에 머문 기운을.</p></div><div class="result-emblem"><span class="seal e'+k+'">'+han[i]+'</span></div><h2>'+line+'</h2><small>일주 '+pillar+'　|　일간 '+stems[i]+'('+han[i]+')　|　오행 '+group+'</small><p>'+symbols[i]+'처럼<br><b>'+meanings[k]+'</b>을 상징해요.</p><aside>같은 띠라도 다른 이름이 있다.<br>네가 태어난 날의 이름은 <strong>'+line.split('｜')[1]+'</strong>.</aside><a class="story-link" href="../">단이가 남긴 이야기 읽기 →</a>'+(dst?'<p class="note">서머타임 기간이에요. 새벽 0시대 출생이면 표준시로는 전날일 수 있어요.</p>':'')
    fields.forEach(f=>f.value='')
    el('entry').hidden=true
    el('result').hidden=false
    el('reading').focus()
  }catch(e){el('error').textContent=e.message;el('error').hidden=false}
}
el('again').onclick=()=>{
  message=''
  explain()
  el('reading').replaceChildren()
  el('feedback').textContent=''
  el('result').hidden=true
  el('entry').hidden=false
  fields[0].focus()
}
const url='https://zipi.live/mGbgL4'
async function copy(text,target){
  try{await navigator.clipboard.writeText(text);target.textContent='복사했어요!'}
  catch{window.prompt('길게 눌러 복사하세요.',text)}
}
el('link').onclick=()=>copy(url,el('link'))
el('share').onclick=async()=>{
  if(navigator.share){
    try{await navigator.share({title:'사주동자 단',text:message,url});return}
    catch(e){if(e.name==='AbortError')return}
  }
  await copy(message+'\n'+url,el('feedback'))
}

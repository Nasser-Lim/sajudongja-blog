const stems='갑을병정무기경신임계', han='甲乙丙丁戊己庚辛壬癸', branches='자축인묘진사오미신유술해'
const elements=['목','화','토','금','수']
const meanings=['시작하는 힘','마음을 전하는 힘','꾸준히 이어 가는 힘','기준을 세우는 힘','새로운 길을 찾는 힘']
const symbols=['곧게 자라는 나무','봄에 피는 꽃','환하게 비추는 햇살','어둠을 밝히는 촛불','든든한 산','새싹을 품은 들판','단단한 쇠','섬세하게 다듬은 보석','너른 바다','풀잎에 맺힌 이슬']
const dayMs=86400000
function readDay(year,month,day,mode,today) {
  if(![year,month,day].every(Number.isInteger)||year<1900||month<1||month>12||day<1||day>31)
    throw Error('연도 네 자리와 월, 일을 확인해 주세요.')
  let ms=Date.UTC(year,month-1,day)
  if(mode==='solar'){
    if(new Date(ms).getUTCMonth()!==month-1) throw Error('달력에 없는 날짜예요. 월과 일을 확인해 주세요.')
  } else {
    const m=lunar.find(r=>r[0]===year&&r[1]===month&&r[2]===Number(mode==='leap'))
    if(year<1969||year>2030)throw Error('음력은 1969~2030년을 지원해요. 양력 날짜로도 확인할 수 있어요.')
    if(!m)throw Error('해당 연도에 그 윤달이 없어요. 음력 평달인지 확인해 주세요.')
    if(day>m[4])throw Error('이 음력 달은 '+m[4]+'일까지 있어요.')
    ms=Date.parse(m[3])+(day-1)*dayMs
  }
  const date=new Date(ms).toISOString().slice(0,10)
  if(date>today)throw Error('미래 날짜예요. 태어난 해를 확인해 주세요.')
  const n=(ms-Date.UTC(2000,0,7))/dayMs, i=((n%10)+10)%10, j=((n%12)+12)%12
  return {date,i,j,k:i>>1,pillar:stems[i]+branches[j]}
}

/* 매트허브 수량 계산: 하늘매트 skymat3/calculator.js 평형·범위별 참고 수량, 2026-12-02 */
(()=>{
const base={24:{living:[45,55],hall:[65,75],kitchen:[85,95],small:[20,20],master:[35,35]},30:{living:[55,65],hall:[75,85],kitchen:[105,115],small:[25,25],master:[40,40]},34:{living:[55,65],hall:[80,90],kitchen:[110,120],small:[25,25],master:[45,45]},40:{living:[60,70],hall:[95,105],kitchen:[140,150],small:[30,40],master:[50,50]}};
const ratio={600:1,680:.73,800:.58,1000:.36,1200:.25};
const units={600:26000,680:31000,800:50000,1000:100000,1200:155000};
const $=id=>document.getElementById(id),form=document.querySelector('.estimate-form');
if(!form||!$('est-count')||$('est-mode'))return;
const style=document.createElement('style');
style.textContent='#est-apartment-wrap[hidden],#est-scope-wrap[hidden],#est-space-wrap[hidden],#est-width-wrap[hidden],#est-length-wrap[hidden]{display:none!important}#est-method-note{margin:12px 0;color:#64756c;line-height:1.65;font-size:13px}';
document.head.append(style);
for(const id of ['est-space','est-width','est-length'])$(id).parentElement.id=id+'-wrap';
form.insertAdjacentHTML('afterbegin',`<div><label for="est-mode">수량 산정 방식</label><select id="est-mode"><option value="home">평형별 추천 수량 (하늘매트 기준)</option><option value="room">직접 실측 치수</option></select></div>
<div id="est-apartment-wrap"><label for="est-apartment">아파트 평형</label><select id="est-apartment"><option value="24">24평</option><option value="30">30평</option><option value="34" selected>34평</option><option value="40">40평</option></select></div>
<div id="est-scope-wrap"><label for="est-scope">시공 범위</label><select id="est-scope"><option value="living">거실만</option><option value="hall" selected>거실 + 복도</option><option value="kitchen">거실 + 복도 + 주방</option><option value="small">작은방</option><option value="master">안방</option><option value="all">전체 시공 (방 포함)</option></select></div>`);
$('est-size').insertAdjacentHTML('beforeend','<option value="1200">1200mm</option>');
form.insertAdjacentHTML('afterend','<p id="est-method-note"></p>');
const note=$('est-count').parentElement.querySelector('span');if(note)note.textContent='하늘매트 기준 예상 수량 · 실측 전 참고용';
const label=$('est-area').parentElement.querySelector('span');if(label)label.textContent='시공 면적';
const money=n=>Math.round(n).toLocaleString('ko-KR')+'원',fmt=(a,b)=>a===b?money(a):money(a)+' ~ '+money(b);
window.updateEstimate=function(){
 const mm=Number($('est-size').value),unit=Math.max(0,Number($('est-unit').value)||0),labor=Math.max(0,Number($('est-install').value)||0);
 let lo,hi,desc,area;
 if($('est-mode').value==='home'){
  const p=Number($('est-apartment').value),scope=$('est-scope').value,rows=base[p];
  let ns=rows?.[scope];if(scope==='all')ns=[rows.kitchen[0]+rows.small[0]+rows.master[0],rows.kitchen[1]+rows.small[1]+rows.master[1]];
  if(!ns)return;
  lo=Math.ceil(ns[0]*ratio[mm]-1e-9);hi=Math.ceil(ns[1]*ratio[mm]-1e-9);
  desc=mm+'mm · '+p+'평 · '+$('est-scope').selectedOptions[0].textContent;area='실측 후 확정';
  $('est-method-note').textContent='하늘매트 스마트견적의 600mm 기준 참고 장수를 규격별 비율로 환산했습니다. 실제 장수는 현장 실측 후 확정됩니다.';
 }else{
  const w=Number($('est-width').value),l=Number($('est-length').value);
  if(!(w>0&&l>0&&w<=100&&l<=100)){['est-count','est-dim','est-area','est-material','est-labor','est-total','est-deposit','est-balance'].forEach(id=>$(id).textContent='-');return;}
  lo=hi=Math.ceil(w*1000/mm-1e-9)*Math.ceil(l*1000/mm-1e-9);
  desc=mm+'mm · '+w+'m × '+l+'m';area=(w*l).toFixed(2)+'㎡';
  $('est-method-note').textContent='직접 실측은 가로·세로 배치 장수를 각각 올림한 결과입니다. 여러 공간은 별도로 계산하여 합산하세요.';
 }
 const t1=lo*(unit+labor),t2=hi*(unit+labor);
 $('est-count').textContent=(lo===hi?lo:lo+'~'+hi)+'장';$('est-dim').textContent=desc;$('est-area').textContent=area;
 $('est-material').textContent=fmt(lo*unit,hi*unit);$('est-labor').textContent=fmt(lo*labor,hi*labor);
 $('est-total').textContent=fmt(t1,t2);$('est-deposit').textContent=fmt(Math.min(t1,1000000),Math.min(t2,1000000));
 $('est-balance').textContent=fmt(Math.max(0,t1-1000000),Math.max(0,t2-1000000));
};
window.setEstimatePreset=function(){const a={living:[3,3],kitchen:[3,2],corridor:[4,1.2],room:[3,3.5]}[$('est-space').value];if(a){$('est-width').value=a[0];$('est-length').value=a[1];}window.updateEstimate();};
const switchMode=()=>{const manual=$('est-mode').value==='room';['est-space-wrap','est-width-wrap','est-length-wrap'].forEach(id=>$(id).hidden=!manual);['est-apartment-wrap','est-scope-wrap'].forEach(id=>$(id).hidden=manual);window.updateEstimate();};
$('est-mode').addEventListener('change',switchMode);
for(const id of ['est-apartment','est-scope'])$(id).addEventListener('change',window.updateEstimate);
$('est-size').addEventListener('change',()=>{$('est-unit').value=units[$('est-size').value]||0;window.updateEstimate();});
switchMode();
})();
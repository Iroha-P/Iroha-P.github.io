const materials = [
  ['吊牌','cardigan_hangtag.png','纯棉 100%','包装声明'],
  ['缝标','sewn_care_label.png','棉 96% · 氨纶 4%','外层面料'],
  ['检测报告','fiber_test_report_page2.png','棉 95.8% · 氨纶 4.2%','第 2 页 / 共 2 页']
];
const get=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('.tabs button')], choices=[...document.querySelectorAll('.choices button')];
const read=new Set();
function selectDoc(i){
  read.add(i);
  const [name,file,content,part]=materials[i];
  get('doc').src=get('original').href=get('zoom').href=file;
  get('doc').alt=name+'，'+part+'，'+content;
  get('source').textContent=name+'　/　'+part;
  tabs.forEach((t,n)=>t.setAttribute('aria-pressed',n===i));
  get('count').textContent='已查看 '+read.size+' / 3';
  get('list').innerHTML=materials.map(([title,,value],n)=>`<div class="item ${i===n?'active':read.has(n)?'':'unread'}"><span>${title}</span><b>${read.has(n)?value:'待查看'}</b></div>`).join('');
  get('step').hidden=read.size===3;
  get('judge').hidden=read.size!==3;
  if(read.size<3)get('next').textContent='查看'+materials.find((_,n)=>!read.has(n))[0]+' →';
}
function assess(i){
 const strict=get('version').value==='2', correct=strict?1:0;
 choices.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 get('feedback').innerHTML='<strong>'+(i===correct?'判断一致':'再看一下规则')+' · v'+get('version').value+'.0 应'+choices[correct].textContent+'</strong><p>'+(strict?'吊牌宣称纯棉，但缝标和检测报告都明确列出氨纶。即使含量只有 4.2%，也与纯棉声明冲突。':'报告中棉含量为 95.8%，与申报值相差 4.2 个百分点，在旧版规则允许的 5 个百分点以内。')+'</p><p>切换规则版本，比较同一组证据的结论。</p>';
}
function reset(){read.clear();get('version').value='2';get('feedback').replaceChildren();choices.forEach(b=>b.setAttribute('aria-pressed','false'));selectDoc(0)}
tabs.forEach((b,i)=>b.onclick=()=>selectDoc(i));
choices.forEach((b,i)=>b.onclick=()=>assess(i));
get('next').onclick=()=>{selectDoc(materials.findIndex((_,i)=>!read.has(i)));if(read.size===3)choices[0].focus({preventScroll:true});if(innerWidth<=850)get('doc').scrollIntoView({block:'center'})};
get('version').onchange=()=>{if(get('feedback').textContent){const strict=get('version').value==='2';choices.forEach(b=>b.setAttribute('aria-pressed','false'));get('feedback').textContent=strict?'v2.0 驳回 · 纯棉声明不允许含有氨纶。':'v1.0 通过 · 棉含量偏差 4.2 个百分点，在旧版容差内。'}};
get('reset').onclick=reset;
reset();

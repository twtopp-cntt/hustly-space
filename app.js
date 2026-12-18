const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const fmt=d=>new Date(d+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2800)};

/* ---------- Dữ liệu chuẩn hóa: [tên chuẩn, 'alias|alias'] ---------- */
const UNI=[['ĐH Khoa học Tự nhiên – ĐHQG-HCM','hcmus|khtn|dhqg'],['ĐH Bách khoa – ĐHQG-HCM','hcmut|bk|bach khoa|dhqg'],['ĐH Khoa học Xã hội và Nhân văn – ĐHQG-HCM','ussh|xhnv|dhqg'],['ĐH Công nghệ Thông tin – ĐHQG-HCM','uit|cntt|dhqg'],['ĐH Quốc tế – ĐHQG-HCM','iu|hcmiu|dhqg'],['ĐH Kinh tế – Luật – ĐHQG-HCM','uel|dhqg'],['ĐH Kinh tế TP.HCM','ueh'],['ĐH Bách khoa Hà Nội','hust'],['ĐH Ngoại thương','ftu'],['ĐH FPT','fptu|fpt university'],['ĐH RMIT Việt Nam','rmit']];
const BIZ=[['Grab Vietnam','grab'],['VNG Corporation','vng'],['FPT Software','fpt software'],['Shopee Vietnam','shopee'],['VinGroup','vin']];
const JUNK=/\b(test|testing|asdf|qwer|lorem|demo)\b|mega cooking/;
$('#uniList').innerHTML=UNI.map(u=>`<option value="${u[0]}">`).join('');
function match(L,q,exact){
 const n=norm(q);if(n.length<2)return[];
 const ex=L.filter(x=>[x[0],...x[1].split('|')].map(norm).includes(n)).map(x=>x[0]);
 if(ex.length||exact||n.length<3)return ex;
 return L.filter(x=>norm(x[0]).includes(n)).map(x=>x[0]);
}

/* ---------- Điều hướng + giao diện ---------- */
function route(){const v=location.hash==='#profile'?'profile':'create';$$('.view').forEach(e=>e.hidden=e.id!=='v-'+v);$$('nav a').forEach(a=>a.classList.toggle('on',a.dataset.v===v));$('#createActs').hidden=v!=='create'}
addEventListener('hashchange',route);route();
$('#theme').onclick=()=>{const d=document.documentElement;d.dataset.t=d.dataset.t==='dark'?'light':'dark'};

/* ---------- THÍ SINH: 1-Click AI Profile Autofill (mô phỏng) ---------- */
const FIELDS=[['name','Họ và tên'],['email','Email'],['phone','Số điện thoại'],['school','Trường học'],['major','Ngành học'],['year','Năm học'],['bio','Giới thiệu ngắn',1],['skills','Kỹ năng'],['projects','Dự án',1],['comps','Cuộc thi đã tham gia',1],['linkedin','LinkedIn'],['github','GitHub']];
const AI={school:'ĐH Khoa học Tự nhiên – ĐHQG-HCM',bio:'Sinh viên năm 3 ngành Hệ thống thông tin, thích làm sản phẩm dữ liệu và tham gia hackathon.',skills:'Python, SQL, React, Power BI, Figma',projects:'Hustly Match: gợi ý đội thi (React, FastAPI). Dashboard tuyển sinh (Power BI).',comps:'Data Storm 2025 (Top 10); HCMUS Hackathon 2025'};
$('#pf').innerHTML=FIELDS.map(([k,l,t])=>`<label class="${t?'full':''}">${l}${t?`<textarea id="pf-${k}" rows="2"></textarea>`:`<input id="pf-${k}">`}</label>`).join('');
$('#pf-name').value='Minh Anh';
function pct(){const n=FIELDS.filter(f=>$('#pf-'+f[0]).value.trim()).length,p=Math.round(n/12*100);$('#bar').style.width=p+'%';$('#pct').textContent=p+'% complete'}
$('#pf').addEventListener('input',pct);pct();
$('#pick').onclick=()=>$('#cv').click();
$('#cv').onchange=e=>{$('#aiState').textContent='Đã chọn: '+(e.target.files[0]?.name||'')};
$('#parse').onclick=()=>{
 const f=$('#cv').files[0],l=$('#link').value.trim();
 if(!f&&!l)return toast('Chọn file CV hoặc dán link LinkedIn / GitHub trước');
 const data={...AI},t0=Date.now(),st=$('#aiState');
 if(/github\.com/i.test(l))data.github=l;if(/linkedin\.com/i.test(l))data.linkedin=l;
 st.textContent='Đang đọc '+(f?f.name:l)+'…';
 setTimeout(()=>{st.textContent='Đang bóc tách trường học, kỹ năng, dự án…';
  Object.keys(data).forEach((k,i)=>setTimeout(()=>{const e=$('#pf-'+k);e.value=data[k];e.classList.add('ai');pct()},300*i));
  setTimeout(()=>{st.textContent=`Xong sau ${((Date.now()-t0)/1000).toFixed(1)}s. Kiểm tra các ô viền xanh rồi bấm Xác nhận.`;$('#confirm').hidden=false},300*Object.keys(data).length+200)},600);
};
$('#confirm').onclick=()=>{$$('.ai').forEach(e=>e.classList.remove('ai'));$('#confirm').hidden=true;toast('Đã lưu hồ sơ')};

/* ---------- BTC: Post a competition + Smart Validation ---------- */
const S0=()=>({title:'',org:'',host:'',min:'',max:'',city:'',open:[],soc:['','',''],rounds:[{s:'',e:''}]});
let S=S0(),att=false;
const BAD={title:'mega cooking',org:'HCMUS',host:'uni',min:'10000',max:'100000000',city:'TP. Hồ Chí Minh',open:['University Student'],soc:['','',''],rounds:[{s:'2036-01-10',e:'2067-12-31'}]};
const GOOD={title:'HCMUS Hackathon 2027',org:'ĐH Khoa học Tự nhiên – ĐHQG-HCM',host:'uni',min:'2',max:'5',city:'TP. Hồ Chí Minh',open:['University Student'],soc:['https://facebook.com/hcmus.hackathon','',''],rounds:[{s:'2027-03-05',e:'2027-03-07'}]};

function validate(){
 const o=[],E=m=>o.push(['e',m]),W=m=>o.push(['w',m]),req=(c,m)=>{if(att&&c)E(m)};
 const now=new Date(),yr=now.getFullYear(),mn=+S.min,mx=+S.max,today=now.toISOString().slice(0,10);
 req(!S.title.trim(),'Nhập tên cuộc thi');
 if(JUNK.test(norm(S.title)))E(`Tên "${S.title}" giống bài test. Dùng tên cuộc thi thật.`);
 req(!S.soc.some(x=>x.trim()),'Cần ít nhất 1 link mạng xã hội hoặc website');
 req(S.min===''||S.max==='','Nhập quy mô đội tối thiểu và tối đa');
 if(S.min!==''&&mn<1)E('Đội tối thiểu phải từ 1 người');
 if(mx>20)E(`Tối đa ${S.max} người/đội là phi lý (giới hạn 20)`);else if(mx>10)W('Đội trên 10 người khá hiếm. Kiểm tra lại?');
 if(S.min!==''&&S.max!==''&&mn>mx)E('Tối thiểu không được lớn hơn tối đa');
 req(!S.host,'Chọn Host Type');
 if(S.host){
  req(!S.org.trim(),'Nhập tên đơn vị tổ chức');
  if(S.org.trim()){
   if(JUNK.test(norm(S.org)))E(`Đơn vị "${S.org}" giống dữ liệu test`);
   if(S.host==='uni'){if(!UNI.some(u=>u[0]===S.org)){const m=match(UNI,S.org);E(m.length?`"${S.org}" chưa chuẩn. Chọn trường trong gợi ý (${m.length} khả năng).`:'Trường không có trong danh sách chuẩn. Chọn từ danh sách.')}}
   else{
    if(match(UNI,S.org,true).length)W('Tên này là một trường đại học. Đổi Host Type sang Student Organization / University?');
    const m=match(BIZ,S.org);if(m.length&&!m.includes(S.org))W(`Có thể trùng đơn vị đã có: ${m[0]}`);
   }
  }
 }
 req(!S.city,'Chọn thành phố');req(!S.open.length,'Chọn đối tượng tham gia (Open To)');
 S.rounds.forEach((r,i)=>{const p=`Round ${i+1}: `;
  req(!r.s||!r.e,p+'chọn ngày bắt đầu và kết thúc');
  if(r.s&&r.e&&r.e<r.s)E(p+'ngày kết thúc trước ngày bắt đầu');
  [r.s,r.e].filter(Boolean).forEach(d=>{if(+d.slice(0,4)>yr+2)E(`${p}ngày ${fmt(d)} cách quá xa (năm ${d.slice(0,4)})`)});
  if(r.s&&r.s<today&&+r.s.slice(0,4)>=yr-1)W(p+'ngày bắt đầu đã qua');
  if(r.s&&r.e&&r.e>=r.s&&(new Date(r.e)-new Date(r.s))/864e5>365&&+r.e.slice(0,4)<=yr+2)W(p+'kéo dài hơn 1 năm');
 });
 return o;
}

function render(){
 const r=S.rounds,s=r[0].s,e=r[r.length-1].e,hasT=S.min!==''&&S.max!=='';
 $('#pTitle').textContent=S.title||'Your competition title';
 $('#pOrg').textContent=S.org||'Your organization';
 $('#pDate').textContent=s?fmt(s)+(e?' → '+fmt(e):''):'Dates TBD';
 $('#pDate2').textContent=s?`${r.length} round${r.length>1?'s':''}`:'Start → End date';
 $('#pLoc').textContent=S.city||'Location TBD';
 $('#pTeam').textContent=hasT?(S.min===S.max?`Team ${S.min}${S.min==='1'?' (solo)':''}`:`Team ${S.min}–${S.max}`):'Team 1 (solo)';
 const org=$('#org');org.disabled=!S.host;
 $('#orgL').textContent=S.host==='uni'?'University / Student organization (chọn từ danh sách chuẩn)':S.host==='biz'?'Company / Organization name':'Organization';
 org.placeholder=S.host?(S.host==='uni'?'Gõ tên trường, ví dụ HCMUS, KHTN…':'Nhập tên đơn vị'):'Chọn Host Type trước';
 S.host==='uni'?org.setAttribute('list','uniList'):org.removeAttribute('list');
 const L=S.host==='uni'?UNI:BIZ;let m=[];
 if(S.host&&S.org&&!L.some(u=>u[0]===S.org))m=match(L,S.org);
 $('#orgHint').innerHTML=m.length?`<span>${S.host==='uni'?'Chuẩn hóa thành:':'Đã có đơn vị tương tự:'}</span>`+m.slice(0,4).map(n=>`<button type="button" class="chip sm" data-pick="${n}">${n}</button>`).join(''):'';
 const v=validate(),ul=$('#issues');ul.replaceChildren(...(v.length?v:[S.title&&S.org?['ok','Dữ liệu hợp lệ, sẵn sàng đăng']:['i','Điền form hoặc thả file. Lỗi dữ liệu sẽ hiện ngay ở đây.']]).map(([c,t])=>{const li=document.createElement('li');li.className=c;li.textContent=t;return li}));
}
function fill(){
 ['title','min','max','org','city'].forEach(k=>$('#'+k).value=S[k]);
 $$('.soc').forEach((el,i)=>el.value=S.soc[i]);
 $$('[data-host]').forEach(b=>b.classList.toggle('on',b.dataset.host===S.host));
 $$('[data-open]').forEach(b=>b.classList.toggle('on',S.open.includes(b.dataset.open)));
 drawRounds();render();
}
function drawRounds(){
 $('#rounds').innerHTML=S.rounds.map((r,i)=>`<div class="round"><div class="rh"><span class="num">${i+1}</span><b>Round ${i+1}</b>${i?`<button type="button" class="x" data-del="${i}">Remove</button>`:''}</div><div class="grid2"><label>Start<input type="date" data-r="${i}" data-f="s" value="${r.s}"></label><label>End<input type="date" data-r="${i}" data-f="e" value="${r.e}"></label></div></div>`).join('');
}
const F=$('#form');
F.addEventListener('input',e=>{const t=e.target,k=t.dataset.k;
 if(k)S[k]=t.value;else if(t.classList.contains('soc'))S.soc[+t.dataset.i]=t.value;else if(t.dataset.r!==undefined)S.rounds[+t.dataset.r][t.dataset.f]=t.value;else return;
 $('#st').textContent='Draft';render()});
$('#org').addEventListener('change',()=>{if(S.host==='uni'){const m=match(UNI,S.org);if(m.length===1){S.org=m[0];$('#org').value=m[0];render()}}});
F.addEventListener('click',e=>{const b=e.target.closest('button'),d=b&&b.dataset;if(!b)return;
 if(d.host)S.host=d.host;
 else if(d.open)S.open=S.open.includes(d.open)?S.open.filter(x=>x!==d.open):[...S.open,d.open];
 else if(d.pick)S.org=d.pick;
 else if(d.del)S.rounds.splice(+d.del,1);
 else if(b.id==='addRound')S.rounds.push({s:'',e:''});
 else if(b.id==='sBad'){S=structuredClone(BAD);att=false}
 else if(b.id==='sGood'){S=structuredClone(GOOD);att=false}
 else return;
 $('#st').textContent='Draft';fill()});
/* Drop a file to auto-fill: mô phỏng AI đọc file thể lệ lộn xộn */
const aiRead=f=>{if(!f)return;toast('AI đang đọc '+f.name+'…');setTimeout(()=>{S=structuredClone(BAD);att=false;fill();toast('Đã điền từ file. Xem Smart Validation bên phải.')},900)};
$('#ffile').onchange=e=>aiRead(e.target.files[0]);
$('#fdrop').ondragover=e=>e.preventDefault();$('#fdrop').ondrop=e=>{e.preventDefault();aiRead(e.dataTransfer.files[0])};
$('#bfile').onchange=e=>{const f=e.target.files[0];if(f)$('#banner').style.backgroundImage=`url(${URL.createObjectURL(f)})`};
$('#reset').onclick=()=>{S=S0();att=false;$('#st').textContent='Draft';fill()};
$('#publish').onclick=()=>{att=true;render();const n=validate().filter(x=>x[0]==='e').length;
 if(n){toast(`Còn ${n} lỗi cần sửa trước khi đăng`);$('#issues').scrollIntoView({behavior:'smooth',block:'center'});return}
 $('#st').textContent='Published';toast('Published: cuộc thi đã được đăng (demo)')};
/* Drafts: lưu 1 bản nháp trong localStorage; form trống thì tải lại bản nháp */
const key='hs_draft',get=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
const dc=()=>$('#dc').textContent=get()?1:0;dc();
$('#drafts').onclick=()=>{const has=S.title||S.org||S.min||S.max||S.rounds[0].s;
 try{if(has){localStorage.setItem(key,JSON.stringify(S));toast('Đã lưu bản nháp')}else if(get()){S=get();fill();toast('Đã tải bản nháp')}else toast('Chưa có bản nháp')}catch{toast('Trình duyệt chặn lưu bản nháp')}dc()};
fill();

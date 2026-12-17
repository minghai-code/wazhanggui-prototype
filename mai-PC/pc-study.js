/* pc-study.js —— 买家端 PC · 文旅研学 / 文旅活动（数据唯一源 + 状态动作） */
var STUDY_KEY='buyerStudySignups';
var STUDY_WAIT_KEY='buyerStudyWaitlist';
var TOUR_KEY='buyerTourismSignups';
var FAV_KEY='buyerTourismFavorites';
var STUDY_STATUS=['待审核','待补充','已驳回','待签署','已签署','已签到','已完成','未到场','已取消'];

function pad2(n){return String(n).length<2?'0'+n:String(n)}
function pad3(n){return String(n).length<3?'00'+n:String(n).length<2?'0'+n:String(n)}
function dateStamp(d){d=d||new Date();return ''+d.getFullYear()+pad2(d.getMonth()+1)+pad2(d.getDate())}
function nowText(){var d=new Date();return dateStamp(d)+' '+pad2(d.getHours())+':'+pad2(d.getMinutes())}
function shiftDate(days,hours){var d=new Date();d.setDate(d.getDate()+days);d.setHours(d.getHours()+(hours||0));return dateStamp(d)+' '+pad2(d.getHours())+':'+pad2(d.getMinutes())}
function parseStudyDate(v){
  var m=String(v||'').match(/^(\d{4})-?(\d{2})-?(\d{2})(?:\s+(\d{2}):(\d{2}))?/);
  if(!m)return 0;
  return new Date(+m[1],+m[2]-1,+m[3],+(m[4]||0),+(m[5]||0)).getTime();
}
function getVal(id){var e=document.getElementById(id);return e?String(e.value||'').trim():''}

function toast(msg){
  var old=document.getElementById('pcStudyToast');if(old&&old.parentNode)old.parentNode.removeChild(old);
  var box=document.createElement('div');box.id='pcStudyToast';
  box.style.cssText='position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:9999;background:#1A1A2E;color:#fff;padding:12px 22px;border-radius:8px;font-size:13px;box-shadow:0 8px 30px rgba(0,0,0,.2)';
  box.textContent=msg;document.body.appendChild(box);
  setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box)},2600);
}

/* ---------------- 研学报名单 ---------------- */
function makeStudyNo(){
  var ymd=dateStamp(),ss=getStudySignups();
  var n=ss.filter(function(s){return String(s.id).indexOf('YX'+ymd)===0}).length+1;
  return 'YX'+ymd+pad3(n);
}
function defaultStudyNo(seq){return 'YX'+dateStamp()+pad3(seq)}
function defaultStudySignups(){
  return [
    {id:defaultStudyNo(1),type:'个人',name:'大唐袜业博物馆研学',route:'R1',session:'2026-12-20',person:'王小明',age:12,count:1,phone:'13805710001',status:'待签署',createdAt:shiftDate(-2,0),departAt:shiftDate(4,9)},
    {id:defaultStudyNo(2),type:'团体',name:'袜业智能制造研学',route:'R2',session:'2026-12-27',person:'诸暨实验小学',age:0,count:32,phone:'13905750002',status:'已签到',createdAt:shiftDate(-5,0),departAt:shiftDate(-1,9)},
    {id:defaultStudyNo(3),type:'个人',name:'产业链深度研学营',route:'R3',session:'2027-01-06',person:'李思远',age:15,count:1,phone:'13705710003',status:'待审核',createdAt:shiftDate(-1,0),departAt:shiftDate(12,9)},
    {id:defaultStudyNo(4),type:'团体',name:'大唐袜业博物馆研学',route:'R1',session:'2026-12-20',person:'绍兴文理学院',age:0,count:18,phone:'13605750004',status:'待补充',createdAt:shiftDate(-4,0),departAt:shiftDate(4,9)},
    {id:defaultStudyNo(5),type:'个人',name:'袜业智能制造研学',route:'R2',session:'2026-12-27',person:'周雨桐',age:10,count:1,phone:'13505710005',status:'已驳回',createdAt:shiftDate(-7,0),departAt:shiftDate(11,9)},
    {id:defaultStudyNo(6),type:'个人',name:'大唐袜业博物馆研学',route:'R1',session:'2027-01-10',person:'陈子墨',age:9,count:1,phone:'13405710006',status:'已签署',createdAt:shiftDate(-3,0),departAt:shiftDate(8,9)},
    {id:defaultStudyNo(7),type:'团体',name:'产业链深度研学营',route:'R3',session:'2026-11-28',person:'杭州酷袜商贸',age:0,count:25,phone:'13305750007',status:'已完成',createdAt:shiftDate(-20,0),departAt:shiftDate(-18,9)},
    {id:defaultStudyNo(8),type:'个人',name:'袜业智能制造研学',route:'R2',session:'2026-11-15',person:'吴嘉宁',age:13,count:1,phone:'13205710008',status:'未到场',createdAt:shiftDate(-25,0),departAt:shiftDate(-31,9)},
    {id:defaultStudyNo(9),type:'团体',name:'大唐袜业博物馆研学',route:'R1',session:'2026-11-08',person:'诸暨中学',age:0,count:40,phone:'13105750009',status:'已取消',createdAt:shiftDate(-30,0),departAt:shiftDate(-38,9)}
  ];
}
function getStudySignups(){var v=read(STUDY_KEY);if(v&&v.length)return v;var d=defaultStudySignups();write(STUDY_KEY,d);return d}
function setStudySignups(v){write(STUDY_KEY,v)}
function getStudy(id){var v=getStudySignups().filter(function(s){return s.id===id})[0];return v||getStudySignups()[0]}
function updateStudy(id,patch){
  var ss=getStudySignups(),s=ss.filter(function(x){return x.id===id})[0];if(!s)return null;
  if(typeof patch==='string')s.status=patch;else for(var k in patch)s[k]=patch[k];
  setStudySignups(ss);return s;
}
function addStudy(data){
  if(!requireLogin('提交报名'))return null;
  var s={
    id:data.id||makeStudyNo(),type:data.type||'个人',name:data.name||'',route:data.route||'R1',
    session:data.session||'',person:data.person||'',age:Number(data.age||0),count:Number(data.count||1),
    phone:data.phone||'',status:'待审核',createdAt:nowText(),departAt:data.departAt||shiftDate(7,9),
    advanceReview:!!data.advanceReview
  };
  setStudySignups([s].concat(getStudySignups()));return s;
}
function studyStatusTag(status){
  var m={'待审核':'tag-blue','待补充':'tag-purple','已驳回':'tag-red','待签署':'tag-purple','已签署':'tag-blue','已签到':'tag-green','已完成':'tag-green','未到场':'tag-red','已取消':''};
  return '<span class="tag '+(m[status]||'')+'">'+status+'</span>';
}
function canCancelStudy(id){
  var s=getStudy(id);
  if(!s||(s.status!=='待签署'&&s.status!=='已签署'))return {ok:false,msg:'当前状态不可取消'};
  var left=parseStudyDate(s.departAt)-Date.now();
  if(left<24*3600*1000)return {ok:false,msg:'距出行不足 24 小时，请联系客服取消'};
  return {ok:true,msg:''};
}
function studyRowAction(id,action){
  var s=getStudy(id);if(!s){toast('未找到报名单');return}
  if(action==='reapply'){location.href='study-apply.html?id='+s.route;return}
  if(action==='reapply-personal'){location.href='study-personal.html?id='+s.route;return}
  if(action==='sign'){location.href='study-my.html?id='+id;return}
  if(action==='cancel'){
    var c=canCancelStudy(id);if(!c.ok){toast(c.msg);return}
    if(!confirm('确认取消报名 '+id+'？取消后名额将释放。'))return;
    updateStudy(id,'已取消');toast('报名已取消');
  }else{
    var map={approve:'待签署',askSupplement:'待补充',reject:'已驳回',resubmit:'待审核',checkin:'已签到',review:'已完成'};
    var status=map[action];if(status){var patch={status:status};if(action==='checkin')patch.checkedInAt=nowText();updateStudy(id,patch);toast('状态已更新为'+status)}
  }
  location.href='study-my.html?id='+id;
}
function studyActionsHtml(s){
  var id=s.id;
  if(s.status==='待审核')return '<button class="btn btn-ghost" onclick="studyRowAction(\''+id+'\',\'approve\')">模拟审核通过</button> <button class="btn btn-ghost" onclick="studyRowAction(\''+id+'\',\'askSupplement\')">要求补材料</button> <button class="btn btn-ghost" onclick="studyRowAction(\''+id+'\',\'reject\')">模拟驳回</button>';
  if(s.status==='待补充')return '<button class="btn btn-primary" onclick="studyRowAction(\''+id+'\',\'resubmit\')">补件重提</button>';
  if(s.status==='待签署')return '<button class="btn btn-primary" onclick="studyRowAction(\''+id+'\',\'sign\')">去签署</button> <button class="btn btn-ghost" onclick="studyRowAction(\''+id+'\',\'cancel\')">取消报名</button>';
  if(s.status==='已签署')return '<button class="btn btn-primary" onclick="studyRowAction(\''+id+'\',\'checkin\')">模拟签到</button> <button class="btn btn-ghost" onclick="studyRowAction(\''+id+'\',\'cancel\')">取消报名</button>';
  if(s.status==='已签到')return '<button class="btn btn-primary" onclick="studyRowAction(\''+id+'\',\'review\')">去评价</button>';
  if(s.status==='已完成')return '<a class="btn btn-ghost" href="study-my.html?id='+id+'">查看评价</a>';
  return '<button class="btn btn-primary" onclick="studyRowAction(\''+id+'\','+(s.type==='团体'?'\'reapply\'':'\'reapply-personal\'')+')">重新报名</button>';
}

/* ---------------- 责任书 / 报名提交 ---------------- */
function initSignatureCanvas(canvasId){
  var cv=document.getElementById(canvasId);if(!cv||!cv.getContext)return;
  var ctx=cv.getContext('2d');ctx.lineWidth=2.5;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#FF4D2D';
  cv.dataset.signed='0';var drawing=false;
  function pos(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*(cv.width/r.width),y:(e.clientY-r.top)*(cv.height/r.height)}}
  cv.addEventListener('pointerdown',function(e){drawing=true;cv.dataset.signed='1';var p=pos(e);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+0.1,p.y+0.1);ctx.stroke();if(cv.setPointerCapture)cv.setPointerCapture(e.pointerId);e.preventDefault()});
  cv.addEventListener('pointermove',function(e){if(!drawing)return;var p=pos(e);ctx.lineTo(p.x,p.y);ctx.stroke();cv.dataset.signed='1'});
  cv.addEventListener('pointerup',function(){drawing=false});
  cv.addEventListener('pointercancel',function(){drawing=false});
}
function clearSignature(canvasId){
  var cv=document.getElementById(canvasId);if(!cv||!cv.getContext)return;
  cv.getContext('2d').clearRect(0,0,cv.width,cv.height);cv.dataset.signed='0';
}
function checkClauses(selector,need){
  var list=document.querySelectorAll(selector);if(list.length!==need)return false;
  for(var i=0;i<list.length;i++)if(!list[i].checked)return false;
  return true;
}
function validatePersonalStep1(){
  var need=['f_stuName','f_stuAge','f_gender','f_school','f_grade','f_parent','f_phone','f_relation','f_route','f_date'];
  for(var i=0;i<need.length;i++){if(!getVal(need[i]))return {ok:false,msg:'请填写完整信息',id:need[i]}}
  var age=Number(getVal('f_stuAge'));if(age<6||age>18)return {ok:false,msg:'个人报名年龄需为 6–18 岁',id:'f_stuAge'};
  if(!/^1\d{10}$/.test(getVal('f_phone')))return {ok:false,msg:'请填写正确的手机号',id:'f_phone'};
  return {ok:true,msg:'',id:''};
}
function showStudySuccess(s){
  var w=document.getElementById('studyWizard');if(w)w.style.display='none';
  var ok=document.getElementById('studySuccess');if(ok)ok.style.display='block';
  var no=document.getElementById('studySuccessNo');if(no)no.textContent=s.id;
  var rt=document.getElementById('studySuccessRoute');if(rt)rt.textContent=s.name+' · '+s.session;
  var link=document.getElementById('studySuccessLink');if(link)link.href='study-my.html?id='+s.id;
}
function submitPersonalStudy(){
  if(!requireLogin('提交个人报名'))return null;
  var v=validatePersonalStep1();if(!v.ok){toast(v.msg);var e=document.getElementById(v.id);if(e)e.focus();return null}
  if(!checkClauses('.personal-clause',7)){toast('请先逐条阅读并勾选责任书条款');return null}
  var cv=document.getElementById('personalSignCanvas');if(!cv||cv.dataset.signed!=='1'){toast('请家长先手写签名');return null}
  var route=getStudyRoute(getVal('f_route')),session=getVal('f_date');
  var s=addStudy({type:'个人',name:route.name,route:route.id,session:session,person:getVal('f_stuName'),age:Number(getVal('f_stuAge')),count:1,phone:getVal('f_phone'),departAt:session+' 09:00'});
  if(s){showStudySuccess(s);toast('报名已提交，编号 '+s.id)}
  return s;
}
function showGroupResult(s){
  var f=document.getElementById('groupForm');if(f)f.style.display='none';
  var r=document.getElementById('groupResult');if(r)r.style.display='block';
  var no=document.getElementById('groupResultNo');if(no)no.textContent=s.id;
  var st=document.getElementById('groupResultStatus');if(st)st.innerHTML=studyStatusTag(s.status);
  var tip=document.getElementById('groupResultTip');if(tip)tip.textContent=s.advanceReview?'人数 ≥50，已进入主管终审队列，审核周期可能 +1 个工作日。':'平台将在 1–3 个工作日内联系确认。';
  var view=document.getElementById('groupResultView');if(view)view.href='study-my.html?id='+s.id;
  var back=document.getElementById('groupResultBack');if(back)back.onclick=(function(id){return function(){studyRowAction(id,'askSupplement')}})(s.id);
}
function submitGroupStudy(){
  if(!requireLogin('提交团体申请'))return null;
  var school=getVal('f_school'),contact=getVal('f_contact'),phone=getVal('f_phone2'),count=Number(getVal('f_count')||0),routeId=getVal('f_route2'),date=getVal('f_date2'),note=getVal('f_note');
  if(!school||!contact||!routeId||!date){toast('请填写完整信息');return null}
  if(!/^1\d{10}$/.test(phone)){toast('请填写正确的手机号');return null}
  if(count<10){toast('团体人数不少于 10 人');return null}
  if(!document.getElementById('f_agree')||!document.getElementById('f_agree').checked){toast('请阅读并同意《团体研学协议》');return null}
  var route=getStudyRoute(routeId);
  var s=addStudy({type:'团体',name:route.name,route:route.id,session:date,person:school,count:count,phone:phone,departAt:date+' 09:00',advanceReview:count>=50,note:note});
  if(s){showGroupResult(s);toast('申请已提交，编号 '+s.id)}
  return s;
}
function submitStudySignature(id,clauseSelector,canvasId){
  if(!checkClauses(clauseSelector,7)){toast('请阅读并同意全部条款');return null}
  var cv=document.getElementById(canvasId);if(!cv||cv.dataset.signed!=='1'){toast('请家长先手写签名');return null}
  var s=updateStudy(id,{status:'已签署',signedAt:nowText(),certNo:'CE'+id});
  if(s)toast('签署成功，已生成签到码');return s;
}

/* ---------------- 研学路线与场次 ---------------- */
var STUDY_ROUTES=[
  {id:'R1',name:'大唐袜业博物馆研学',addr:'大唐袜业城 A 区',duration:'半天',base:'大唐袜业博物馆',group:'30–80 人',fee:'¥50 / 人起',tag:'文化课堂',img:'../mai-APP/images/scene_05.jpg',desc:'从袜业历史、工艺演变到智能生产的一站式产业研学。',highlights:['博物馆参观','VR 全景体验','工艺互动课堂'],itinerary:['09:00 集合与安全教育','09:30 袜业博物馆参观','11:00 互动课堂与合影'],sessions:[{date:'2026-12-20',week:'周日',left:12,limit:30,waitOn:false,waitCount:0},{date:'2026-12-27',week:'周日',left:0,limit:200,waitOn:true,waitCount:5}]},
  {id:'R2',name:'袜业智能制造研学',addr:'大唐袜业城 B 区',duration:'1 天',base:'智能袜机示范车间',group:'20–50 人',fee:'¥128 / 人起',tag:'工厂参观',img:'../mai-APP/images/scene_03.jpg',desc:'走进智能袜机示范车间，了解设备、工艺与质量检测。',highlights:['智能袜机参观','织造工艺体验','质量检测方法'],itinerary:['09:00 设备安全讲解','10:00 智能车间参观','14:00 亲手制作纪念袜'],sessions:[{date:'2026-12-22',week:'周二',left:4,limit:50,waitOn:true,waitCount:0},{date:'2027-01-08',week:'周五',left:0,limit:50,waitOn:true,waitCount:8}]},
  {id:'R3',name:'产业链深度研学营',addr:'大唐袜业城 C 区',duration:'2 天 1 夜',base:'袜业产业创新中心',group:'15–40 人',fee:'¥388 / 人起',tag:'全产业链',img:'../mai-APP/images/scene_09.jpg',desc:'深度体验原料—织造—检测—包装—销售全链条，含设计工作坊。',highlights:['全产业链动线','设计工作坊','住宿含餐'],itinerary:['D1 原料与织造','D1 设计工作坊','D2 检测与销售'],sessions:[{date:'2027-01-06',week:'周三',left:18,limit:40,waitOn:false,waitCount:0},{date:'2027-02-03',week:'周三',left:2,limit:40,waitOn:true,waitCount:0}]}
];
function getStudyRoutes(){return STUDY_ROUTES}
function getStudyRoute(id){var r=STUDY_ROUTES.filter(function(x){return x.id===id})[0];return r||STUDY_ROUTES[0]}
function getStudySessions(id){return getStudyRoute(id).sessions}
function sessionLabel(s){return s.left===0?'已满':(s.left<=5?'仅剩少量':'可报名')}
function sessionTag(s){var c=s.left===0?'':(s.left<=5?'tag-purple':'tag-green');return '<span class="tag '+c+'">'+sessionLabel(s)+'</span>'}
function routeSelectOptions(selected){
  return STUDY_ROUTES.map(function(r){return '<option value="'+r.id+'"'+(r.id===selected?' selected':'')+'>'+r.name+'</option>'}).join('')
}
function sessionSelectOptions(routeId,selected){
  return getStudySessions(routeId).map(function(s){return '<option value="'+s.date+'"'+(s.date===selected?' selected':'')+'>'+s.date+'（'+s.week+' · '+sessionLabel(s)+'）</option>'}).join('')
}
function joinStudyWaitlist(routeId,date){
  if(!requireLogin('候补登记'))return 0;
  var list=read(STUDY_WAIT_KEY)||[],n=list.filter(function(x){return x.route===routeId&&x.date===date}).length+1;
  list.push({id:'HB'+Date.now(),route:routeId,date:date,createdAt:nowText()});write(STUDY_WAIT_KEY,list);
  toast('已加入候补队列，当前第 '+n+' 位（暂不自动递补）');return n;
}

/* ---------------- 文旅活动与资源 ---------------- */
var TOURISM_ACTIVITIES=[
  {id:'act1',title:'2026大唐袜业文化旅游节',month:'08',date:'8月15日-17日',time:'每日9:00-18:00',place:'大唐袜业城广场',fee:'免费入场',extra:'3200人参与',status:'已结束',img:'../mai-APP/images/scene_05.jpg',intro:'大唐袜业文化旅游节是每年夏季最具盛大的袜业文化庆典活动。活动期间举办袜业历史文化展、非遗织袜技艺体验、大唐特色美食集市、歌舞文艺演出等内容，三天累计接待游客3200余人次。',process:['8月15日 9:00 开幕仪式+文化展开幕','8月15日 10:00-18:00 非遗织袜体验+美食集市','8月16日 14:00 袜业文化论坛','8月17日 19:00 闭幕晚会+抽奖'],organizer:'大唐袜业城管委会',phone:'0575-87000001',notices:['活动已圆满结束','感谢各位游客的参与','期待明年再聚']},
  {id:'act2',title:'秋季袜业新品发布会暨选品会',month:'09',date:'9月10日-12日',time:'每日9:00-17:00',place:'大唐袜业城1F大厅',fee:'免费（需提前报名）',extra:'128人已报名',status:'报名中',img:'../mai-APP/images/scene_14.jpg',intro:'秋季袜业新品发布会汇聚30+袜业厂家，集中发布2026秋季新品。采购商可现场选品、看样、洽谈，一站式对接厂家资源，同期举办新品趋势论坛和选品指导活动。',process:['9月10日 9:00 签到+开幕式','9月10日 10:00-17:00 新品展示+选品对接','9月11日 14:00 秋季袜品趋势论坛','9月12日 10:00-16:00 深度洽谈+下单对接','9月12日 16:30 闭幕+抽奖'],organizer:'大唐袜业城管委会+袜业协会',phone:'0575-87000002',notices:['面向采购商免费开放','需提前在线报名审核','到场赠送选品手册+伴手礼']},
  {id:'act3',title:'青少年袜业创意工坊',month:'09',date:'9月20日',time:'14:00-17:00',place:'大唐青少年宫',fee:'¥38/组（亲子）',extra:'56人已报名',status:'报名中',img:'../mai-APP/images/scene_08.jpg',intro:'面向6-15岁青少年的亲子DIY活动。孩子们将在专业老师指导下亲手设计制作创意袜子，体验从选色、绘图到成品的完整创作过程，并设有3D打印体验区。',process:['14:00-14:30 签到+破冰游戏','14:30-15:30 袜业知识小课堂','15:30-16:30 DIY袜子制作','16:30-17:00 3D打印体验+合影'],organizer:'大唐青少年宫+大唐袜业城',phone:'0575-87000003',notices:['适合6-15岁青少年','需至少一名家长陪同','材料费已含在报名费中','成品可带走作为纪念']},
  {id:'act4',title:'国庆袜业文化周',month:'10',date:'10月1日-7日',time:'每日9:00-18:00',place:'大唐袜业城全馆',fee:'免费入场',extra:'预计5000+',status:'即将开始',img:'../mai-APP/images/scene_06.jpg',intro:'国庆七天长假，大唐袜业城全馆联动打造袜业文化周。1F袜子区特价采购、2F品牌馆互动展、3F文创市集，另有袜业历史展、智能制造体验、文创手作DIY等内容。',process:['10月1日 开幕+升旗+文化展开幕','10月2-3日 智能制造体验日','10月4-5日 文创手作DIY','10月6日 亲子活动日','10月7日 闭幕+抽奖'],organizer:'大唐袜业城管委会',phone:'0575-87000004',notices:['国庆7天免费入场','每日前100名赠礼品','部分DIY活动需现场报名','建议错峰出行']},
  {id:'act5',title:'2026大唐国际袜业博览会',month:'10',date:'10月18日-20日',time:'每日9:00-17:30',place:'大唐国际袜业城',fee:'预登记免费',extra:'200+展商',status:'预告',img:'../mai-APP/images/machine_01.jpg',intro:'大唐国际袜业博览会是袜业行业年度盛会，汇聚200+国内外展商，涵盖袜品、原料、机械、辅料全产业链，同期举办行业高峰论坛、新品发布会、采购对接会等专业活动。',process:['10月18日 9:00 开幕式+主论坛','10月18-19日 展览+新品发布','10月19日 14:00 采购对接会','10月20日 工厂参观+闭幕'],organizer:'中国袜业协会+大唐镇政府',phone:'0575-87000005',notices:['面向行业专业人士','预登记免费入场','现场登记¥50/人','建议提前预登记']},
  {id:'act6',title:'华夏金石学馆文化体验日',month:'11',date:'11月8日',time:'13:00-16:30',place:'华夏金石学馆',fee:'¥58/人',extra:'限50人',status:'预告',img:'../mai-APP/images/scene_04.jpg',intro:'传统文化与袜业印染跨界碰撞的独特体验。参与者将体验金石传拓技艺，了解古代印染与袜业工艺的历史渊源，亲手制作拓印作品。',process:['13:00-13:30 签到+学馆参观','13:30-14:30 金石文化讲座','14:30-16:00 传拓体验+印染讲解','16:00-16:30 作品展示+合影'],organizer:'华夏金石学馆',phone:'0575-87000006',notices:['适合文化爱好者','限50人，需预约','体验材料费已含','拓印作品可带走']},
  {id:'act7',title:'大唐袜业圣诞文创市集',month:'12',date:'12月20日-25日',time:'每日15:00-21:00',place:'大唐袜业城广场',fee:'免费',extra:'免费入场',status:'预告',img:'../mai-APP/images/scene_11.jpg',intro:'圣诞季大唐袜业城广场变身文创市集！圣诞主题袜品、手工文创、特色美食、灯光秀融合袜业与节日氛围，每晚19:00灯光秀准时上演。',process:['12月20日 15:00 开幕+灯光秀首演','12月21-23日 市集+每日灯光秀','12月24日 圣诞前夜特别活动','12月25日 21:00 闭幕+抽奖'],organizer:'大唐袜业城管委会+文创设计中心',phone:'0575-87000007',notices:['免费入场','每晚19:00灯光秀','部分摊位仅收现金','冬季注意保暖']}
];
var TOURISM_RESOURCES=[
  {id:'1',name:'大唐青少年宫',title:'大唐青少年宫',tag:'教育基地',subtitle:'青少年校外教育 · 科技创新 · 艺术培训',img:'../mai-APP/images/scene_05.jpg',hours:'周二至周日 9:00-17:00（周一闭馆）',phone:'0575-8742xxxx',fee:'部分课程收费，参观免费',intro:'大唐青少年宫是面向青少年群体的综合性校外教育阵地，设有科技创新馆、艺术培训中心、亲子活动区三大功能区，开设编程机器人、3D打印、创意美术、亲子手工等二十余门课程。',features:['科技创新馆','3D打印体验','亲子手工坊','舞蹈形体教室','编程机器人','研学基地'],traffic:['自驾：导航「大唐青少年宫」，院内免费停车','公交：大唐2路至中心路站，步行2分钟','距袜业城步行约10分钟'],tips:['部分体验课程需提前预约，建议电话咨询或关注「大唐青少年宫」微信公众号。']},
  {id:'2',name:'华夏金石学馆',title:'华夏金石学馆',tag:'文化体验',subtitle:'金石传拓 · 古籍修复 · 印染文化',img:'../mai-APP/images/scene_04.jpg',hours:'周三至周日 13:00-17:00（周一周二闭馆）',phone:'0575-8743xxxx',fee:'参观免费，体验项目 ¥38-128/人',intro:'以金石文化为主题的传统文化体验基地，馆藏历代金石拓片300余件、古籍善本80余册，设有金石传拓体验区、古籍修复展示区、印染文化跨界展区。',features:['金石传拓体验','古籍修复展示','印染文化跨界展','拓片纪念品','研学课程','专家讲座'],traffic:['自驾：导航「华夏金石学馆」，门口有3个停车位','公交：大唐3路至文化路站，步行3分钟','距袜业城步行约15分钟'],tips:['传拓体验为限定项目，每场限12人，建议提前电话预约；参观请勿大声喧哗。']},
  {id:'3',name:'大唐生态公园',title:'大唐生态公园',tag:'休闲公园',subtitle:'袜业主题生态公园 · 步道 · 亲子游乐',img:'../mai-APP/images/scene_11.jpg',hours:'全天开放（6:00-21:00）',phone:'免费开放',fee:'免费开放',intro:'融合袜业文化元素的城镇生态休闲公园，占地约120亩，设有1.2公里环湖步道、袜业文化长廊、亲子游乐区、林下休憩区四大板块，是家庭休闲的好去处。',features:['1.2km环湖步道','袜业文化长廊','亲子游乐区','林下休憩区','湖面泛舟','免费WiFi'],traffic:['自驾：导航「大唐生态公园」，南北门各有停车场','公交：大唐1路至南环路口站','距袜业城步行约8分钟'],tips:['公园为开放式管理，无需门票；夜间景观照明至21:00，湖边游玩请注意安全。']},
  {id:'4',name:'大唐袜业博物馆',title:'大唐袜业博物馆',tag:'主题博物馆',subtitle:'袜业历史 · 工艺演变 · 机械展陈',img:'../mai-APP/images/scene_02.jpg',hours:'每日 9:00-17:30（16:30停止入场）',phone:'0575-8744xxxx',fee:'免费参观（需登记）',intro:'以袜业为主题的专题博物馆，馆藏实物展品500余件，设有序厅、历史篇、工艺篇、品牌篇、未来篇五大展区，完整呈现从古代「足衣」到现代智能袜业的演进历程。',features:['500+实物展品','清代手摇织袜机','互动体验区','研学教育基地','VR织袜体验','文创纪念品'],traffic:['位于袜业城2F，直接乘坐电梯即可到达','自驾：导航「大唐袜业城」，商场有大型停车场','公交：大唐1路/2路至袜业城站'],tips:['参观需在入口处免费登记；团体参观（20人以上）可提前预约讲解，馆内请勿触摸展品。']},
  {id:'5',name:'大唐文创设计中心',title:'大唐文创设计中心',tag:'创意基地',subtitle:'袜业文创 · 艺术展览 · 设计师孵化',img:'../mai-APP/images/scene_08.jpg',hours:'周二至周日 10:00-18:00（周一闭馆）',phone:'0575-8745xxxx',fee:'展览免费，部分体验收费',intro:'聚焦袜业文化创意转化和设计师孵化的创新平台，设有主题展览区、设计工作室、文创商店、DIY体验区四大空间，已孵化出多个本地文创品牌。',features:['文创主题展览','设计师工作室','文创商店','DIY体验区','袜子盲盒','品牌孵化'],traffic:['位于袜业城3F，乘电梯或扶梯可达','自驾：导航「大唐袜业城」，商场有大型停车场','公交：大唐1路/2路至袜业城站'],tips:['DIY体验项目每场约40分钟，费用 ¥28-68 不等，建议关注「大唐文创」公众号获取最新展览信息。']}
];
function getTourismActivities(){return TOURISM_ACTIVITIES}
function getTourismActivity(id){var a=TOURISM_ACTIVITIES.filter(function(x){return x.id===id})[0];return a||TOURISM_ACTIVITIES[0]}
function getTourismResources(){return TOURISM_RESOURCES}
function getTourismResource(id){var r=TOURISM_RESOURCES.filter(function(x){return x.id===id})[0];return r||TOURISM_RESOURCES[0]}
function getTourismSignups(){
  var v=read(TOUR_KEY);if(v&&v.length)return v;
  var d=[{id:'HD20261201001',activityId:'act2',title:'秋季袜业新品发布会暨选品会',name:'王小明',phone:'13805710001',ticket:'普通票',qty:2,status:'已报名',createdAt:shiftDate(-3,0)}];
  write(TOUR_KEY,d);return d;
}
function submitTourismSignup(){
  if(!requireLogin('活动报名'))return null;
  var id=getParam('id')||'act1',act=getTourismActivity(id);
  if(act.status!=='报名中'){toast('该活动已结束或尚未开放报名');return null}
  var name=getVal('f_visitor'),phone=getVal('f_visitorPhone'),ticket=getVal('f_ticket'),qty=Number(getVal('f_qty')||1);
  if(!name){toast('请填写姓名');return null}
  if(!/^1\d{10}$/.test(phone)){toast('请填写正确的手机号');return null}
  if(qty<1){toast('报名数量至少为 1');return null}
  var rec={id:'HD'+dateStamp()+pad3((getTourismSignups().filter(function(x){return String(x.id).indexOf('HD'+dateStamp())===0}).length+1)),activityId:id,title:act.title,name:name,phone:phone,ticket:ticket,qty:qty,status:'已报名',createdAt:nowText()};
  var rs=getTourismSignups();setTourismSignups([rec].concat(rs));
  toast('报名成功，编号 '+rec.id);
  var box=document.getElementById('tourismMySignups');if(box)renderTourismMine(box);
  return rec;
}
function setTourismSignups(v){write(TOUR_KEY,v)}
function renderTourismMine(box){
  var list=getTourismSignups().filter(function(x){return x.activityId===(getParam('id')||'act1')});
  box.innerHTML=list.length?('<table class="table"><thead><tr><th>编号</th><th>报名人</th><th>票种 / 数量</th><th>状态</th><th>时间</th></tr></thead><tbody>'+list.map(function(r){return '<tr><td>'+r.id+'</td><td>'+r.name+'　'+r.phone+'</td><td>'+r.ticket+' × '+r.qty+'</td><td><span class="tag tag-green">'+r.status+'</span></td><td class="muted">'+r.createdAt+'</td></tr>'}).join('')+'</tbody></table>'):'<div class="empty">本活动暂无我的报名</div>';
}
function toggleTourismFavorite(id){
  if(!requireLogin('收藏资源'))return false;
  var fs=read(FAV_KEY)||[],i=fs.indexOf(id),on=false;
  if(i>=0){fs.splice(i,1);toast('已取消收藏')}else{fs.push(id);on=true;toast('已收藏资源')}
  write(FAV_KEY,fs);
  var btn=document.getElementById('favBtn');if(btn)btn.textContent=on?'取消收藏':'收藏资源';
  return on;
}
function isTourismFavorite(id){var fs=read(FAV_KEY)||[];return fs.indexOf(id)>=0}
function saveTourismNavigation(id){
  var key='buyerTourismNavLog',list=read(key)||[];
  list.push({resourceId:id,at:nowText()});write(key,list);
  toast('已记录导航请求，接口期接入地图');
  return list.length;
}

/* pc-expo.js —— 买家端 PC · 袜博会（数据唯一源 + 状态机 + 凭证） */
var EXPO_VISITOR_KEY='buyerExpoVisitorReg';
var EXPO_CHECKIN_KEY='buyerExpoCheckin';
var EXPO_BOOTH_KEY='buyerExpoBoothApply';
var EXPO_FAV_KEY='buyerExpoSessionFavs';
var EXPO_DL_KEY='buyerExpoDownloads';
var EXPO_DOC_KEY='buyerExpoExhibitorDocs';
var EXPO_CILOG_KEY='buyerExpoCheckinLogs';

function expoPad(n,len){var s=String(n||0);while(s.length<len)s='0'+s;return s}
function expoVal(id){var e=document.getElementById(id);return e?String(e.value||'').trim():''}
function expoToast(msg){
  var old=document.getElementById('expoToast');if(old&&old.parentNode)old.parentNode.removeChild(old);
  var box=document.createElement('div');box.id='expoToast';
  box.style.cssText='position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:9999;background:#1A1A2E;color:#fff;padding:12px 22px;border-radius:8px;font-size:13px;box-shadow:0 8px 30px rgba(0,0,0,.2)';
  box.textContent=msg;document.body.appendChild(box);
  setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box)},2600);
}
function expoNow(){
  var d=new Date();
  return d.getFullYear()+'-'+expoPad(d.getMonth()+1,2)+'-'+expoPad(d.getDate(),2)+' '+expoPad(d.getHours(),2)+':'+expoPad(d.getMinutes(),2);
}

/* ---------------- 届次配置 ---------------- */
var EXPO_CFG={
  edition:{no:18,year:2026,name:'中国国际袜业博览会',enName:'SOCK INDUSTRY EXPO 2026',slogan:'智造袜业·链通全球',start:'2026-10-18',end:'2026-10-20',openAt:'2026-10-18T09:00:00',venue:'大唐袜业城',dateText:'10.18-10.20',cover:'../mai-APP/images/scene_07.jpg'},
  scale:[{value:'5万',label:'㎡展览面积'},{value:'800+',label:'家展商'},{value:'5万+',label:'名观众'},{value:'2000+',label:'个展位'}],
  exhibits:[{name:'袜品展区',desc:'棉袜 / 运动袜 / 童袜 / 功能袜'},{name:'原料纱线',desc:'棉纱 / 包覆纱 / 氨纶 / 功能纤维'},{name:'智能设备',desc:'智能袜机 / 检测设备 / 包装设备'},{name:'设计创新',desc:'花型设计 / 3D 量脚 / 打样中心'},{name:'跨境服务',desc:'平台招商 / 物流 / 合规咨询'},{name:'袜业文旅',desc:'博物馆 / 研学路线 / 文创街区'}],
  highlights:[{t:'800+ 展商',d:'全球袜业源头集中参展'},{t:'2000+ 展位',d:'四大展馆一站式逛展'},{t:'21 场议程',d:'论坛 / 发布 / 对接全覆盖'},{t:'跨境选品',d:'平台官方到场选品对接'}],
  organizers:[{k:'主办单位',v:'中国针织工业协会、诸暨市人民政府'},{k:'承办单位',v:'大唐袜业城、诸暨袜业协会'},{k:'执行单位',v:'袜掌柜产业互联网平台'}],
  traffic:[{k:'自驾',v:'导航「大唐袜业城」，展会期间设临时停车场'},{k:'高铁',v:'诸暨站下车，乘展会接驳车约 20 分钟'},{k:'公交',v:'大唐袜业城站、袜业城北门站'}]
};
function getExpoCfg(){return EXPO_CFG}

/* ---------------- 日程（21 场，列表与详情同源） ---------------- */
var EXPO_SESSIONS={
  'S2026-1-001':{day:1,seq:1,time:'08:30-09:00',title:'嘉宾签到入场',loc:'主会场·签到处',type:'签到',speaker:'',desc:'参展商、采购商及嘉宾凭电子入场证完成签到，领取资料包和参观证。',highlights:['6 条签到通道','资料包领取']},
  'S2026-1-002':{day:1,seq:2,time:'09:00-09:30',title:'开幕仪式',loc:'主会场·A馆舞台',type:'仪式',speaker:'诸暨市领导 / 行业协会代表',desc:'领导致开幕词、行业代表致辞，剪彩后宣布展会正式开幕。',highlights:['市领导开幕致辞','剪彩仪式','舞狮表演']},
  'S2026-1-003':{day:1,seq:3,time:'09:30-10:00',title:'展馆正式开放',loc:'全馆开放',type:'展览',speaker:'',desc:'A/B/C/D 四大展馆开放，800+ 展商涵盖全产业链展品。',highlights:['800+ 展商同步开放','新品首发区','互动体验区']},
  'S2026-1-004':{day:1,seq:4,time:'10:00-11:30',title:'袜业高质量发展论坛',loc:'论坛区·会议厅A',type:'论坛',speaker:'中国纺织工业联合会领导 / 行业专家',desc:'围绕智造升级、品牌出海与新材料应用展开讨论，发布产业白皮书。',highlights:['白皮书发布','智能制造圆桌','品牌出海分享']},
  'S2026-1-005':{day:1,seq:5,time:'11:30-12:00',title:'2026中国袜业白皮书发布',loc:'论坛区·会议厅A',type:'发布',speaker:'中国针织工业协会秘书长',desc:'从市场规模、产业链、出口、技术与消费趋势解析行业现状。',highlights:['权威数据发布','趋势预测','纸质版免费领取']},
  'S2026-1-006':{day:1,seq:6,time:'13:30-15:00',title:'智能袜机技术交流会',loc:'技术区·会议厅B',type:'交流',speaker:'意大利罗纳地 / 日本岛精代表',desc:'国际袜机厂商分享全电脑提花、3D 编织与 AI 品控技术并现场演示。',highlights:['国际厂商技术分享','设备现场演示','技术答疑']},
  'S2026-1-007':{day:1,seq:7,time:'15:00-17:00',title:'品牌展商新品路演',loc:'路演区·中央舞台',type:'路演',speaker:'8 家头部品牌',desc:'8 家头部品牌展示 2026 秋冬新品，每家 15 分钟路演加互动。',highlights:['8 大品牌首秀','黑科技首秀','展会专属折扣']},
  'S2026-1-008':{day:1,seq:8,time:'17:30-19:00',title:'欢迎晚宴（凭邀请函）',loc:'大唐·袜业宴会厅',type:'社交',speaker:'',desc:'招待国内外采购商、展商代表与行业嘉宾，凭邀请函入场。',highlights:['凭邀请函入场','自由交流']},
  'S2026-2-001':{day:2,seq:1,time:'09:00-12:00',title:'供需精准对接会',loc:'对接区·洽谈厅A-D',type:'对接',speaker:'200+ 采购商与展商',desc:'组委会提前匹配供需双方，每轮 15 分钟，共 4 轮一对一洽谈。',highlights:['智能匹配','4 轮一对一洽谈','翻译服务']},
  'S2026-2-002':{day:2,seq:2,time:'09:30-10:30',title:'跨境出海峰会',loc:'论坛区·会议厅A',type:'论坛',speaker:'亚马逊 / Temu / TikTok 官方代表',desc:'解读跨境袜品趋势、平台招商政策与合规要求。',highlights:['平台官方解读','品类趋势报告','合规指南']},
  'S2026-2-003':{day:2,seq:3,time:'10:30-12:00',title:'新材料·新工艺发布会',loc:'路演区·中央舞台',type:'发布',speaker:'杜邦 / 兰精 / 巴斯夫等原料商',desc:'发布功能性纤维与染色、印花环保工艺。',highlights:['国际原料商齐聚','功能性纤维首秀','工艺方案分享']},
  'S2026-2-004':{day:2,seq:4,time:'14:00-15:30',title:'30+品牌新品发布会',loc:'路演区·中央舞台',type:'发布',speaker:'各品牌设计总监',desc:'30+ 品牌发布秋冬新品并公布订货政策与展会折扣。',highlights:['30+ 品牌集中发布','订货政策公布']},
  'S2026-2-005':{day:2,seq:5,time:'14:00-16:00',title:'跨境电商选品大会',loc:'对接区·洽谈厅E',type:'对接',speaker:'电商平台官方选品团队',desc:'平台买手现场看样，通过初审进入官方推荐池。',highlights:['官方选品团队到场','带样报名']},
  'S2026-2-006':{day:2,seq:6,time:'16:00-17:30',title:'袜业设计大赛决赛',loc:'主会场·A馆舞台',type:'赛事',speaker:'评委团 / 入围设计师',desc:'20 组入围作品现场展示，专家评分并现场颁奖。',highlights:['20 组决赛作品','专家评委团','观众投票']},
  'S2026-2-007':{day:2,seq:7,time:'18:00-20:00',title:'行业交流酒会',loc:'大唐·袜业宴会厅',type:'社交',speaker:'',desc:'为展商、采购商与设计师提供自由对接场景。',highlights:['自由对接','名片交换']},
  'S2026-3-001':{day:3,seq:1,time:'09:00-12:00',title:'公众开放日',loc:'全馆开放',type:'展览',speaker:'',desc:'面向公众开放，可自由参观并参与互动体验。',highlights:['全馆自由参观','展会特惠']},
  'S2026-3-002':{day:3,seq:2,time:'09:30-10:30',title:'网红达人探馆直播',loc:'全馆巡馆',type:'直播',speaker:'10+ 头部达人',desc:'多平台同步云逛展，发放直播专属优惠券。',highlights:['10+ 达人同步直播','专属直播优惠','展商互动']},
  'S2026-3-003':{day:3,seq:3,time:'10:30-11:30',title:'消费者互动体验活动',loc:'互动区·中央广场',type:'活动',speaker:'',desc:'织袜机体验、袜子 DIY 印花、3D 量脚定制。',highlights:['织袜机体验','DIY 印花']},
  'S2026-3-004':{day:3,seq:4,time:'13:00-14:00',title:'采购商抽奖活动',loc:'主会场·A馆舞台',type:'活动',speaker:'凭采购证件参与',desc:'面向到场采购商抽奖，奖品含纪念礼包与下届展位券。',highlights:['凭采购证件参与','多重好礼']},
  'S2026-3-005':{day:3,seq:5,time:'14:00-15:00',title:'颁奖典礼暨闭幕仪式',loc:'主会场·A馆舞台',type:'仪式',speaker:'组委会 / 获奖企业代表',desc:'颁发最佳展位、最受欢迎品牌、设计大赛等奖项并致闭幕词。',highlights:['多项大奖揭晓','闭幕致辞','下届预告']},
  'S2026-3-006':{day:3,seq:6,time:'15:00-16:00',title:'展馆闭幕撤展',loc:'全馆',type:'展览',speaker:'',desc:'展商有序撤展，观众请于 15:00 前离场。',highlights:['有序撤展']}
};
function expoSessionsByDay(day){
  var out=[];
  for(var k in EXPO_SESSIONS)if(EXPO_SESSIONS[k].day===day)out.push({id:k,s:EXPO_SESSIONS[k]});
  out.sort(function(a,b){return a.s.seq-b.s.seq});return out;
}
function getExpoSession(id){return EXPO_SESSIONS[id]||EXPO_SESSIONS['S2026-1-001']}
function expoRelatedSessions(id){
  var s=getExpoSession(id),list=expoSessionsByDay(s.day);
  return list.filter(function(x){return x.id!==id}).slice(0,3);
}
function expoSessionOptions(selected){
  var out='';
  for(var k in EXPO_SESSIONS)out+='<option value="'+k+'"'+(k===selected?' selected':'')+'>'+EXPO_SESSIONS[k].title+'</option>';
  return out;
}
function getExpoSessionFavs(){return read(EXPO_FAV_KEY)||[]}
function toggleExpoSessionFav(id){
  if(!requireLogin('收藏日程'))return false;
  var f=getExpoSessionFavs(),i=f.indexOf(id),on=false;
  if(i>=0){f.splice(i,1);expoToast('已取消收藏日程')}else{f.push(id);on=true;expoToast('已加入我的日程')}
  write(EXPO_FAV_KEY,f);
  document.querySelectorAll('[data-fav="'+id+'"]').forEach(function(b){b.textContent=on?'已收藏':'收藏'});
  return on;
}
function clearExpoSessionFavs(){write(EXPO_FAV_KEY,[]);expoToast('我的日程已清空');return true}

/* ---------------- 参观登记 ---------------- */
var EXPO_VISITOR_STATUS={pending:'待审核',approved:'已通过',checkedin:'已核销',rejected:'已驳回',noshow:'未到场',cancelled:'已取消'};
function makeVisitorNo(){var n=(read(EXPO_VISITOR_KEY)||{}).id?1:1;return 'V202618'+expoPad(n,4)}
function makePassCode(id){return String(id||'V2026180001').slice(-5).toUpperCase()}
function getExpoVisitorReg(){return read(EXPO_VISITOR_KEY)||null}
function saveExpoVisitorReg(patch){
  var r=getExpoVisitorReg()||{id:makeVisitorNo(),createdAt:expoNow()};
  for(var k in patch)r[k]=patch[k];write(EXPO_VISITOR_KEY,r);return r;
}
function expoVisitorStatusTag(s){return '<span class="tag '+(s==='approved'||s==='checkedin'?'tag-green':s==='rejected'||s==='noshow'?'tag-red':s==='cancelled'?'':'tag-blue')+'">'+(EXPO_VISITOR_STATUS[s]||s)+'</span>'}
function expoSelectedDates(){var a=[];document.querySelectorAll('.visitor-date:checked').forEach(function(e){a.push(e.value)});return a}
function expoSelectedInterests(){var a=[];document.querySelectorAll('.visitor-interest:checked').forEach(function(e){a.push(e.value)});return a}
function submitExpoVisitor(){
  if(!requireLogin('参观登记'))return null;
  var name=expoVal('f_vName'),company=expoVal('f_vCompany'),type=expoVal('f_vType'),phone=expoVal('f_vPhone');
  if(!name){expoToast('请输入姓名');return null}
  if(!company){expoToast('请输入企业名称');return null}
  if(!type){expoToast('请选择身份类型');return null}
  if(!/^1\d{10}$/.test(phone)){expoToast('请输入正确手机号');return null}
  var dates=expoSelectedDates(),interests=expoSelectedInterests();
  if(!dates.length){expoToast('请选择参观日期');return null}
  var r=saveExpoVisitorReg({name:name,company:company,type:type,phone:phone,dates:dates,interests:interests,status:'pending',rejectReason:'',createdAt:expoNow(),passCode:makePassCode(makeVisitorNo())});
  expoToast('登记提交成功，编号 '+r.id);return r;
}
function updateExpoVisitorStatus(status,reason){
  var r=saveExpoVisitorReg({status:status,rejectReason:reason||''});expoToast('状态已更新为'+EXPO_VISITOR_STATUS[status]);return r;
}
function setExpoCheckedIn(){
  var r=saveExpoVisitorReg({status:'checkedin',checkedInAt:expoNow()});try{localStorage.setItem(EXPO_CHECKIN_KEY,'1')}catch(e){}expoToast('现场核销成功，资料已解锁');return r;
}
function isExpoCheckedIn(){try{return localStorage.getItem(EXPO_CHECKIN_KEY)==='1'}catch(e){return false}}

/* ---------------- 展位图 ---------------- */
var EXPO_BOOTHS=[
  {zone:'A区·智能馆',floor:'1层',no:'A01',type:'standard',price:8800,status:'可选'},
  {zone:'A区·智能馆',floor:'1层',no:'A02',type:'standard',price:8800,status:'已售'},
  {zone:'A区·智能馆',floor:'1层',no:'A03',type:'luxury',price:12800,status:'可选'},
  {zone:'A区·智能馆',floor:'1层',no:'A04',type:'standard',price:8800,status:'可选'},
  {zone:'A区·智能馆',floor:'1层',no:'A05',type:'luxury',price:12800,status:'锁定'},
  {zone:'A区·智能馆',floor:'1层',no:'A06',type:'standard',price:8800,status:'可选'},
  {zone:'B区·面料馆',floor:'1层',no:'B01',type:'standard',price:8800,status:'可选'},
  {zone:'B区·面料馆',floor:'1层',no:'B02',type:'luxury',price:12800,status:'可选'},
  {zone:'B区·面料馆',floor:'1层',no:'B03',type:'standard',price:8800,status:'已售'},
  {zone:'B区·面料馆',floor:'1层',no:'B04',type:'island',price:28800,status:'可选'},
  {zone:'B区·面料馆',floor:'1层',no:'B05',type:'standard',price:8800,status:'可选'},
  {zone:'C区·设备馆',floor:'2层',no:'C01',type:'island',price:28800,status:'可选'},
  {zone:'C区·设备馆',floor:'2层',no:'C02',type:'luxury',price:12800,status:'可选'},
  {zone:'C区·设备馆',floor:'2层',no:'C03',type:'standard',price:8800,status:'锁定'}
];
function getExpoBooths(){return EXPO_BOOTHS}

/* ---------------- 资料下载 ---------------- */
var EXPO_MATERIALS=[
  {name:'展商名录（完整版）',desc:'800+ 展商信息 / 展位号 / 主营产品',size:'5.2MB',type:'PDF',policy:'registered'},
  {name:'展位平面图（高清版）',desc:'A/B/C/D 全馆展位分布',size:'3.8MB',type:'PDF',policy:'public'},
  {name:'展会日程手册',desc:'3 天完整日程与论坛议程',size:'2.1MB',type:'PDF',policy:'public'},
  {name:'参观指南',desc:'交通 / 入场流程 / 展馆服务',size:'1.5MB',type:'PDF',policy:'public'},
  {name:'媒体素材包',desc:'Logo / 海报 / 现场图片 / 通稿',size:'28.6MB',type:'ZIP',policy:'registered'},
  {name:'2026袜业白皮书',desc:'行业数据 / 趋势分析 / 市场报告',size:'8.4MB',type:'PDF',policy:'checkedin'},
  {name:'参展商合同模板',desc:'标准展位合同及附件',size:'0.8MB',type:'DOC',policy:'public'},
  {name:'品牌新品目录',desc:'30+ 品牌秋冬新品与参数图',size:'4.6MB',type:'PDF',policy:'checkedin'}
];
function getExpoMaterials(){return EXPO_MATERIALS}
function getExpoDownloads(){return read(EXPO_DL_KEY)||[]}
function expoDownloadCount(name){return getExpoDownloads().filter(function(d){return d.name===name}).length}
function expoMaterialLockReason(m){
  var r=getExpoVisitorReg();
  if(m.policy==='public')return '';
  if(m.policy==='registered'){
    if(!r)return '需先完成参观登记并通过审核';
    if(r.status==='pending')return '参观登记审核中，通过后解锁';
    if(r.status!=='approved'&&r.status!=='checkedin')return '参观登记未通过审核，请核对信息后重新提交';
    return '';
  }
  if(!r)return '需先完成参观登记并通过审核';
  if(r.status!=='approved'&&r.status!=='checkedin')return '参观登记未通过审核';
  if(!isExpoCheckedIn()&&r.status!=='checkedin')return '需到场扫码核销后解锁';
  return '';
}
function downloadExpoMaterial(name){
  if(!requireLogin('下载资料'))return false;
  var m=EXPO_MATERIALS.filter(function(x){return x.name===name})[0];if(!m)return false;
  var why=expoMaterialLockReason(m);if(why){expoToast(why);return false}
  var d=getExpoDownloads();d.push({name:name,at:expoNow()});write(EXPO_DL_KEY,d);
  expoToast('已记录下载：'+name);return true;
}

/* ---------------- 展位申请 ---------------- */
var EXPO_BOOTH_STATUS={pending:'待审核',approved:'报名成功',rejected:'已驳回'};
function getExpoBoothApply(){return read(EXPO_BOOTH_KEY)||null}
function makeBoothNo(){return 'B2026'+expoPad((getExpoBoothApply()?2:1),4)}
function expoBoothStatusTag(s){return '<span class="tag '+(s==='approved'?'tag-green':s==='rejected'?'tag-red':'tag-blue')+'">'+(EXPO_BOOTH_STATUS[s]||s)+'</span>'}
function expoSelectedBooths(){var a=[];document.querySelectorAll('.booth-check:checked').forEach(function(e){a.push(e.value)});return a}
function submitExpoBooth(){
  if(!requireLogin('展位申请'))return null;
  var company=expoVal('f_company'),credit=expoVal('f_credit'),contact=expoVal('f_contact2'),phone=expoVal('f_phone2'),booths=expoSelectedBooths();
  if(!company||!contact){expoToast('请填写完整信息');return null}
  if(!/^\d{18}$/.test(credit)){expoToast('统一社会信用代码需为 18 位');var e=document.getElementById('f_credit');if(e)e.focus();return null}
  if(!/^1\d{10}$/.test(phone)){expoToast('请输入正确手机号');return null}
  if(!booths.length){expoToast('请至少选择 1 个展位');return null}
  var old=getExpoBoothApply(),a={id:old&&old.id?old.id:makeBoothNo(),company:company,credit:credit,contact:contact,phone:phone,boothNo:booths.join(','),status:'pending',payment:'未缴费（线下转账）',createdAt:expoNow()};
  write(EXPO_BOOTH_KEY,a);expoToast('申请已提交，编号 '+a.id);return a;
}
function updateExpoBoothStatus(status){
  var a=getExpoBoothApply();if(!a)return null;a.status=status;write(EXPO_BOOTH_KEY,a);
  expoToast('状态已更新为'+EXPO_BOOTH_STATUS[status]);return a;
}
function markExpoBoothPaid(){
  var a=getExpoBoothApply();if(!a)return null;a.payment='组委会已登记到账';write(EXPO_BOOTH_KEY,a);expoToast('到账状态已登记');return a;
}

/* ---------------- 参展商中心 ---------------- */
var EXPO_HANDBOOK={edition:18,name:'第18届袜博会参展手册',version:'v3',size:'2.4MB',updated:'2026-10-01'};
var EXPO_BADGE={no:'E2026-18-000001',code:'2EEHP'};
var EXPO_DOC_DEFS=[{k:'intro',name:'企业介绍',hint:'公司简介 / 主营品类 / 产能'},{k:'catalog',name:'商品名录',hint:'主推款图片与规格'},{k:'logo',name:'企业 LOGO',hint:'用于展商名录与楣板'},{k:'booth',name:'展位效果图',hint:'特装展位设计图'}];
function getExpoExhibitorDocs(){return read(EXPO_DOC_KEY)||{}}
function saveExpoExhibitorDoc(k,name){
  if(!requireLogin('登记参展资料'))return false;
  var d=getExpoExhibitorDocs();d[k]=name;write(EXPO_DOC_KEY,d);expoToast('已登记：'+name);return true;
}
function downloadExpoHandbook(){
  if(!requireLogin('下载参展手册'))return false;
  var d=getExpoDownloads();d.push({name:EXPO_HANDBOOK.name,at:expoNow()});write(EXPO_DL_KEY,d);
  expoToast('开始下载：'+EXPO_HANDBOOK.name+' '+EXPO_HANDBOOK.version);return true;
}
function getExpoBadge(){return EXPO_BADGE}

/* ---------------- 现场核销 ---------------- */
function getExpoCheckinLogs(){return read(EXPO_CILOG_KEY)||[]}
function submitExpoCheckin(code){
  if(!requireLogin('现场核销'))return {ok:false,msg:'请先登录'};
  code=String(code||'').trim().toUpperCase();
  if(code.length<5)return {ok:false,msg:'请输入 5 位入场码或参展证号'};
  var logs=getExpoCheckinLogs(),hit=logs.filter(function(l){return l.code===code})[0];
  if(hit)return {ok:false,msg:'该凭证已于 '+hit.at+' 核销，请勿重复核销'};
  var r=getExpoVisitorReg(),type='未知凭证',name='—';
  if(r&&r.passCode===code){type='参观入场码';name=r.name;saveExpoVisitorReg({status:'checkedin',checkedInAt:expoNow()});try{localStorage.setItem(EXPO_CHECKIN_KEY,'1')}catch(e){}}
  else if(EXPO_BADGE.code===code){type='参展证签到码';name='第18届参展企业'}
  else if(code.indexOf('V2026')===0){type='参观登记编号';name=(r&&r.name)||'—'}
  else return {ok:false,msg:'未查询到该凭证，请核对后重试'};
  logs.unshift({code:code,type:type,name:name,at:expoNow()});write(EXPO_CILOG_KEY,logs);
  return {ok:true,msg:'核销成功：'+type+' · '+name,record:logs[0]};
}

/* ---------------- 往届报告 ---------------- */
var ARCHIVE_REPORTS=[
  {reportId:'RPT-EXPO-2025-17-v1.0',edition:17,year:2025,title:'第17届中国国际袜业博览会回顾报告单',cover:'../mai-APP/images/scene_01.jpg',dateText:'2025.10.18—10.20',venue:'大唐袜业城',publishedAt:'2025-10-22 10:30',cutoff:'2025-10-20 18:00',version:'v1.0',publishState:'已归档',summary:'围绕「数智袜业·链通全球」，汇聚 745 家展商与 11,203 名登记观众，展位售出率 96%。',stats:[{k:'展览面积',v:'4.6 万㎡'},{k:'展商',v:'745'},{k:'登记观众',v:'11,203'},{k:'到场',v:'9,120'},{k:'到场率',v:'81.4%'},{k:'展位售出率',v:'96%'},{k:'资料下载',v:'16,840'},{k:'现场成交',v:'3.82 亿元'},{k:'意向合作',v:'6.45 亿元'},{k:'签约项目',v:'128 个'},{k:'媒体曝光',v:'1,260 万次'},{k:'覆盖国家',v:'30+'}],sections:[{title:'展会概况',text:'主题「数智袜业·链通全球」，聚焦智能制造、功能材料与品牌出海。'},{title:'展位销售分析',text:'标准展位 1,024 个、豪华展位 512 个、光地展位 256 个，售出率 96%。'},{title:'参展商画像',text:'棉袜 38%、运动袜 22%、童袜 15%、功能袜 13%、其他 12%。'},{title:'观众画像与到场',text:'采购商 40%、经销商 25%、电商卖家 15%，到场率 81.4%。'},{title:'日程与活动回顾',text:'21 场议程，论坛、发布、对接与路演全部按计划开展。'},{title:'资料 TOP',text:'展商名录、展位平面图、产业白皮书下载量居前。'},{title:'成果与案例',text:'年度供货合作与智能袜机采购为重点案例。'},{title:'现场图文',text:'开幕式、展区人流、对接会与颁奖典礼影像留档。'},{title:'历届对比',text:'展商数与观众登记连续三届增长。'}],images:['../mai-APP/images/scene_01.jpg','../mai-APP/images/scene_02.jpg','../mai-APP/images/scene_08.jpg','../mai-APP/images/scene_03.jpg','../mai-APP/images/scene_05.jpg']},
  {reportId:'RPT-EXPO-2024-16-v1.0',edition:16,year:2024,title:'第16届中国国际袜业博览会回顾报告单',cover:'../mai-APP/images/scene_02.jpg',dateText:'2024.10.19—10.21',venue:'大唐袜业城',publishedAt:'2024-10-23 14:20',cutoff:'2024-10-21 18:00',version:'v1.0',publishState:'已归档',summary:'展商与观众规模稳步增长，跨境选品与品牌新品成为亮点。',stats:[{k:'展览面积',v:'4.5 万㎡'},{k:'展商',v:'698'},{k:'登记观众',v:'10,412'},{k:'到场',v:'8,640'},{k:'到场率',v:'83.0%'},{k:'展位售出率',v:'97%'},{k:'资料下载',v:'15,208'},{k:'现场成交',v:'3.41 亿元'},{k:'意向合作',v:'5.86 亿元'},{k:'签约项目',v:'116 个'},{k:'媒体曝光',v:'1,080 万次'},{k:'覆盖国家',v:'28'}],sections:[{title:'展会概况',text:'跨境选品与品牌新品成为本届亮点。'},{title:'展位销售分析',text:'展位售出率 97%，光地展位需求增长。'},{title:'参展商画像',text:'品牌展商占比提升，智能设备企业集中参展。'},{title:'观众画像与到场',text:'专业观众到场率 83.0%。'},{title:'日程与活动回顾',text:'论坛与对接会满意度创新高。'},{title:'资料 TOP',text:'展商名录与白皮书下载居前。'},{title:'成果与案例',text:'跨境渠道合作项目增加。'},{title:'现场图文',text:'展区与发布会影像留档。'},{title:'历届对比',text:'规模较第15届明显提升。'}],images:['../mai-APP/images/scene_02.jpg','../mai-APP/images/scene_05.jpg','../mai-APP/images/scene_08.jpg','../mai-APP/images/scene_11.jpg','../mai-APP/images/scene_14.jpg']},
  {reportId:'RPT-EXPO-2023-15-v1.0',edition:15,year:2023,title:'第15届中国国际袜业博览会回顾报告单',cover:'../mai-APP/images/scene_08.jpg',dateText:'2023.10.20—10.22',venue:'大唐袜业城',publishedAt:'2023-10-23 16:05',cutoff:'2023-10-22 18:00',version:'v1.0',publishState:'已归档',summary:'线下举办恢复，棉袜与运动袜仍是专业观众关注焦点。',stats:[{k:'展览面积',v:'4.2 万㎡'},{k:'展商',v:'612'},{k:'登记观众',v:'9,105'},{k:'到场',v:'7,320'},{k:'到场率',v:'80.4%'},{k:'展位售出率',v:'95%'},{k:'资料下载',v:'12,460'},{k:'现场成交',v:'2.96 亿元'},{k:'意向合作',v:'5.12 亿元'},{k:'签约项目',v:'102 个'},{k:'媒体曝光',v:'920 万次'},{k:'覆盖国家',v:'25'}],sections:[{title:'展会概况',text:'线下举办恢复，产业链上下游全面参与。'},{title:'展位销售分析',text:'展位售出率 95%。'},{title:'参展商画像',text:'棉袜与运动袜展商占比最高。'},{title:'观众画像与到场',text:'专业观众到场率 80.4%。'},{title:'日程与活动回顾',text:'重启线下论坛与供需对接。'},{title:'资料 TOP',text:'展位平面图下载居首。'},{title:'成果与案例',text:'国内渠道合作回暖。'},{title:'现场图文',text:'开幕与展区影像留档。'},{title:'历届对比',text:'为后续增长奠定基础。'}],images:['../mai-APP/images/scene_08.jpg','../mai-APP/images/scene_02.jpg','../mai-APP/images/scene_04.jpg','../mai-APP/images/scene_06.jpg','../mai-APP/images/scene_09.jpg']}
];
function getArchiveReports(){return ARCHIVE_REPORTS}
function getArchiveReport(id){return ARCHIVE_REPORTS.filter(function(r){return r.reportId===id})[0]||null}
function expoReportCardsHtml(currentId){
  return ARCHIVE_REPORTS.map(function(r){
    var href=currentId&&currentId===r.reportId?'#top':'expo-archive-report.html?reportId='+encodeURIComponent(r.reportId);
    var ex=r.stats.filter(function(s){return s.k==='展商'})[0];
    return '<a href="'+href+'" style="display:block;border:1px solid #E5E7EB;border-radius:10px;overflow:hidden"><img src="'+r.cover+'" style="width:100%;height:120px;object-fit:cover"><div style="padding:12px"><div style="font-weight:800;font-size:13px">'+r.title+'</div><div class="muted" style="font-size:11px;margin-top:6px">'+r.dateText+' · '+(ex?ex.v:'—')+' 展商 · '+r.publishState+'</div></div></a>'
  }).join('');
}
function getExpoDemoState(){try{return sessionStorage.getItem('expoDemoState')||'live'}catch(e){return 'live'}}
function setExpoDemoState(s){try{sessionStorage.setItem('expoDemoState',s)}catch(e){}expoToast(s==='ended'?'已切换至当届已结束演示态':'已切换至在展演示态')}

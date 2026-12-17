/* pc-user.js —— 买家端 PC · 消息 / 收藏 / 个人中心 / 我的活动 */
var PC_MSG_KEY='buyerPcMessages';
var PC_SUB_KEY='buyerPcMsgSubs';
var PC_FAV_KEY='buyerPcFavorites';

function defaultPcMessages(){
  return [
    {id:'M001',type:'order',title:'订单已发货',summary:'订单 DD202612080001 已发货，顺丰陆运，预计明日送达',time:'10分钟前',unread:true,link:'order-detail.html?id=DD202612080001'},
    {id:'M002',type:'order',title:'确认收货提醒',summary:'订单 DD202612050012 已送达 3 天，请尽快确认收货',time:'2小时前',unread:true,link:'orders.html?status=unreceived'},
    {id:'M003',type:'order',title:'询价已有新报价',summary:'有 2 位商户对「全棉船袜」询价提交了报价',time:'1小时前',unread:true,link:'inquiry-mypublish.html'},
    {id:'M004',type:'order',title:'拼单已成团',summary:'「竹纤维抗菌男袜」累计 330 双达成目标档 300 双，按目标档价锁档',time:'昨天 20:10',unread:false,link:'group-records.html'},
    {id:'M005',type:'order',title:'定制单待付尾款',summary:'定制单 CZ20261103002 已完工并通过质检，尾款待支付',time:'2天前',unread:true,link:'custom-demand-detail.html?id=CZ20261103002'},
    {id:'M006',type:'activity',title:'研学活动报名开启',summary:'大唐袜业研学之旅开放学校团体报名',time:'3天前',unread:false,link:'study-tour.html'},
    {id:'M007',type:'activity',title:'袜博会参观登记开放',summary:'第18届袜博会参观登记已开放，审核通过后生成入场码',time:'昨天 18:00',unread:true,link:'expo-visitor-apply.html'},
    {id:'M008',type:'notice',title:'平台交易规则调整公告',summary:'退货与纠纷处理规则优化，详见帮助中心',time:'5天前',unread:false,link:'help.html'},
    {id:'M009',type:'notice',title:'系统升级维护公告',summary:'平台将于凌晨 2:00–4:00 升级维护',time:'今天 11:00',unread:false,link:'help.html'},
    {id:'M010',type:'system',title:'实名认证提醒',summary:'实名认证信息用于询价发布与看报价，请保持有效',time:'3天前',unread:false,link:'buyer-realname.html'},
    {id:'M011',type:'system',title:'账户安全提醒',summary:'检测到新设备登录，如非本人操作请及时修改密码',time:'刚刚',unread:true,link:'help.html'}
  ];
}
function getPcMessages(){var v=read(PC_MSG_KEY);if(v&&v.length)return v;var d=defaultPcMessages();write(PC_MSG_KEY,d);return d}
function savePcMessages(v){write(PC_MSG_KEY,v)}
function unreadPcCount(){return getPcMessages().filter(function(m){return m.unread}).length}
function markPcMsgRead(id){var a=getPcMessages();a.forEach(function(m){if(m.id===id)m.unread=false});savePcMessages(a)}
function markAllPcRead(){var a=getPcMessages();a.forEach(function(m){m.unread=false});savePcMessages(a)}
function deletePcMessages(ids){var a=getPcMessages().filter(function(m){return ids.indexOf(m.id)<0});savePcMessages(a)}
function getPcMsgSubs(){return read(PC_SUB_KEY)||{system:true,order:true,activity:true,notice:true}}
function togglePcMsgSub(type){var s=getPcMsgSubs();s[type]=!s[type];write(PC_SUB_KEY,s);return s[type]}

function defaultPcFavorites(){
  return {
    product:[{id:'P001',name:'精梳棉商务男袜',price:'¥12.90',img:'../mai-APP/images/scene_02.jpg',url:'product-detail.html?id=P001',at:'2026-12-10'},{id:'P002',name:'竹纤维抗菌袜',price:'¥18.50',img:'../mai-APP/images/scene_05.jpg',url:'product-detail.html?id=P002',at:'2026-12-08'},{id:'P003',name:'儿童卡通棉袜 3 双装',price:'¥26.00',img:'../mai-APP/images/scene_06.jpg',url:'product-detail.html?id=P003',at:'2026-12-02'}],
    shop:[{id:'S001',name:'大唐精工袜业',desc:'主营棉袜 / 运动袜',url:'shop-detail.html?id=S001',at:'2026-12-09'},{id:'S002',name:'诸暨袜业集团',desc:'主营智能袜机与成品袜',url:'shop-detail.html?id=S002',at:'2026-12-01'}],
    video:[{id:'V001',name:'智能袜机生产线实拍',desc:'全自动化织袜与在线质检',url:'video.html?id=V001',at:'2026-12-11'},{id:'V002',name:'袜艺博物馆研学现场',desc:'工艺互动课堂与 VR 体验',url:'video.html?id=V002',at:'2026-12-04'}]
  };
}
function getPcFavorites(){var v=read(PC_FAV_KEY);if(v&&v.product&&v.shop&&v.video)return v;var d=defaultPcFavorites();write(PC_FAV_KEY,d);return d}
function savePcFavorites(v){write(PC_FAV_KEY,v)}
function togglePcFavorite(group,id){
  var f=getPcFavorites();if(!f[group])return false;
  var before=f[group].length;f[group]=f[group].filter(function(x){return x.id!==id});savePcFavorites(f);
  return f[group].length<before;
}
function pcFavCount(group){var f=getPcFavorites();return f[group]?f[group].length:0}

function getPcMyActivities(){
  var out=[];
  var studies=(typeof getStudySignups==='function'?getStudySignups():[]);
  studies.forEach(function(s){out.push({source:'研学',id:s.id,title:s.name,status:s.status,date:s.session,url:'study-my.html?id='+s.id})});
  var v=(typeof getExpoVisitorReg==='function'?getExpoVisitorReg():null);
  if(v){var vs=(typeof EXPO_VISITOR_STATUS!=='undefined'?EXPO_VISITOR_STATUS[v.status]:v.status);out.push({source:'袜博会',id:v.id,title:'第18届袜博会参观登记',status:vs,date:(v.dates||[]).join(' / '),url:'expo-visitor-apply.html'})}
  var b=(typeof getExpoBoothApply==='function'?getExpoBoothApply():null);
  if(b){var bs=(typeof EXPO_BOOTH_STATUS!=='undefined'?EXPO_BOOTH_STATUS[b.status]:b.status);out.push({source:'袜博会',id:b.id,title:'展位申请 · '+b.boothNo,status:bs,date:b.createdAt,url:'expo-booth-apply.html'})}
  return out;
}
function pcAuthLabel(){
  if(typeof isLogged==='function'&&isLogged()){
    var u=currentUser();return {logged:true,name:u.name||'采购商',phone:u.phone||'',realname:(typeof isCertified==='function'&&isCertified())?'已实名':'未实名'};
  }
  return {logged:false,name:'游客',phone:'',realname:'未认证'};
}

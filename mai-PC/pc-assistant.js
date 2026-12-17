/* pc-assistant.js —— 买家端 PC · AI 服务助手（规则路由 + 全局悬浮球） */
var AI_CARDS={
  goods:[{icon:'fas fa-shirt',name:'袜子市场',desc:'按品类、场景与价格筛选现货',url:'product-filter.html'},{icon:'fas fa-boxes-stacked',name:'原料市场',desc:'棉纱、包覆纱、氨纶等原料',url:'market-material.html'},{icon:'fas fa-video',name:'视频看货',desc:'看工厂与产品实拍视频',url:'video.html'}],
  market:[{icon:'fas fa-store',name:'大唐袜业城',desc:'线下市场与楼层导览',url:'market-socks.html'},{icon:'fas fa-landmark',name:'文旅研学',desc:'产业研学与参观路线',url:'study-tour.html'}],
  inquiry:[{icon:'fas fa-comments-dollar',name:'发布采购询价',desc:'发布需求，收商家报价',url:'inquiry.html'},{icon:'fas fa-pen-ruler',name:'个性定制',desc:'小批量个性定制',url:'custom-design.html'},{icon:'fas fa-industry',name:'企业批量定制',desc:'大货定制与打样',url:'bulk-custom.html'}],
  order:[{icon:'fas fa-clipboard-list',name:'我的订单',desc:'全部订单与状态筛选',url:'orders.html'},{icon:'fas fa-truck-fast',name:'待收货',desc:'查看在途与到货订单',url:'orders.html?status=unreceived'},{icon:'fas fa-file-invoice',name:'进货单',desc:'批量采购清单',url:'purchase-order.html'}],
  shop:[{icon:'fas fa-store',name:'商家入驻',desc:'线上开店申请',url:'merchant-open-shop.html'},{icon:'fas fa-circle-question',name:'入驻帮助',desc:'常见问题与流程说明',url:'help.html'}],
  policy:[{icon:'fas fa-file-lines',name:'政策兑现',desc:'政策标题、正文、附件与申请网址',url:'policy-service.html'},{icon:'fas fa-layer-group',name:'产业链服务',desc:'六类服务聚合',url:'industry-services.html'}],
  ip:[{icon:'fas fa-lightbulb',name:'知识产权',desc:'商标与专利咨询',url:'ip-service.html'},{icon:'fas fa-microscope',name:'技术共享',desc:'技术成果与需求对接',url:'tech-service.html'},{icon:'fas fa-handshake',name:'中介服务',desc:'信息留痕与对接',url:'agency-service.html'}],
  event:[{icon:'fas fa-graduation-cap',name:'研学文旅',desc:'路线、报名与签到',url:'study-tour.html'},{icon:'fas fa-trophy',name:'袜博会',desc:'日程、登记与资料',url:'expo.html'}],
  common:[{icon:'fas fa-house',name:'首页',desc:'回到平台首页',url:'index-PC-mai.html'},{icon:'fas fa-comments-dollar',name:'采购询价',desc:'发布需求收报价',url:'inquiry.html'},{icon:'fas fa-clipboard-list',name:'我的订单',desc:'查看订单进度',url:'orders.html'}]
};
var AI_INTENTS=[
  {key:'找货',level:'L2',words:['找货','货源','买袜','采购袜','哪里有袜','找厂','看货','男袜','女袜','棉袜','纯棉','船袜','袜子'],question:'你想在哪找货？',options:[{label:'线上市场',cards:'goods'},{label:'线下市场 / 市场导览',cards:'market'},{label:'视频看货',cards:['video']}]},
  {key:'询价定制',level:'L1',words:['询价','报价','定制','打样','大货','小批量','采购需求'],cards:'inquiry'},
  {key:'订单物流',level:'L1',words:['订单','物流','发货','收货','查单','快递','退款','售后'],cards:'order'},
  {key:'开店入驻',level:'L1',words:['开店','入驻','商家','店铺','申请线上'],cards:'shop'},
  {key:'政策补贴',level:'L1',words:['政策','补贴','兑现','申报','扶持'],cards:'policy'},
  {key:'知产技术',level:'L1',words:['知产','商标','专利','技术','成果','中介'],cards:'ip'},
  {key:'研会展会',level:'L1',words:['研学','展会','袜博会','参观','报名','活动'],cards:'event'}
];
var AI_KNOWLEDGE={
  '费用':{title:'平台怎么收费',answer:['平台浏览、找货与查看公开信息不收费。','询价、定制、报名等动作按各页面说明执行；支付类金额以订单页展示为准。','线下市场与展会服务以现场公示为准。'],links:['help.html','inquiry.html']},
  '发货':{title:'发货与物流',answer:['订单发货后可在「我的订单-待收货」查看物流信息。','定制单在生产完成并支付尾款后安排发货。','超过约定时间未发货可在订单页发起售后。'],links:['orders.html?status=unreceived','order-detail.html']},
  '发票':{title:'发票说明',answer:['平台原型不模拟开票，正式发票按订单页与商家约定执行。','如需开票信息登记，请在订单详情查看入口。'],links:['order-detail.html','help.html']},
  '资质':{title:'入驻资质',answer:['企业需营业执照与统一社会信用代码；品牌店需商标证或授权书。','个人需身份证正反面与实名信息。','主营品类至少选 1 项，关联线下档口只读识别不阻断。'],links:['merchant-open-shop.html','help.html']},
  '补贴':{title:'补贴申报',answer:['政策兑现页仅展示标题、正文、附件与申请网址。','是否可申报以政策正文与外部申请网址为准。'],links:['policy-service.html']},
  '退换':{title:'退换货',answer:['订单售后入口在订单详情；拼单失败或取消会原路退款。','定制类退换以合同约定与商户沟通结果为准。'],links:['orders.html?status=aftersale','help.html']}
};
AI_KNOWLEDGE['收费']=AI_KNOWLEDGE['费用'];
AI_KNOWLEDGE['价格']=AI_KNOWLEDGE['费用'];
AI_KNOWLEDGE['多少钱']=AI_KNOWLEDGE['费用'];
var AI_LAST_OPTIONS=[];

function aiToast(msg){
  var old=document.getElementById('aiToast');if(old&&old.parentNode)old.parentNode.removeChild(old);
  var box=document.createElement('div');box.id='aiToast';
  box.style.cssText='position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:9999;background:#1A1A2E;color:#fff;padding:10px 20px;border-radius:8px;font-size:13px';
  box.textContent=msg;document.body.appendChild(box);
  setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box)},2200);
}
function aiResolveCards(ref){
  if(typeof ref==='string')return AI_CARDS[ref]||AI_CARDS.common;
  return (ref||[]).map(function(url){
    if(url==='video.html')return {icon:'fas fa-video',name:'视频看货',desc:'看工厂与产品实拍视频',url:url};
    return {icon:'fas fa-arrow-up-right-from-square',name:url.replace(/\.html.*/,''),desc:'点击进入对应功能',url:url};
  });
}
function aiScore(text){
  var best=null,score=0;
  AI_INTENTS.forEach(function(it){
    var s=0;it.words.forEach(function(w){if(text.indexOf(w)>=0)s+=w.length});
    if(s>score){score=s;best=it}
  });
  return score>=2?best:null;
}
function aiKnowledge(text){
  for(var k in AI_KNOWLEDGE){if(text.indexOf(k)>=0){var o=AI_KNOWLEDGE[k];return {kind:'L3',text:o.title,knowledge:o,links:o.links.map(function(u){return {url:u,name:u.indexOf('order')>=0?'查看订单':u.indexOf('policy')>=0?'去政策页':u.indexOf('join')>=0?'去入驻':'查看帮助'}})}}}
  return null;
}
function aiReply(text){
  text=String(text||'').trim();
  if(!text)return {kind:'empty',text:'说点什么吧'};
  var intent=aiScore(text);
  if(intent){
    if(intent.level==='L2'){AI_LAST_OPTIONS=intent.options;return {kind:'L2',text:intent.question,options:intent.options.map(function(o){return o.label})}}
    return {kind:'L1',text:'已找到「'+intent.key+'」相关功能：',cards:aiResolveCards(intent.cards)};
  }
  var k=aiKnowledge(text);if(k)return k;
  AI_LAST_OPTIONS=[];
  return {kind:'L4',text:'这个问题我还没学会，你可以先试试这些常用入口：',cards:AI_CARDS.common,phone:'0575-8888xxxx'};
}
function aiOptionReply(i){
  var o=AI_LAST_OPTIONS[i];if(!o)return aiReply('');
  return {kind:'L1',text:'已为你匹配「'+o.label+'」相关入口：',cards:aiResolveCards(o.cards)};
}
function aiHumanReply(){
  return {kind:'human',text:'人工服务（原型占位）：电话 0575-8888xxxx，服务时间周一至周六 9:00–18:00。',links:[{url:'complaint.html',name:'去投诉建议'}]};
}
function initAiFab(){
  if(document.getElementById('aiFab'))return;
  var btn=document.createElement('a');btn.id='aiFab';btn.href='ai-assistant.html';btn.title='AI 服务助手';
  btn.style.cssText='position:fixed;right:28px;bottom:28px;z-index:900;width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#FF4D2D,#FF2D78);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(255,77,45,.35);font-size:22px;text-decoration:none';
  btn.innerHTML='<i class="fas fa-robot"></i>';document.body.appendChild(btn);
}

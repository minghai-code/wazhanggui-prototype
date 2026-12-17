/* 袜掌柜 AI 助手 · 引导数据（与移动端 mai-APP/ai-assistant.html 同源 1:1）
 * 供 PC 版 ai-assistant.html 使用。数据原样移植，保持移动端模拟引导内容一致。 */

var CARDS={
  'market-socks.html':{n:'袜子市场',d:'按品类 / 价格 / 起批量筛选，可直接询价',i:'fa-socks',g:'linear-gradient(135deg,#FF6B35,#FF4D2D)'},
  'market-material.html':{n:'原料市场',d:'棉纱、氨纶包覆纱、辅料一站找齐',i:'fa-spool',g:'linear-gradient(135deg,#FBBF24,#F59E0B)'},
  'video.html':{n:'视频看货',d:'看厂看产线，视频里直接点商品下单',i:'fa-video',g:'linear-gradient(135deg,#38BDF8,#3B82F6)'},
  'product-filter.html':{n:'商品筛选',d:'多条件组合筛选，快速缩小范围',i:'fa-sliders',g:'linear-gradient(135deg,#A78BFA,#7C3AED)'},
  'search.html':{n:'搜索',d:'搜商品 / 店铺 / 资讯',i:'fa-magnifying-glass',g:'linear-gradient(135deg,#94A3B8,#64748B)'},
  'inquiry-publish.html':{n:'发布采购需求',d:'写清需求，让工厂来报价',i:'fa-file-pen',g:'linear-gradient(135deg,#FF6B35,#FF2D78)'},
  'inquiry.html':{n:'采购询价',d:'看我的发布与他人公开需求',i:'fa-comments-dollar',g:'linear-gradient(135deg,#F97316,#EA580C)'},
  'custom-design.html':{n:'个性定制',d:'图案 / 花型 / 包装定制',i:'fa-palette',g:'linear-gradient(135deg,#C084FC,#7C3AED)'},
  'bulk-custom.html':{n:'大宗定制',d:'批量来样定制，走线下核价',i:'fa-boxes-stacked',g:'linear-gradient(135deg,#6366F1,#4338CA)'},
  'orders.html':{n:'我的订单',d:'全部订单与状态跟踪',i:'fa-receipt',g:'linear-gradient(135deg,#FF6B35,#FF4D2D)'},
  'purchase-records.html':{n:'采购记录',d:'历史采购明细与复购',i:'fa-clock-rotate-left',g:'linear-gradient(135deg,#34D399,#10B981)'},
  'orders.html?tab=receipt':{n:'物流跟踪',d:'在「待收货」里看发货与物流轨迹',i:'fa-truck-fast',g:'linear-gradient(135deg,#38BDF8,#0EA5E9)'},
  'purchase-order.html':{n:'进货单',d:'已选商品，去结算',i:'fa-clipboard-list',g:'linear-gradient(135deg,#FBBF24,#F59E0B)'},
  'merchant-open-shop.html':{n:'申请线上开店',d:'开通店铺、填主营品类',i:'fa-shop',g:'linear-gradient(135deg,#FB7185,#EC4899)'},
  'membership.html':{n:'会员权益',d:'看会员等级与专属服务',i:'fa-crown',g:'linear-gradient(135deg,#FBBF24,#F59E0B)'},
  'policy-service.html':{n:'政策兑现',d:'产业政策、补贴申报入口',i:'fa-file-shield',g:'linear-gradient(135deg,#34D399,#059669)'},
  'ip-service.html':{n:'知识产权',d:'商标 / 专利服务与申报',i:'fa-certificate',g:'linear-gradient(135deg,#818CF8,#4F46E5)'},
  'tech-service.html':{n:'技术共享',d:'技术需求发布与成果对接',i:'fa-flask',g:'linear-gradient(135deg,#2DD4BF,#0D9488)'},
  'agency-service.html':{n:'中介服务',d:'检测、认证、代运营等服务机构',i:'fa-handshake',g:'linear-gradient(135deg,#F472B6,#DB2777)'},
  'study-tour.html':{n:'文旅研学',d:'袜艺研学、工业旅游线路',i:'fa-route',g:'linear-gradient(135deg,#38BDF8,#6366F1)'},
  'expo.html':{n:'袜博会',d:'展位申请、参观登记、资料下载',i:'fa-flag',g:'linear-gradient(135deg,#FF4D2D,#FF2D78)'},
  'complaint.html':{n:'投诉建议',d:'对平台或商户提意见',i:'fa-comment-dots',g:'linear-gradient(135deg,#94A3B8,#475569)'}
};

var INTENTS=[
  {id:'find',label:'找货',keys:['找货','找袜子','找棉纱','找供应商','找厂家','找工厂','源头','批发','进货','拿货','买袜子','采购袜子','想找','找个','有没有','男袜','女袜','婴童袜','运动袜','棉袜','丝袜','袜子'],clarify:[{q:'想在哪找货？',opts:[{t:'线上市场',cards:['market-socks.html','market-material.html']},{t:'大唐袜业城（线下）',cards:['market-socks.html','market-map.html']},{t:'看视频找厂',cards:['video.html']}]}]},
  {id:'inquiry',label:'采购询价 / 定制',keys:['询价','报价','定制','打样','贴牌','来样','加工','代工'],cards:['inquiry-publish.html','custom-design.html','bulk-custom.html']},
  {id:'order',label:'订单 / 物流',keys:['订单','查单','物流','发货','快递','收货','退货','退款','售后'],cards:['orders.html','orders.html?tab=receipt','purchase-records.html']},
  {id:'open',label:'开店 / 入驻',keys:['开店','入驻','开店铺','上线','卖货','商户','营业资质'],cards:['merchant-open-shop.html']},
  {id:'policy',label:'政策 / 补贴',keys:['政策','补贴','申报','兑现','奖励','扶持'],cards:['policy-service.html']},
  {id:'ip',label:'知产 / 技术',keys:['商标','专利','知识产权','技术','研发','成果','检测','认证'],cards:['ip-service.html','tech-service.html','agency-service.html']},
  {id:'tour',label:'研学 / 展会',keys:['研学','旅游','参观','袜博会','展会','展位','活动'],cards:['study-tour.html','expo.html']}
];

var KB_ITEMS=[
  {keys:['收费','费用','多少钱','服务费','佣金','免费','会员费'],t:'平台怎么收费',a:'买家侧浏览、询价、下单不收费；会员权益按等级购买。\n商户侧按店铺服务协议收费（入驻时可见明细），平台不额外抽佣。',cards:['membership.html','merchant-open-shop.html']},
  {keys:['多久发货','发货时间','几天到','时效','发货','多久到'],t:'下单后多久发货',a:'发货时间以商品页标注的商户承诺为准，平台不统一承诺时效；\n定制类以商户报价与订单里约定的交期为准，可在「我的订单」查看每单的约定发货时间。',cards:['orders.html']},
  {keys:['发票','开票','专票','普票'],t:'怎么开发票',a:'下单时在结算页填写开票信息；\n已完成订单可在「我的订单 → 订单详情」补开，电子普票 1 个工作日、专票 3 个工作日。',cards:['orders.html']},
  {keys:['入驻要求','什么资质','营业执照','需要什么材料','入驻条件'],t:'入驻需要什么资质',a:'需要：营业执照、法人身份证、银行账户信息；\n经营品牌需商标注册证或授权书。有线下档口的商户可由系统自动识别档口。',cards:['merchant-open-shop.html']},
  {keys:['怎么申请补贴','补贴条件','申报流程','政策怎么用','申请补贴','补贴申请'],t:'补贴申报流程',a:'① 在「政策兑现」看可申报政策与截止时间；\n② 按政策要求准备材料并在线提交；\n③ 平台初审 → 主管部门复审 → 公示 → 拨付。',cards:['policy-service.html']},
  {keys:['怎么退','退货规则','七天','无理由'],t:'退换货规则',a:'现货商品支持 7 天无理由退换（不影响二次销售）；\n定制、剪裁、贴身类商品不支持无理由退换，质量问题由商户承担。',cards:['orders.html','complaint.html']},
  {keys:[],t:'',a:'这个问题我还没学会。可以换个说法，或者直接点下面最常用的入口；\n需要人工的话点右上角「人工」。',cards:['market-socks.html','orders.html','merchant-open-shop.html']}
];

var welcome='你好，我是袜掌柜小助手。\n告诉我你想做什么，我直接带你到对应功能；问流程、政策、费用这类问题，我可以直接答。';
var quickAsk=['我想找纯棉男袜','查一下我的订单','我想开店入驻','平台怎么收费'];

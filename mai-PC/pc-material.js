var MATERIAL_KEY='buyerMaterialGroups';
var MATERIAL_CATS=['纱线','氨纶','棉纱','辅料','包装','染化料'];
var MATERIAL_MERCHANTS=[
 {id:'M001',name:'诸暨纱线直营',cats:['纱线','氨纶'],status:'正常经营',years:12,rating:'4.8',area:'大唐',img:'../mai-APP/images/scene_03.jpg'},
 {id:'M002',name:'鑫源氨纶商行',cats:['氨纶','辅料'],status:'正常经营',years:9,rating:'4.6',area:'诸暨',img:'../mai-APP/images/scene_05.jpg'},
 {id:'M003',name:'华隆染化',cats:['染化料'],status:'停业',years:15,rating:'4.2',area:'绍兴',img:'../mai-APP/images/scene_06.jpg'},
 {id:'M004',name:'宏达包装材料',cats:['包装','辅料'],status:'正常经营',years:7,rating:'4.7',area:'大唐',img:'../mai-APP/images/scene_02.jpg'},
 {id:'M005',name:'双品类贸易',cats:['棉纱','男袜'],status:'正常经营',years:6,rating:'4.5',area:'义乌',img:'../mai-APP/images/scene_01.jpg'}
];
var MATERIAL_PRODUCTS=[
 {id:'MP001',name:'精梳棉纱 40支',cat:'纱线',spec:'40支 / 精梳',price:'28,500',unit:'元/吨',shop:'M001',shopName:'诸暨纱线直营',area:'大唐',img:'../mai-APP/images/scene_03.jpg'},
 {id:'MP002',name:'高弹氨纶丝 40D',cat:'氨纶',spec:'40D / 高弹',price:'36,800',unit:'元/吨',shop:'M002',shopName:'鑫源氨纶商行',area:'诸暨',img:'../mai-APP/images/scene_05.jpg'},
 {id:'MP003',name:'牛皮纸包装盒',cat:'包装',spec:'100只/箱',price:'680',unit:'元/箱',shop:'M004',shopName:'宏达包装材料',area:'大唐',img:'../mai-APP/images/scene_02.jpg'},
 {id:'MP004',name:'环保染化料套装',cat:'染化料',spec:'25kg/桶',price:'2,450',unit:'元/桶',shop:'M003',shopName:'华隆染化',area:'绍兴',img:'../mai-APP/images/scene_06.jpg'},
 {id:'MP005',name:'纯棉纱 32支',cat:'棉纱',spec:'32支 / 本白',price:'24,600',unit:'元/吨',shop:'M005',shopName:'双品类贸易',area:'义乌',img:'../mai-APP/images/scene_01.jpg'}
];
function normalMerchants(){return MATERIAL_MERCHANTS.filter(function(m){return m.status==='正常经营'})}
function merchant(id){return MATERIAL_MERCHANTS.filter(function(m){return m.id===id})[0]}
function materialProducts(cat){return MATERIAL_PRODUCTS.filter(function(p){return !cat||cat==='全部'||p.cat===cat}).filter(function(p){var m=merchant(p.shop);return m&&m.status==='正常经营'})}
function getMaterialGroups(){var v=read(MATERIAL_KEY);if(v&&v.length)return v;return [
 {id:'MG202612010001',name:'精梳棉纱 40支 大宗集采',shop:'M001',shopName:'诸暨纱线直营',targetTon:200,cumTon:140,price:'28,200',status:'进行中',createdAt:'2026-12-01 11:20'},
 {id:'MG202611280006',name:'高弹氨纶丝 40D 集采',shop:'M002',shopName:'鑫源氨纶商行',targetTon:100,cumTon:100,price:'36,500',status:'已成团',createdAt:'2026-11-28 16:40'}
]}
function setMaterialGroups(v){write(MATERIAL_KEY,v)}
function getMaterialGroup(id){return getMaterialGroups().filter(function(g){return g.id===id})[0]}
function validTon(v){var n=Number(v);return n>=5&&n<=500&&n%5===0}
function makeMaterialNo(){var d=new Date();return 'MG'+''+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+String(Math.floor(Math.random()*9000)+1000)}
function createMaterialGroup(data){
  var gs=getMaterialGroups(),g={id:makeMaterialNo(),name:data.name,shop:data.shop,shopName:data.shopName,targetTon:Number(data.ton),cumTon:0,price:data.price,status:'进行中',createdAt:new Date().toLocaleString('zh-CN')};
  setMaterialGroups([g].concat(gs));return g;
}
function joinMaterialGroup(id){
  if(!requireLogin('参与集采'))return;
  var gs=getMaterialGroups(),g=gs.filter(function(x){return x.id===id})[0];
  if(!g||g.status!=='进行中')return;
  g.cumTon+=5;if(g.cumTon>=g.targetTon)g.status='已成团';
  setMaterialGroups(gs);location.reload();
}

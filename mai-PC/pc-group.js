var GROUP_KEY='buyerGroups';
function getGroups(){var v=read(GROUP_KEY);if(v&&v.length)return v;return [
 {id:'GB202612010001',name:'精梳棉商务男袜 四季透气',shop:'诸暨袜业直营店',targetQty:1000,cum:760,price:'3.20',status:'进行中',role:'参与',createdAt:'2026-12-01 10:30'},
 {id:'GB202611280006',name:'竹纤维隐形船袜 防滑款',shop:'杭州酷袜商贸',targetQty:800,cum:800,price:'1.65',status:'已成团',role:'发起',createdAt:'2026-11-28 14:20'},
 {id:'GB202611200009',name:'儿童卡通动物袜 纯棉',shop:'广东劲步体育',targetQty:1500,cum:420,price:'4.80',status:'已失效',role:'参与',createdAt:'2026-11-20 09:15'}
]}
function setGroups(v){write(GROUP_KEY,v)}
function getGroup(id){return getGroups().filter(function(g){return g.id===id})[0]}
function joinGroup(id){
  if(!requireLogin('参团'))return;
  var gs=getGroups(),g=gs.filter(function(x){return x.id===id})[0];
  if(!g||g.status!=='进行中')return;
  g.cum+=100;
  if(g.cum>=g.targetQty)g.status='已成团';
  setGroups(gs);location.reload();
}
function myGroups(){return getGroups().filter(function(g){return g.role==='发起'||g.role==='参与'})}

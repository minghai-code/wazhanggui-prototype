var DEMAND_KEY='buyerDemands', QUOTE_KEY='buyerQuotes', CUSTOM_KEY='buyerCustoms';
var DEMAND_STATUS=['报价中','已成交','已截止','已取消'];
var CUSTOM_STATUS=['报价中','已选标','已成交','已关闭'];
function getDemands(){var v=read(DEMAND_KEY);if(v&&v.length)return v;return [
 {no:'QJ202612010001',name:'男士精梳棉商务袜 透气防臭',cat:'男袜',qty:'1000双',price:'3.5',lead:'7天',sample:'需定制样品',mode:'公开',status:'报价中',createdAt:'2026-12-01 10:20',desc:'要求透气防臭，提供检测报告'},
 {no:'QJ202611280006',name:'女士竹纤维隐形船袜',cat:'女袜',qty:'500双',price:'1.8',lead:'5天',sample:'不需样品',mode:'公开',status:'已成交',createdAt:'2026-11-28 15:40',desc:'防滑不掉跟，颜色以黑色为主'}
]}
function setDemands(v){write(DEMAND_KEY,v)}
function getDemand(no){return getDemands().filter(function(d){return d.no===no})[0]}
function getQuotes(){var v=read(QUOTE_KEY);if(v&&v.length)return v;return [
 {id:'Q001',demandNo:'QJ202612010001',shop:'诸暨袜业直营店',unitPrice:'3.20',qty:'1000双',lead:'6天',freight:'含运费',sample:'免费样品',rating:4.8,note:'可提供检测报告',status:'待确认'},
 {id:'Q002',demandNo:'QJ202612010001',shop:'杭州酷袜商贸',unitPrice:'3.35',qty:'1200双',lead:'5天',freight:'到付',sample:'收费样品 ¥50',rating:4.6,note:'支持加急',status:'待确认'},
 {id:'Q003',demandNo:'QJ202611280006',shop:'广东劲步体育',unitPrice:'1.65',qty:'600双',lead:'7天',freight:'含运费',sample:'不需样品',rating:4.7,note:'颜色可定制',status:'中选'}
]}
function setQuotes(v){write(QUOTE_KEY,v)}
function quotesOf(no){
  var qs=getQuotes(),list=qs.filter(function(q){return q.demandNo===no});
  if(list.length)return list;
  var maker=[['诸暨袜业直营店','3.20','1000双','6天','含运费','免费样品',4.8,'可提供检测报告'],['杭州酷袜商贸','3.35','1200双','5天','到付','收费样品 ¥50',4.6,'支持加急']];
  list=maker.map(function(m,i){return {id:makeNo('Q')+i,demandNo:no,shop:m[0],unitPrice:m[1],qty:m[2],lead:m[3],freight:m[4],sample:m[5],rating:m[6],note:m[7],status:'待确认'}});
  setQuotes(list.concat(qs));
  return list;
}
function getCustoms(){var v=read(CUSTOM_KEY);if(v&&v.length)return v;return [
 {no:'CP202612010002',name:'联名款运动袜',style:'运动风',mat:'锦纶',height:'中筒',qty:'2000双',lead:'12天',pack:'独立包装',sample:'收费可抵大货',status:'报价中',createdAt:'2026-12-01 14:10'}
]}
function setCustoms(v){write(CUSTOM_KEY,v)}
function getCustom(no){return getCustoms().filter(function(c){return c.no===no})[0]}
function makeNo(prefix){var d=new Date();return prefix+''+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+String(Math.floor(Math.random()*9000)+1000)}
function selectQuote(demandNo,quoteId){
  if(!requireReal('inquiry-mypublish'))return;
  var ds=getDemands(),d=ds.filter(function(x){return x.no===demandNo})[0];
  var qs=getQuotes(),q=qs.filter(function(x){return x.id===quoteId})[0];
  if(!d||!q)return;
  d.status='已成交';setDemands(ds);
  qs.forEach(function(x){if(x.demandNo===demandNo)x.status=x.id===quoteId?'中选':'未中选'});setQuotes(qs);
  var orders=getOrders(),seed=!read(ORDER_KEY),amount=Number(q.unitPrice)*parseInt(d.qty||'100',10);
  var order={id:makeNo('QJ'),type:'inquiry',status:'待付款',amount:amount.toFixed(2),createdAt:new Date().toLocaleString('zh-CN'),items:1,demandNo:demandNo,shop:q.shop};
  setOrders(seed?[order]:[order].concat(orders));
  location.href='orders.html?status=all';
}

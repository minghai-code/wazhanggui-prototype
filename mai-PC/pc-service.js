var SERVICE_KEY='buyerServiceRecords';
function getServiceRecords(){var v=read(SERVICE_KEY);if(v&&v.length)return v;return [
 {id:'DJ202612010001',type:'投递',title:'袜机操作工',target:'诸暨袜业集团',status:'待查看',createdAt:'2026-12-01 10:30'},
 {id:'DOCK202611280006',type:'对接',title:'智能袜机节能改造',target:'技术成果 T003',status:'待反馈',createdAt:'2026-11-28 15:40'}
]}
function setServiceRecords(v){write(SERVICE_KEY,v)}
function addServiceRecord(type,title,target){
  var rs=getServiceRecords(),id=(type==='投递'?'DJ':'DOCK')+''+new Date().getTime().toString().slice(-10);
  var r={id:id,type:type,title:title,target:target,status:type==='投递'?'待查看':'待反馈',createdAt:new Date().toLocaleString('zh-CN')};
  setServiceRecords([r].concat(rs));return r;
}
function withdrawRecord(id){
  var rs=getServiceRecords(),r=rs.filter(function(x){return x.id===id})[0];
  if(r&&r.type==='投递'&&(r.status==='待查看'||r.status==='已查看')){r.status='已撤回';setServiceRecords(rs)}
}
function serviceAction(type,title,target){
  if(!requireLogin(type==='投递'?'投递简历':'申请对接'))return;
  addServiceRecord(type,title,target);
  location.href='industry-services.html?done='+encodeURIComponent(type);
}

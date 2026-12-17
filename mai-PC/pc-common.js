var AUTH_KEY='buyerAuth', REAL_KEY='buyerRealNameAuth', CART_KEY='buyerCart', ORDER_KEY='buyerOrders';
function read(key){try{return JSON.parse(localStorage.getItem(key)||'null')}catch(e){return null}}
function write(key,v){try{localStorage.setItem(key,JSON.stringify(v))}catch(e){}}
function isLogged(){var a=read(AUTH_KEY);return !!a&&a.status==='logged-in'}
function isCertified(){var a=read(REAL_KEY);return !!a&&a.status==='已认证'}
function currentUser(){return read(AUTH_KEY)||{status:'logged-out',name:'游客',phone:''}}
function requireLogin(action){
  if(isLogged())return true;
  var back=location.pathname.split('/').pop()+location.search;
  location.href='login.html?redirect='+encodeURIComponent(back)+(action?'&action='+encodeURIComponent(action):'');
  return false;
}
function requireReal(from){
  if(isLogged()&&isCertified())return true;
  location.href=isLogged()?('buyer-realname.html?from='+encodeURIComponent(from||'')):('login.html?redirect='+encodeURIComponent('buyer-realname.html?from='+encodeURIComponent(from||'')));
  return false;
}
function maskId(v){v=String(v||'');return v.length>=8?v.slice(0,4)+'**********'+v.slice(-4):v}
function maskPhone(v){v=String(v||'');return v.length===11?v.slice(0,3)+'****'+v.slice(7):v}
function money(n){return '¥'+Number(n||0).toFixed(2)}
function getCart(){return read(CART_KEY)||[]}
function setCart(v){write(CART_KEY,v)}
function getOrders(){var o=read(ORDER_KEY);if(o&&o.length)return o;return [
  {id:'DD202612080001',type:'normal',status:'待收货',amount:'1,286.00',createdAt:'2026-12-06 10:22',items:2},
  {id:'DD202612050012',type:'normal',status:'已完成',amount:'860.00',createdAt:'2026-12-05 15:40',items:1}
]}
function setOrders(v){write(ORDER_KEY,v)}
function getParam(k){var m=location.search.match(new RegExp('[?&]'+k+'=([^&]+)'));return m?decodeURIComponent(m[1]):''}
function syncTopAuth(){
  var a=currentUser();
  document.querySelectorAll('[data-auth-name]').forEach(function(e){e.textContent=isLogged()?a.name:'登录/注册'});
  var l=document.querySelector('[data-login-link]');if(l)l.href=isLogged()?'#':'login.html';
  var r=document.querySelector('[data-register-link]');if(r&&isLogged())r.style.display='none';
}
document.addEventListener('DOMContentLoaded',syncTopAuth);

/* 全局 AI 服务助手悬浮入口（PC）：动态注入，避免在 ai-assistant 页重复 */
(function(){
  if(/ai-assistant\.html/.test(location.pathname))return;
  if(document.getElementById('__aiFabPcLoader'))return;
  var s=document.createElement('script');s.id='__aiFabPcLoader';s.src='../shared/ai-fab-pc.js';
  (document.head||document.body).appendChild(s);
})();

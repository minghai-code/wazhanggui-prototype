/* pc-join.js —— 买家端 PC · 商家入驻（字段与 App F14 同源） */
var PENDING_KEY='shopApplyPending', STATUS_KEY='shopApplyStatus', DATA_KEY='shopApplyData';
var JOIN_CATS=['袜品','原料纱线','袜机设备','设计包装','其他'];

function joinPad(n,len){var s=String(n||0);while(s.length<len)s='0'+s;return s}
function joinDate(){var d=new Date();return ''+d.getFullYear()+joinPad(d.getMonth()+1,2)+joinPad(d.getDate(),2)}
function joinNow(){var d=new Date();return joinDate()+' '+joinPad(d.getHours(),2)+':'+joinPad(d.getMinutes(),2)}
function joinVal(id){var e=document.getElementById(id);return e?String(e.value||'').trim():''}
function joinToast(msg){
  var old=document.getElementById('joinToast');if(old&&old.parentNode)old.parentNode.removeChild(old);
  var box=document.createElement('div');box.id='joinToast';
  box.style.cssText='position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:9999;background:#1A1A2E;color:#fff;padding:12px 22px;border-radius:8px;font-size:13px;box-shadow:0 8px 30px rgba(0,0,0,.2)';
  box.textContent=msg;document.body.appendChild(box);
  setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box)},2600);
}
function showJoinFile(input,labelId){
  var name=input&&input.files&&input.files[0]?input.files[0].name:'未选择';
  var el=document.getElementById(labelId);if(el)el.textContent=name;
}
function initJoinState(){
  ['mShopApplyPending','shShopApplyPending','shShopApplyStatus','shShopApplyData','sh_store_apply'].forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});
  return {status:getJoinStatus(),data:getJoinData(),pending:getJoinPending()};
}
function getJoinPending(){try{return localStorage.getItem(PENDING_KEY)||''}catch(e){return ''}}
function getJoinStatus(){try{return localStorage.getItem(STATUS_KEY)||''}catch(e){return ''}}
function getJoinData(){try{return JSON.parse(localStorage.getItem(DATA_KEY)||'null')}catch(e){return null}}
function saveJoinData(d){try{localStorage.setItem(DATA_KEY,JSON.stringify(d))}catch(e){}}
function setJoinStatus(s){try{localStorage.setItem(STATUS_KEY,s)}catch(e){}}
function clearJoinPending(){try{localStorage.removeItem(PENDING_KEY)}catch(e){}}
function clearJoinAll(){clearJoinPending();try{localStorage.removeItem(STATUS_KEY);localStorage.removeItem(DATA_KEY)}catch(e){}}
function joinStatusTag(s){var m={pending:'待审核',reject:'已驳回',done:'已完成'};return '<span class="tag '+(s==='done'?'tag-green':s==='reject'?'tag-red':'tag-blue')+'">'+(m[s]||'未提交')+'</span>'}

function validIdno(v){return /^\d{17}[\dXx]$/.test(String(v||''))}
function deriveGender(idno){var s=String(idno||'');if(!validIdno(s))return '';return Number(s.charAt(16))%2?'男':'女'}
function maskJoinId(v){var s=String(v||'');return s.length>=8?s.slice(0,4)+'**********'+s.slice(-4):s}
function joinHasFile(id){var e=document.getElementById(id);return !!(e&&e.files&&e.files.length)}
function makeApplyNo(type){return (type==='个人'?'KD':'SH')+joinDate()+joinPad((getJoinData()?2:1),3)}
function makeShopNo(){return 'S'+joinDate()+joinPad(1,4)}

function validateIdentity(type,step,D){
  if(type==='个人'&&step===1){
    if(!D.name)return {ok:false,msg:'请输入姓名',id:'f_name'};
    if(!validIdno(D.idno))return {ok:false,msg:'请输入正确的 18 位身份证号',id:'f_idno'};
    if(!joinHasFile('f_idFront')&&!D.idFront)return {ok:false,msg:'请上传身份证人像面',id:'f_idFront'};
    if(!joinHasFile('f_idBack')&&!D.idBack)return {ok:false,msg:'请上传身份证国徽面',id:'f_idBack'};
  }
  if(type==='企业'&&step===1){
    if(!joinHasFile('f_bizLicense')&&!D.bizLicense)return {ok:false,msg:'请上传工商营业执照',id:'f_bizLicense'};
    var need=['companyName','creditCode','scope','regAddr','detailAddr','period'];
    for(var i=0;i<need.length;i++)if(!D[need[i]])return {ok:false,msg:'营业执照识别项与必填项不能为空',id:'f_'+need[i]};
    if(String(D.creditCode).length>18)return {ok:false,msg:'统一社会信用代码不得超过 18 位',id:'f_creditCode'};
  }
  if(type==='企业'&&step===2){
    if(!D.legalName)return {ok:false,msg:'请输入法定代表人姓名',id:'f_legalName'};
    if(!validIdno(D.legalIdno))return {ok:false,msg:'请输入正确的 18 位身份证号',id:'f_legalIdno'};
    if(!joinHasFile('f_legalFront')&&!D.legalFront)return {ok:false,msg:'请上传法人身份证人像面',id:'f_legalFront'};
    if(!joinHasFile('f_legalBack')&&!D.legalBack)return {ok:false,msg:'请上传法人身份证国徽面',id:'f_legalBack'};
  }
  return {ok:true,msg:'',id:''};
}
function validateBusiness(D,type){
  var base=['contact','merchantName','servicePhone','busiAddr','busiDetail','storeName','storePhone'];
  for(var i=0;i<base.length;i++)if(!D[base[i]])return {ok:false,msg:'请填写完整经营信息',id:'f_'+base[i]};
  if(!/^1\d{10}$/.test(D.phone||''))return {ok:false,msg:'请输入正确的 11 位手机号',id:'f_phone'};
  if(type==='企业'&&(!joinHasFile('f_storeLogo')&&!D.storeLogo))return {ok:false,msg:'企业店铺需上传门店 Logo',id:'f_storeLogo'};
  if(!D.cats||!D.cats.length)return {ok:false,msg:'请至少选择一个主营品类',id:'catsBox'};
  if(!D.shopType)return {ok:false,msg:'请选择店铺类型',id:'f_shopType'};
  if(D.shopType==='品牌店铺'){
    if((!joinHasFile('f_brandCert')&&!D.brandCert)||!D.brandNo||!D.brandExpire)return {ok:false,msg:'品牌店铺需上传有效商标注册证或品牌授权书',id:'f_brandCert'};
  }
  if(!D.agree)return {ok:false,msg:'请阅读并同意线上开店协议与隐私政策',id:'f_agree'};
  return {ok:true,msg:'',id:''};
}
function validateJoinStep(type,step,D){
  if(type==='个人'&&step===1)return validateIdentity('个人',1,D);
  if(type==='企业'&&step===1)return validateIdentity('企业',1,D);
  if(type==='企业'&&step===2)return validateIdentity('企业',2,D);
  var bizStep=type==='个人'?2:3;
  if(step===bizStep)return validateBusiness(D,type);
  return {ok:true,msg:'',id:''};
}
function mockOcrLicense(){
  var ocr={companyName:'诸暨大唐袜业有限公司',creditCode:'913306001234567890',scope:'袜品生产、销售；纱线批发',regAddr:'浙江省诸暨市大唐街道',detailAddr:'袜业城 A 区 18 号',period:'2020-01-01 至 长期'};
  Object.keys(ocr).forEach(function(k){var e=document.getElementById('f_'+k);if(e)e.value=ocr[k]});
  joinToast('已识别并填充 6 项，请核对');return ocr;
}
function guessShopHit(D){
  var id=String(D.idno||D.legalIdno||'');
  return !!(D.name||D.legalName)&&id.length===18&&Number(id.charAt(17))%2===0;
}
function submitJoinApply(type,D){
  if(!requireLogin('申请线上开店'))return null;
  var pending=getJoinPending();
  if(pending){joinToast('您有一笔在途申请（'+pending+'）正在审核，请勿重复提交');return null}
  var applyNo=makeApplyNo(type),shopNo=makeShopNo();
  var snap={type:type,applyNo:applyNo,shopNo:shopNo,at:joinNow(),shopHit:!!D.shopHit,name:D.name||D.legalName||'',idno:D.name?D.idno:D.legalIdno,companyName:D.companyName||'',creditCode:D.creditCode||'',phone:D.phone,email:D.email||'',merchantName:D.merchantName,servicePhone:D.servicePhone,busiAddr:D.busiAddr,busiDetail:D.busiDetail,storeName:D.storeName,storePhone:D.storePhone,storeDesc:D.storeDesc||'',cats:D.cats||[],shopType:D.shopType,brandNo:D.brandNo||''};
  saveJoinData(snap);try{localStorage.setItem(PENDING_KEY,applyNo)}catch(e){}setJoinStatus('pending');
  joinToast('申请已提交，编号 '+applyNo);return snap;
}
function approveJoinApply(){clearJoinPending();setJoinStatus('done');joinToast('审核通过，入驻完成');return getJoinData()}
function rejectJoinApply(reason){
  setJoinStatus('reject');var d=getJoinData();if(d){d.rejectReason=reason||'材料不齐，请在 30 天内修改后重新提交';d.rejectAt=joinNow();saveJoinData(d)}
  joinToast('已驳回，需重新提交');return d;
}
function resubmitJoinApply(){clearJoinAll();joinToast('已清除在途标记，可重新提交');return true}

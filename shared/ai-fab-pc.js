/* AI 服务助手 · PC 全局悬浮入口 + 右侧抽屉
 * 由 mai-PC/pc-common.js 动态注入；也可单独 <script src="../shared/ai-fab-pc.js"></script> 引入。
 * 点击悬浮球从右侧滑出会话抽屉（iframe 载入 ai-assistant.html?embed=1，复用对话规则）。
 * 在 ai-assistant.html 自身不注入；重复引用自动去重。
 */
(function () {
  if (/ai-assistant\.html/.test(location.pathname)) return;
  if (document.getElementById('aiFabPc')) return;

  var css = ''
    + '#aiFabPc{position:fixed;right:24px;bottom:32px;z-index:120}'
    + '#aiFabPc .af-core{width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#FF6B35 0%,#FF4D2D 55%,#FF2D78 100%);'
    + 'box-shadow:0 10px 26px rgba(255,77,45,.38);display:flex;align-items:center;justify-content:center;'
    + 'color:#fff;cursor:pointer;transition:transform .16s,box-shadow .16s}'
    + '#aiFabPc .af-core:hover{transform:translateY(-3px);box-shadow:0 14px 32px rgba(255,77,45,.5)}'
    + '#aiFabPc .af-badge{position:absolute;top:-3px;right:-2px;background:#141414;color:#fff;font-size:8px;'
    + 'font-weight:700;padding:2px 5px;border-radius:6px;letter-spacing:.3px;font-family:Arial,sans-serif}'
    + '#aiFabPc .af-tip{position:absolute;right:64px;top:50%;transform:translateY(-50%);white-space:nowrap;'
    + 'background:#141414;color:#fff;font-size:12px;padding:8px 12px;border-radius:8px;'
    + 'opacity:0;transition:opacity .25s;pointer-events:none}'
    + '#aiFabPc:hover .af-tip{opacity:1}'
    + '#aiFabPc .af-tip b{color:#FF8A6A}'
    + '#aiDrawerMask{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:200;opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}'
    + '#aiDrawerMask.on{opacity:1;visibility:visible}'
    + '#aiDrawer{position:fixed;right:0;top:0;bottom:0;width:420px;max-width:92vw;background:#fff;z-index:201;'
    + 'box-shadow:-16px 0 48px rgba(0,0,0,.18);transform:translateX(100%);transition:transform .28s cubic-bezier(.4,0,.2,1);display:flex;flex-direction:column}'
    + '#aiDrawer.on{transform:translateX(0)}'
    + '#aiDrawer .ad-head{height:60px;flex:0 0 60px;display:flex;align-items:center;justify-content:space-between;padding:0 20px;background:#141414;color:#fff}'
    + '#aiDrawer .ad-head h3{font-size:15px;font-weight:800;display:flex;align-items:center;gap:9px}'
    + '#aiDrawer .ad-head h3 .dot{width:8px;height:8px;border-radius:50%;background:#FF6B35}'
    + '#aiDrawer .ad-head .x{border:0;background:none;color:#fff;font-size:24px;cursor:pointer;line-height:1;opacity:.85}'
    + '#aiDrawer .ad-head .x:hover{opacity:1}'
    + '#aiDrawer iframe{flex:1;width:100%;border:0;background:#fff}'
    + '#aiDrawer .ad-foot{flex:0 0 auto;padding:10px 20px;border-top:1px solid #eee;font-size:11px;color:#999;text-align:center}';

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var wand = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" stroke-linejoin="miter">'
    + '<path d="M5 3v4M3 5h4M19 13v4M17 15h4M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z"/></svg>';

  var fab = document.createElement('div');
  fab.id = 'aiFabPc';
  fab.innerHTML = '<span class="af-tip"><b>AI 助手</b> · 选货/询价/找工厂，问它就行</span>'
    + '<div class="af-core" role="button" aria-label="AI 服务助手">' + wand + '<span class="af-badge">AI</span></div>';
  document.body.appendChild(fab);

  var mask = document.createElement('div');
  mask.id = 'aiDrawerMask';
  document.body.appendChild(mask);

  var drawer = document.createElement('div');
  drawer.id = 'aiDrawer';
  drawer.innerHTML = '<div class="ad-head"><h3><span class="dot"></span>袜掌柜 AI 助手</h3><button class="x" aria-label="关闭">×</button></div>'
    + '<iframe title="AI 助手" src="about:blank"></iframe>'
    + '<div class="ad-foot">助手只做导航与轻服务问答 · 点击卡片跳转对应服务</div>';
  document.body.appendChild(drawer);

  var iframe = drawer.querySelector('iframe');
  function open() {
    if (!iframe.dataset.loaded) {
      iframe.src = 'ai-assistant.html?embed=1';
      iframe.dataset.loaded = '1';
    }
    mask.classList.add('on');
    drawer.classList.add('on');
  }
  function close() {
    mask.classList.remove('on');
    drawer.classList.remove('on');
  }
  fab.querySelector('.af-core').onclick = open;
  mask.onclick = close;
  drawer.querySelector('.x').onclick = close;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

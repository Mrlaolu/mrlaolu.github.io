// Labels inserted by the theme and its plugins after the HTML is generated.
(() => {
  document.querySelectorAll('.highlight .copy').forEach(button => {
    button.title = '复制代码';
  });
  const markdown = document.querySelector('#waline-thread a[title="Markdown Guide"]');
  if (markdown) {
    markdown.title = 'Markdown 语法指南';
    markdown.setAttribute('aria-label', '支持 Markdown，查看语法指南');
  }
  const credit = document.querySelector('#waline-thread .wl-power');
  credit?.childNodes.forEach(node => {
    if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() === 'Powered by') {
      node.textContent = '评论系统 · ';
    }
  });

  window.addEventListener('load', () => {
    const banner = document.querySelector('.cc-window');
    if (!banner) return;
    banner.setAttribute('aria-label', 'Cookie 使用提示');
    banner.querySelector('.cc-link')?.setAttribute('aria-label', '了解 Cookie 的用途');
    banner.querySelector('.cc-dismiss')?.setAttribute('aria-label', '关闭提示');
  });
})();

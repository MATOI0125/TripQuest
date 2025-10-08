/**
 * 平滑滚动到指定锚点
 * @param {string} anchorId - 目标锚点ID
 * @param {number} offset - 偏移量（像素）
 */
function smoothScrollTo(anchorId, offset = 20) {
  const element = document.getElementById(anchorId);
  if (!element) return;
  
  const targetPosition = element.getBoundingClientRect().top + window.pageYOffset;
  const finalPosition = targetPosition - offset;
  
  window.scrollTo({
    top: finalPosition,
    behavior: "smooth"
  });
}

/**
 * 侧边桌面菜单的直接滚动
 */
function initDesktopNavigation() {
  const desktopLinks = document.querySelectorAll('.desktop-nav a');
  
  desktopLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // 从href中提取锚点或从data-target获取
      const target = this.getAttribute('data-target') || 
                     this.getAttribute('href').replace('#', '');
      
      // 平滑滚动到目标位置
      smoothScrollTo(target, 20);
    });
  });
}

/**
 * 移动端汉堡菜单的滚动并关闭菜单
 */
function initMobileNavigation() {
  const mobileLinks = document.querySelectorAll('.menu a');
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      // 先关闭菜单
      toggleMenu();
      
      // 从href中提取锚点或从data-target获取
      const target = this.getAttribute('data-target') || 
                     this.getAttribute('href').replace('#', '');
      
      // 延迟滚动以等待菜单关闭动画
      setTimeout(() => {
        smoothScrollTo(target, 70);
      }, 300);
    });
  });
}

// 当DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
  initDesktopNavigation();
  initMobileNavigation();
});

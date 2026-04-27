// 1. 处理加载动画
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 1000);
});

// 2. 动态背景循环
const bgItems = document.querySelectorAll('.bg-item');
let currentBg = 0;

function rotateBackground() {
    bgItems[currentBg].classList.remove('active');
    currentBg = (currentBg + 1) % bgItems.length;
    bgItems[currentBg].classList.add('active');
}

setInterval(rotateBackground, 8000); // 8秒切换一次

// 3. 滚动入场动画 (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});

// 4. 联系按钮微交互
document.querySelector('.contact-btn').addEventListener('click', () => {
    const originalText = "获取联系";
    const btn = document.querySelector('.contact-btn');
    btn.innerText = "微信: your_id / QQ: your_qq";
    btn.style.background = "#fff";
    btn.style.color = "#000";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = "";
        btn.style.color = "";
    }, 5000);
});
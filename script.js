// DOM 加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initNavigation();
    initHeroAnimation();
    initMusicSection();
    initGallerySection();
    initContactForm();
    initScrollEffects();
    initTimelineAnimation();
});

// 导航功能
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // 移动端菜单切换
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 点击导航链接关闭移动端菜单
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 平滑滚动
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 滚动时更新活跃导航项
    window.addEventListener('scroll', updateActiveNavLink);
}

// 更新活跃导航链接
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// 首页动画
function initHeroAnimation() {
    const heroImg = document.getElementById('heroImg');
    const ctaButton = document.querySelector('.cta-button');

    // 头像悬停效果
    if (heroImg) {
        heroImg.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotate(2deg)';
            this.style.transition = 'all 0.3s ease';
        });

        heroImg.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }

    // CTA按钮点击事件
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            document.querySelector('#music').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    }

    // 滚动指示器点击事件
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            document.querySelector('#music').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
}

// 音乐部分功能
function initMusicSection() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const musicGrid = document.getElementById('musicGrid');

    // 音乐数据
    const musicData = {
        albums: [
            {
                title: "Jay",
                year: "2000",
                description: "首张专辑，开启华语乐坛新篇章",
                image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop"
            },
            {
                title: "范特西",
                year: "2001",
                description: "概念专辑代表作，展现无限想象力",
                image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=200&fit=crop"
            },
            {
                title: "八度空间",
                year: "2002",
                description: "突破传统束缚，探索音乐边界",
                image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=200&fit=crop"
            },
            {
                title: "叶惠美",
                year: "2003",
                description: "以母亲命名的经典专辑",
                image: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=200&fit=crop"
            }
        ],
        singles: [
            {
                title: "告白气球",
                year: "2016",
                description: "浪漫情歌代表作，风靡全球",
                image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=200&fit=crop"
            },
            {
                title: "青花瓷",
                year: "2007",
                description: "中国风歌曲巅峰之作",
                image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop"
            },
            {
                title: "稻香",
                year: "2008",
                description: "温暖治愈系代表作",
                image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=300&h=200&fit=crop"
            }
        ],
        collaborations: [
            {
                title: "千里之外",
                year: "2006",
                description: "与费玉清合作的经典对唱",
                image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=200&fit=crop"
            },
            {
                title: "画沙",
                year: "2009",
                description: "与袁咏琳的合作单曲",
                image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop"
            }
        ]
    };

    // 渲染音乐卡片
    function renderMusicCards(category) {
        const data = musicData[category];
        musicGrid.innerHTML = '';

        data.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'music-card';
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <span class="music-year">${item.year}</span>
            `;

            // 添加点击事件
            card.addEventListener('click', function() {
                showMusicModal(item);
            });

            musicGrid.appendChild(card);
        });

        // 添加进入动画
        animateCards(musicGrid.children);
    }

    // 分类切换事件
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有活跃状态
            categoryBtns.forEach(b => b.classList.remove('active'));
            // 添加当前活跃状态
            this.classList.add('active');
            
            // 渲染对应分类的音乐
            const category = this.getAttribute('data-category');
            renderMusicCards(category);
        });
    });

    // 默认显示专辑
    renderMusicCards('albums');
}

// 相册部分功能
function initGallerySection() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryGrid = document.getElementById('galleryGrid');

    // 相册数据
    const galleryData = {
        all: [
            { category: 'concert', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=250&fit=crop' },
            { category: 'daily', image: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=250&fit=crop' },
            { category: 'studio', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=250&fit=crop' },
            { category: 'concert', image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=250&fit=crop' },
            { category: 'daily', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=250&fit=crop' },
            { category: 'studio', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=250&fit=crop' }
        ],
        concert: [
            { category: 'concert', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=250&fit=crop' },
            { category: 'concert', image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=250&fit=crop' }
        ],
        daily: [
            { category: 'daily', image: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=250&fit=crop' },
            { category: 'daily', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=250&fit=crop' }
        ],
        studio: [
            { category: 'studio', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=250&fit=crop' },
            { category: 'studio', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=250&fit=crop' }
        ]
    };

    // 渲染相册
    function renderGallery(filter) {
        const data = galleryData[filter];
        galleryGrid.innerHTML = '';

        data.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-category', item.category);
            galleryItem.style.animationDelay = `${index * 0.1}s`;

            galleryItem.innerHTML = `
                <img src="${item.image}" alt="Gallery Image">
                <div class="gallery-overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
            `;

            // 添加点击事件（查看大图）
            galleryItem.addEventListener('click', function() {
                showImageModal(item.image);
            });

            galleryGrid.appendChild(galleryItem);
        });

        // 添加进入动画
        animateCards(galleryGrid.children);
    }

    // 筛选按钮事件
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            renderGallery(filter);
        });
    });

    // 默认显示全部
    renderGallery('all');
}

// 联系表单功能
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(this);
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        // 简单验证
        if (!name || !email || !message) {
            showNotification('请填写完整信息', 'error');
            return;
        }

        // 模拟提交过程
        const submitBtn = this.querySelector('button');
        const originalText = submitBtn.textContent;
        
        submitBtn.textContent = '发送中...';
        submitBtn.disabled = true;

        setTimeout(() => {
            showNotification('消息发送成功！我们会尽快回复您。', 'success');
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// 滚动效果
function initScrollEffects() {
    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 元素进入视口动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // 观察需要动画的元素
    const animateElements = document.querySelectorAll('.music-card, .gallery-item, .timeline-item, .contact-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// 时间线动画
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px)';
        item.style.transition = 'all 0.6s ease';
        timelineObserver.observe(item);
    });
}

// 卡片动画函数
function animateCards(cards) {
    Array.from(cards).forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// 显示音乐模态框
function showMusicModal(music) {
    const modal = createModal(`
        <div style="text-align: center; color: white;">
            <h2>${music.title}</h2>
            <img src="${music.image}" style="width: 200px; height: 200px; object-fit: cover; border-radius: 10px; margin: 20px 0;">
            <p style="font-size: 1.1rem; margin-bottom: 10px;">${music.description}</p>
            <span style="background: #e74c3c; padding: 5px 15px; border-radius: 15px;">${music.year}</span>
        </div>
    `);
    
    document.body.appendChild(modal);
}

// 显示图片模态框
function showImageModal(imageSrc) {
    const modal = createModal(`
        <div style="text-align: center; color: white;">
            <img src="${imageSrc}" style="max-width: 90vw; max-height: 90vh; object-fit: contain; border-radius: 10px;">
        </div>
    `);
    
    document.body.appendChild(modal);
}

// 创建模态框
function createModal(content) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: #2c3e50;
        padding: 40px;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        position: relative;
        animation: slideIn 0.3s ease;
    `;

    modalContent.innerHTML = content;

    // 关闭按钮
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.cssText = `
        position: absolute;
        top: 15px;
        right: 15px;
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        width: 30px;
        height: 30px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });

    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);

    // 添加动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes slideIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);

    return modal;
}

// 通知功能
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10001;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;

    // 根据类型设置颜色
    switch(type) {
        case 'success':
            notification.style.background = '#27ae60';
            break;
        case 'error':
            notification.style.background = '#e74c3c';
            break;
        default:
            notification.style.background = '#3498db';
    }

    document.body.appendChild(notification);

    // 3秒后自动移除
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);

    // 添加动画样式
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}
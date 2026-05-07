const products = [
  {
    id: 1,
    name: '抽象雕塑 No.1',
    price: '¥ 12,800',
    category: 'sculpture',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23e0e0e0" width="400" height="400"/%3E%3Ccircle cx="200" cy="200" r="80" fill="%23999"/%3E%3C/svg%3E'
  },
  {
    id: 2,
    name: '极简主义画作',
    price: '¥ 8,500',
    category: 'painting',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23f0f0f0" width="400" height="400"/%3E%3Crect x="150" y="100" width="100" height="200" fill="%23333"/%3E%3C/svg%3E'
  },
  {
    id: 3,
    name: '现代陶瓷花瓶',
    price: '¥ 3,200',
    category: 'decoration',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23f5f5f5" width="400" height="400"/%3Cellipse cx="200" cy="250" rx="60" ry="100" fill="%23666"/%3E%3C/svg%3E'
  },
  {
    id: 4,
    name: '设计边桌',
    price: '¥ 15,600',
    category: 'furniture',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23efefef" width="400" height="400"/%3E%3Crect x="120" y="220" width="160" height="10" fill="%23333"/%3E%3Crect x="140" y="230" width="10" height="100" fill="%23333"/%3E%3Crect x="250" y="230" width="10" height="100" fill="%23333"/%3E%3C/svg%3E'
  },
  {
    id: 5,
    name: '大理石雕塑',
    price: '¥ 28,000',
    category: 'sculpture',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23e8e8e8" width="400" height="400"/%3Cpath d="M200 100 L280 300 L120 300 Z" fill="%23bbb"/%3E%3C/svg%3E'
  },
  {
    id: 6,
    name: '风景油画',
    price: '¥ 18,800',
    category: 'painting',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23f2f2f2" width="400" height="400"/%3Crect x="0" y="200" width="400" height="200" fill="%23aaa"/%3E%3Ccircle cx="300" cy="150" r="40" fill="%23ddd"/%3E%3C/svg%3E'
  },
  {
    id: 7,
    name: '艺术台灯',
    price: '¥ 4,500',
    category: 'decoration',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23f8f8f8" width="400" height="400"/%3Cpolygon points="160,150 240,150 220,250 180,250" fill="%23555"/%3E%3Crect x="190" y="250" width="20" height="80" fill="%23333"/%3E%3C/svg%3E'
  },
  {
    id: 8,
    name: '极简书架',
    price: '¥ 9,800',
    category: 'furniture',
    image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23fafafa" width="400" height="400"/%3E%3Crect x="100" y="80" width="200" height="10" fill="%23333"/%3E%3Crect x="100" y="150" width="200" height="10" fill="%23333"/%3E%3Crect x="100" y="220" width="200" height="10" fill="%23333"/%3E%3Crect x="100" y="290" width="200" height="10" fill="%23333"/%3E%3C/svg%3E'
  }
];

function loadFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;

  const featured = products.slice(0, 4);
  
  container.innerHTML = featured.map(product => `
    <article class="product-card">
      <a href="/product.html?id=${product.id}">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-info">
          <span class="category">${getCategoryName(product.category)}</span>
          <h3>${product.name}</h3>
          <span class="price">${product.price}</span>
        </div>
      </a>
    </article>
  `).join('');
}

function loadAllProducts(category = null) {
  const container = document.getElementById('allProducts');
  if (!container) return;

  let filtered = products;
  if (category) {
    filtered = products.filter(p => p.category === category);
  }

  container.innerHTML = filtered.map(product => `
    <article class="product-card">
      <a href="/product.html?id=${product.id}">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-info">
          <span class="category">${getCategoryName(product.category)}</span>
          <h3>${product.name}</h3>
          <span class="price">${product.price}</span>
        </div>
      </a>
    </article>
  `).join('');
}

function loadProductDetail() {
  const container = document.getElementById('productDetail');
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));
  const product = products.find(p => p.id === productId);

  if (!product) {
    container.innerHTML = '<p>产品未找到</p>';
    return;
  }

  document.title = `${product.name} - ART Store`;
  
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', `${product.name} - ${product.price}. ${getCategoryName(product.category)}作品`);
  }

  container.innerHTML = `
    <div class="product-detail-grid">
      <div class="product-detail-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-detail-info">
        <span class="category">${getCategoryName(product.category)}</span>
        <h1>${product.name}</h1>
        <p class="price">${product.price}</p>
        <p class="description">这是一款独特的${getCategoryName(product.category)}作品，由经验丰富的艺术家创作。作品采用优质材料，经过精心制作，展现了现代艺术设计的精髓。</p>
        <div class="product-actions">
          <button class="btn-primary">添加到购物车</button>
          <button class="btn-secondary">联系我们</button>
        </div>
        <div class="product-meta">
          <p><strong>材质:</strong> 优质材料</p>
          <p><strong>尺寸:</strong> 可定制</p>
          <p><strong>创作时间:</strong> 2024年</p>
        </div>
      </div>
    </div>
  `;
}

function getCategoryName(category) {
  const names = {
    sculpture: '雕塑',
    painting: '画作',
    decoration: '装饰',
    furniture: '家具'
  };
  return names[category] || category;
}

function initMobileMenu() {
  const menuToggle = document.getElementById('menuToggle');
  const navList = document.getElementById('navList');

  if (!menuToggle || !navList) return;

  menuToggle.addEventListener('click', () => {
    navList.classList.toggle('active');
    menuToggle.classList.toggle('active');
  });

  document.addEventListener('click', (e) => {
    if (!navList.contains(e.target) && !menuToggle.contains(e.target)) {
      navList.classList.remove('active');
      menuToggle.classList.remove('active');
    }
  });
}

function handleCategoryFilter() {
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get('category');
  
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.classList.remove('active');
    if ((category && btn.dataset.category === category) || (!category && btn.dataset.category === 'all')) {
      btn.classList.add('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadFeaturedProducts();
  loadAllProducts();
  loadProductDetail();
  initMobileMenu();
  handleCategoryFilter();
});
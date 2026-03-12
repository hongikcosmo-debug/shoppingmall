/*
document.addEventListener('DOMContentLoaded', () => {
    // 1. 데이터 가져오기 (실제 환경에서는 fetch 사용)
    // 로컬 파일 테스트 시 브라우저 보안 정책으로 fetch가 안될 수 있어 
    // 여기서는 변수에 담아 실행하는 로직을 보여드립니다.
    
    fetch('json/data.json')
        .then(response => response.json())
        .then(data => {
            initApp(data);
        })
        .catch(err => console.error("데이터를 불러오는데 실패했습니다.", err));
});

// js/script.js (메인 페이지 전용 로직)

document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.getElementById('product-list');

    // 메인용 데이터(data.json)를 불러옵니다.
    fetch('./json/data.json')
        .then(res => res.json())
        .then(data => {
            renderProducts(data);
        })
        .catch(err => console.error("데이터 로딩 실패:", err));

*/
/*침구류 */


document.addEventListener('DOMContentLoaded', () => {
    fetch('json/data.json')
        .then(res => res.json())
        .then(data => {
            const bedroom = data.bedroomSection;
            
            // 1. 인트로 섹션 렌더링
            const introSection = document.getElementById('bedroom-intro-section');
            introSection.innerHTML = `
                <div class="section-head">
                    <h2>${bedroom.title}</h2>
                    <p>${bedroom.subtitle}</p>
                </div>
                <div class="inner-container">
                    <div class="promo-banner">
                        <div class="promo-text">
                            <span class="eng">${bedroom.mainBanner.engTitle}</span>
                            <h3>${bedroom.mainBanner.korTitle}</h3>
                            <p class="desc">${bedroom.mainBanner.description}</p>
                            <div class="more-btn">MORE</div>
                        </div>
                        <div class="promo-image">
                            <img src="${bedroom.mainBanner.bgImage}" alt="Main Banner">
                        </div>
                    </div>
                </div>
            `;

            // 2. 상품 그리드 렌더링
            const gridContainer = document.getElementById('bedroom-grid');
            bedroom.items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <div class="img-box">
                        <img src="${item.img}" alt="${item.name}">
                    </div>
                    <div class="product-info">
                        <p class="p-name">${item.name}</p>
                        <p class="p-origin">${item.price.toLocaleString()}원</p>
                        <div class="p-price-wrap">
                            <span class="p-discount">${item.discount}%</span>
                            <span class="p-sale">${item.salePrice.toLocaleString()}원</span>
                        </div>
                    </div>
                `;
                gridContainer.appendChild(card);
            });
        });
});

document.addEventListener('DOMContentLoaded', () => {
    fetch('json/data.json')
        .then(res => res.json())
        .then(data => {
            // 유틸리티 메뉴 렌더링
            const utilUl = document.getElementById('util-menu');
            data.topLinks.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `<a href="${item.url}">${item.name}</a>`;
                utilUl.appendChild(li);
            });

            // 메인 네비게이션 렌더링 (변경된 ID 및 Key 사용)
            const navUl = document.getElementById('navigation-menu');
            data.gnbItems.forEach(item => {
                const li = document.createElement('li');
                
                // 조건별 클래스 추가
                if (item.styleClass) li.classList.add(item.styleClass);
                if (item.hasDot) li.classList.add('dot');

                let htmlContent = `<a href="${item.url}">`;
                if (item.emoji) htmlContent += `<span style="margin-right:4px">${item.emoji}</span>`;
                htmlContent += `${item.name}</a>`;

                li.innerHTML = htmlContent;
                navUl.appendChild(li);
            });
        });
});

function renderTopMenu(menuItems) {
    const topMenuList = document.getElementById('top-menu-list');
    menuItems.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${item.link}">${item.name}</a>`;
        topMenuList.appendChild(li);
    });
} 



function renderProducts(products) {
    listContainer.innerHTML = products.map(item => `
        <a href="sub.html?id=${item.id}" class="product-item">
            <div class="img-box">
                <img src="${item.mainImage}" alt="${item.name}">
            </div>
            <div class="product-info">
                <h3>${item.name}</h3>
                <p>${item.price}원</p>
            </div>
        </a>
    `).join('');
}




// 배너 렌더링
function renderSlider(banners) {
    const slider = document.getElementById('main-slider');
    banners.forEach(banner => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        // 이미지 경로 예시: img/banner1.jpg (실제 이미지가 있어야 보입니다)
        slide.style.backgroundImage = `url('${banner.image}')`;
        slide.style.backgroundColor = '#ccc'; // 이미지 없을 때 대비
        slide.innerHTML = `
            <div class="slide-content">
                <h2>${banner.title}</h2>
                <p>${banner.desc}</p>
            </div>
        `;
        slider.appendChild(slide);
    });
}

// 카테고리 렌더링
function renderCategories(categories) {
    const catList = document.getElementById('category-list');
    
    // 💡 핵심: 렌더링 시작 전 카테고리 리스트 내부를 비워줍니다.
    catList.innerHTML = ''; 

    categories.forEach(cat => {
        const item = document.createElement('div');
        item.className = 'cat-item';
        item.innerHTML = `
            <img src="${cat.icon}" alt="${cat.name}">
            <p>${cat.name}</p>
        `;
        catList.appendChild(item);
    });
}

// 상품 렌더링
function renderProducts(products) {
    const productGrid = document.getElementById('product-list');
    
    // 기존 내용을 비웁니다.
    productGrid.innerHTML = ''; 

    // map을 사용하여 각 상품을 <a> 태그로 감싸서 생성합니다.
    productGrid.innerHTML = products.map(p => `
        <a href="sub.html?id=${p.id}" class="product-card" style="text-decoration: none; color: inherit; display: block;">
            <div class="product-img">
                ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
                <img src="${p.image}" alt="${p.name}">
            </div>
            <p class="p-name">${p.name}</p>
            <p class="p-price">${p.price}원</p>
        </a>
    `).join('');
}

// 슬라이더 로직
let currentIdx = 0;
let slideInterval; // 타이머를 담을 변수
const slideCount = 5;

document.addEventListener('DOMContentLoaded', () => {
    fetch('json/data.json')
        .then(response => response.json())
        .then(data => {
            initApp(data);
        });
});

function initApp(data) {
    renderSlider(data.banners);
    renderCategories(data.categories);
    renderProducts(data.products);
    
    // 버튼 이벤트 리스너 등록
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    prevBtn.addEventListener('click', () => {
        moveSlide('prev');
        resetTimer(); // 클릭 시 타이머 리셋
    });

    nextBtn.addEventListener('click', () => {
        moveSlide('next');
        resetTimer(); // 클릭 시 타이머 리셋
    });

    // 자동 슬라이드 시작
    startAutoSlide();
}

// 슬라이드 이동 함수
function moveSlide(direction) {
    const slider = document.getElementById('main-slider');
    
    if (direction === 'next') {
        currentIdx = (currentIdx + 1) % slideCount;
    } else {
        currentIdx = (currentIdx - 1 + slideCount) % slideCount;
    }
    
    slider.style.transform = `translateX(-${currentIdx * 100}%)`;
}

// 자동 슬라이드 시작 함수
function startAutoSlide() {
    slideInterval = setInterval(() => {
        moveSlide('next');
    }, 3000);
}

// 타이머 리셋 함수 (버튼 클릭 시 호출)
function resetTimer() {
    clearInterval(slideInterval); // 기존 타이머 정지
    startAutoSlide(); // 3초 뒤부터 다시 동작하도록 새로 시작
}

// (기타 renderSlider, renderCategories 등의 함수는 이전과 동일)


//상품 상세페이지
let productData = [];

// 1. 데이터 가져오기
fetch('./json/sub.json')
    .then(response => response.json())
    .then(data => {
        productData = data;
        renderList(data);
    });

// 2. 메인 리스트 렌더링
function renderList(items) {
    const listContainer = document.getElementById('product-list');
    listContainer.innerHTML = items.map(item => `
        <div class="product-item" onclick="showDetail(${item.id})">
            <img src="${item.mainImage}" alt="${item.name}">
            <div class="product-info">
                <h3>${item.name}</h3>
                <p>${item.price}원</p>
            </div>
        </div>
    `).join('');
}

// 3. 상세 페이지 보여주기
function showDetail(id) {
    const product = productData.find(p => p.id === id);
    if (!product) return;

    const detailPage = document.getElementById('detail-page');
    const listPage = document.getElementById('list-page');
    const content = document.getElementById('product-detail-content');

    // 상세 내용 생성 (업로드한 이미지의 수직 구조 재현)
    content.innerHTML = `
        <div class="detail-top">
            <div class="detail-img-main">
                <img src="${product.mainImage}" alt="">
            </div>
            <div class="detail-info-side">
                <h1>${product.name}</h1>
                <p class="price">${product.price}원</p>
                <p style="margin-bottom:20px;">${product.description}</p>
                
                <select class="option-select">
                    <option>[필수] 색상 선택</option>
                    <option>내추럴 브라운</option>
                    <option>다크 월넛</option>
                </select>

                <div class="buy-buttons">
                    <button class="btn btn-white">장바구니</button>
                    <button class="btn btn-dark">바로 구매하기</button>
                </div>
            </div>
        </div>

        <div class="detail-description-full">
            <div class="detail-text-box">
                <h2>DESIGN STORY</h2>
                <p>나무 본연의 결을 살린 최소한의 디자인</p>
            </div>
            ${product.detailImages.map(img => `<img src="${img}" alt="상세이미지">`).join('')}
            
            <div class="detail-text-box">
                <h2>SPECIFICATION</h2>
            </div>
            <table class="spec-table">
                ${Object.entries(product.specs).map(([key, value]) => `
                    <tr>
                        <th>${key}</th>
                        <td>${value}</td>
                    </tr>
                `).join('')}
            </table>
        </div>
    `;

    // 화면 전환
    listPage.classList.add('hidden');
    detailPage.classList.remove('hidden');
    window.scrollTo(0, 0); // 상단으로 스크롤
}

// 4. 목록으로 돌아가기
function showList() {
    document.getElementById('detail-page').classList.add('hidden');
    document.getElementById('list-page').classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
    fetch('./json/data.json')
        .then(res => res.json())
        .then(data => {
            // 기존 코드들...
            renderFooter(data.footerData);
        });

    function renderFooter(f) {
        const top = document.getElementById('footer-top-content');
        const bottom = document.getElementById('footer-bottom-content');

        // 상단 정보 구성
        top.innerHTML = `
            <div class="f-company-info">
                <h2>${f.company}</h2>
                <div class="f-info-list">
                    <p>상호: ${f.info.name} &nbsp; 대표: ${f.info.owner} &nbsp; 대표전화: ${f.info.tel}</p>
                    <p>주소: ${f.info.address}</p>
                    <p>사업자등록번호: ${f.info.bizNumber} &nbsp; 통신판매업 신고번호: ${f.info.mailOrderNumber}</p>
                    <p>개인정보 보호책임자: ${f.info.privacyOfficer} &nbsp; E-mail: ${f.info.email}</p>
                </div>
            </div>
            
            <div class="f-customer-center">
                <h3>${f.customerCenter.title}</h3>
                <span class="tel-num">${f.customerCenter.number}</span>
                ${f.customerCenter.hours.map(h => `<p>${h}</p>`).join('')}
                <div class="sns-icons">
                    <img src="img/footer/1.png" alt="insta">
                    <img src="img/footer/2.png" alt="youtube">
                    <img src="img/footer/3.png" alt="blog">
                    <img src="img/footer/4.png" alt="facebook">
                </div>
            </div>

            <div class="f-service-info">
                <h3>서비스 정보</h3>
                <ul>
                    ${f.serviceLinks.map(link => `
                        <li><a href="${link.url}" class="${link.bold ? 'bold' : ''}">${link.name}</a></li>
                    `).join('')}
                </ul>
            </div>
        `;


    }
});
// 1. 角色資料庫
const characters = [
    {
        name: "林依琦",
        title: "警察",
        status: "25.09～26.02",
        desc: "這裡是卡片簡述...",
        tag: "無名3.0",
        img: "https://cdn.phototourl.com/free/2026-04-03-fdbd76c8-1aae-4346-820f-e62f49ee25cb.png",
        serverInfo: "這裡是關於無名3.0伺服器的介紹內容...",
        profileInfo: "林依琦的人設詳細設定：性格、喜好等。",
        gallery: [
            "https://via.placeholder.com/400x250",
            "https://via.placeholder.com/400x250"
        ]
    },
    {
        name: "莉拉．里伊納",
        title: "餐廳老闆",
        status: "26.03～",
        desc: "這裡也是卡片簡述...",
        tag: "Zero one",
        img: "https://cdn.phototourl.com/free/2026-04-03-536bc8e8-af85-476d-991e-e1574032af5c.png",
        serverInfo: "這裡是關於 Zero One 伺服器的介紹內容...",
        profileInfo: "莉拉的人設詳細設定：開餐廳的點滴。",
        gallery: [
            "https://via.placeholder.com/400x250"
        ]
    }
];

// 2. 初始化：渲染角色清單
const grid = document.getElementById('character-grid');

function renderList() {
    grid.innerHTML = characters.map((char, index) => `
        <div class="glass-module rounded-2xl overflow-hidden char-card transition-all duration-300 flex flex-col h-full bg-white">
            <div class="h-56 overflow-hidden">
                <img src="${char.img}" class="w-full h-full object-cover" loading="lazy">
            </div>
            <div class="p-6 flex-grow">
                <div class="flex justify-between items-center mb-2">
                    <span class="text-xs font-bold text-pink-500 uppercase tracking-widest">✦ ${char.tag}</span>
                    <span class="text-[10px] text-gray-400 font-mono">${char.status}</span>
                </div>
                <h3 class="text-xl font-black text-gray-800 mb-1">${char.name}</h3>
                <p class="text-xs text-purple-400 mb-4">${char.title}</p>
                <p class="text-sm text-gray-500 leading-relaxed line-clamp-3">${char.desc}</p>
            </div>
            <div class="px-6 pb-6">
                <button onclick="showDetail(${index})" class="w-full py-2 rounded-xl border border-pink-200 text-pink-500 text-sm font-bold hover:bg-pink-50 transition">
                    View Detail
                </button>
            </div>
        </div>
    `).join('');
}

// 3. 顯示詳細資訊
function showDetail(index) {
    const char = characters[index];
    document.getElementById('detail-name').innerText = char.name;
    document.getElementById('detail-server-info').innerText = char.serverInfo;
    document.getElementById('detail-profile-info').innerText = char.profileInfo;
    
    const galleryHtml = char.gallery.map(url => `
        <img src="${url}" class="rounded-xl border border-pink-100 shadow-sm hover:scale-105 transition duration-300">
    `).join('');
    document.getElementById('detail-gallery-info').innerHTML = galleryHtml;

    // --- 隱藏列表與個人狀態區塊 ---
    document.getElementById('list-section').classList.add('hidden');
    document.getElementById('profile-header').classList.add('hidden');

    document.getElementById('detail-section').classList.remove('hidden');
    
    //window.scrollTo(0, document.getElementById('detail-section').offsetTop - 20);
    // 捲動到最上方（因為 Header 藏起來了，直接回頂部效果最好）
    window.scrollTo(0, 0);
}

// 4. 返回清單
function hideDetail() {
    document.getElementById('list-section').classList.remove('hidden');
    document.getElementById('profile-header').classList.remove('hidden');
    document.getElementById('detail-section').classList.add('hidden');
}

// 5. 分頁切換邏輯
function switchTab(tabName) {
    document.querySelectorAll('[id^="tab-"]').forEach(btn => {
        btn.classList.remove('tab-active');
        btn.classList.add('text-gray-400');
    });
    const activeTab = document.getElementById('tab-' + tabName);
    activeTab.classList.add('tab-active');
    activeTab.classList.remove('text-gray-400');

    document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById('content-' + tabName).classList.add('active');
}

// 6. 背景音樂控制
function toggleMusic() {
    const audio = document.getElementById('bg-music');
    const btn = document.getElementById('music-btn');
    if (audio.paused) {
        audio.play();
        btn.classList.add('animate-spin-slow');
        btn.innerText = '⏸️';
    } else {
        audio.pause();
        btn.classList.remove('animate-spin-slow');
        btn.innerText = '🎵';
    }
}

// 執行初始渲染
renderList();
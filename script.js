// 香料数据库
const fragranceDatabase = {
    topNotes: [
        { id: 1, name: '柠檬', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lemon%20fruit%20fresh%20yellow&image_size=square' },
        { id: 2, name: '佛手柑', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bergamot%20fruit%20citrus%20yellow&image_size=square' },
        { id: 3, name: '薄荷', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mint%20leaves%20green%20fresh&image_size=square' },
        { id: 4, name: '橙子', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=orange%20fruit%20citrus%20orange%20color&image_size=square' },
        { id: 5, name: ' grapefruit', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=grapefruit%20fruit%20citrus%20pink&image_size=square' },
        { id: 6, name: '罗勒', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=basil%20herb%20green%20fresh&image_size=square' }
    ],
    middleNotes: [
        { id: 1, name: '玫瑰', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=rose%20flower%20red%20fragrant&image_size=square' },
        { id: 2, name: '茉莉', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=jasmine%20flower%20white%20fragrant&image_size=square' },
        { id: 3, name: '薰衣草', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lavender%20flower%20purple%20fragrant&image_size=square' },
        { id: 4, name: '铃兰', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lily%20of%20the%20valley%20flower%20white%20delicate&image_size=square' },
        { id: 5, name: '肉桂', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cinnamon%20stick%20spice%20brown&image_size=square' },
        { id: 6, name: '丁香', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clove%20spice%20brown%20aromatic&image_size=square' }
    ],
    baseNotes: [
        { id: 1, name: '檀香', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sandalwood%20wood%20brown%20aromatic&image_size=square' },
        { id: 2, name: '麝香', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=musk%20perfume%20ingredient%20luxury&image_size=square' },
        { id: 3, name: '琥珀', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=amber%20resin%20golden%20aromatic&image_size=square' },
        { id: 4, name: '香草', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vanilla%20bean%20brown%20fragrant&image_size=square' },
        { id: 5, name: '广藿香', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=patchouli%20herb%20green%20earth&image_size=square' },
        { id: 6, name: '雪松', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cedarwood%20wood%20brown%20aromatic&image_size=square' }
    ]
};

// 香水名称库
const perfumeNames = [
    '梦幻花园', '星辰之吻', '夏日微风', '深夜密语',
    '雨后森林', '金色阳光', '海洋之心', '东方迷情',
    '优雅绽放', '神秘月夜', '清新早晨', '热情如火',
    '宁静致远', '浪漫邂逅', '自由之翼', '永恒记忆'
];

// 场景描述库
const sceneDescriptions = [
    '适合浪漫约会的温馨场景',
    '适合职场办公的专业氛围',
    '适合休闲度假的轻松环境',
    '适合正式场合的优雅气质',
    '适合晚宴派对的魅力展现',
    '适合日常通勤的舒适感觉',
    '适合运动健身的清新活力',
    '适合睡前放松的宁静氛围'
];

// 标签库
const perfumeTags = [
    '清新', '优雅', '性感', '神秘',
    '温暖', '活力', '浪漫', '知性',
    '经典', '现代', '自然', '奢华',
    '持久', '清淡', '浓郁', '独特'
];

// 选择的香料
let selectedFragrances = {
    top: [],
    middle: [],
    base: []
};

// 初始化页面
function init() {
    renderFragrances('top-notes', fragranceDatabase.topNotes, 'top');
    renderFragrances('middle-notes', fragranceDatabase.middleNotes, 'middle');
    renderFragrances('base-notes', fragranceDatabase.baseNotes, 'base');
    
    document.getElementById('generate-btn').addEventListener('click', generatePerfume);
    document.getElementById('restart-btn').addEventListener('click', restart);
}

// 渲染香料选项
function renderFragrances(containerId, fragrances, category) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    fragrances.forEach(fragrance => {
        const item = document.createElement('div');
        item.className = 'fragrance-item';
        item.dataset.id = fragrance.id;
        item.dataset.category = category;
        
        item.innerHTML = `
            <img src="${fragrance.image}" alt="${fragrance.name}">
            <span>${fragrance.name}</span>
        `;
        
        item.addEventListener('click', () => toggleFragrance(item));
        container.appendChild(item);
    });
}

// 切换香料选择状态
function toggleFragrance(item) {
    const id = parseInt(item.dataset.id);
    const category = item.dataset.category;
    
    const index = selectedFragrances[category].indexOf(id);
    if (index > -1) {
        selectedFragrances[category].splice(index, 1);
        item.classList.remove('selected');
    } else {
        selectedFragrances[category].push(id);
        item.classList.add('selected');
    }
}

// 生成香水
function generatePerfume() {
    // 验证选择
    if (selectedFragrances.top.length === 0 && 
        selectedFragrances.middle.length === 0 && 
        selectedFragrances.base.length === 0) {
        alert('请至少选择一种香料');
        return;
    }
    
    // 生成香水信息
    const perfumeInfo = {
        name: generatePerfumeName(),
        description: generateDescription(),
        scene: generateScene(),
        tags: generateTags(),
        image: generatePerfumeImage()
    };
    
    // 显示结果
    displayResult(perfumeInfo);
}

// 生成香水名称
function generatePerfumeName() {
    const randomIndex = Math.floor(Math.random() * perfumeNames.length);
    return perfumeNames[randomIndex];
}

// 生成香水描述
function generateDescription() {
    const topNotes = selectedFragrances.top.map(id => {
        const note = fragranceDatabase.topNotes.find(n => n.id === id);
        return note ? note.name : '';
    }).filter(Boolean).join('、');
    
    const middleNotes = selectedFragrances.middle.map(id => {
        const note = fragranceDatabase.middleNotes.find(n => n.id === id);
        return note ? note.name : '';
    }).filter(Boolean).join('、');
    
    const baseNotes = selectedFragrances.base.map(id => {
        const note = fragranceDatabase.baseNotes.find(n => n.id === id);
        return note ? note.name : '';
    }).filter(Boolean).join('、');
    
    let description = '这款香水';
    
    if (topNotes) {
        description += `以${topNotes}为前调，带来清新明亮的开场`;
    }
    
    if (middleNotes) {
        description += `，中调融合了${middleNotes}，展现丰富的层次`;
    }
    
    if (baseNotes) {
        description += `，后调以${baseNotes}收尾，留下持久的余韵`;
    }
    
    description += '。整体香气和谐平衡，给人留下深刻印象。';
    
    return description;
}

// 生成适合场景
function generateScene() {
    const randomIndex = Math.floor(Math.random() * sceneDescriptions.length);
    return sceneDescriptions[randomIndex];
}

// 生成标签
function generateTags() {
    const shuffledTags = [...perfumeTags].sort(() => 0.5 - Math.random());
    return shuffledTags.slice(0, 4);
}

// 生成香水印象图
function generatePerfumeImage() {
    // 根据选择的香料生成图像描述
    let prompt = 'luxury perfume bottle ';
    
    if (selectedFragrances.top.length > 0) {
        const topNote = fragranceDatabase.topNotes.find(n => n.id === selectedFragrances.top[0]);
        if (topNote) {
            prompt += `${topNote.name} scent `;
        }
    }
    
    if (selectedFragrances.middle.length > 0) {
        const middleNote = fragranceDatabase.middleNotes.find(n => n.id === selectedFragrances.middle[0]);
        if (middleNote) {
            prompt += `${middleNote.name} aroma `;
        }
    }
    
    if (selectedFragrances.base.length > 0) {
        const baseNote = fragranceDatabase.baseNotes.find(n => n.id === selectedFragrances.base[0]);
        if (baseNote) {
            prompt += `${baseNote.name} fragrance `;
        }
    }
    
    prompt += 'elegant bottle design';
    
    return `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=portrait_4_3`;
}

// 显示结果
function displayResult(perfumeInfo) {
    document.getElementById('perfume-name').textContent = perfumeInfo.name;
    document.getElementById('perfume-description').textContent = perfumeInfo.description;
    document.getElementById('perfume-scene').textContent = `适合场景：${perfumeInfo.scene}`;
    
    const tagsContainer = document.getElementById('perfume-tags');
    tagsContainer.innerHTML = '';
    perfumeInfo.tags.forEach(tag => {
        const tagElement = document.createElement('span');
        tagElement.textContent = tag;
        tagsContainer.appendChild(tagElement);
    });
    
    const imageContainer = document.getElementById('perfume-image');
    imageContainer.innerHTML = `<img src="${perfumeInfo.image}" alt="${perfumeInfo.name}">`;
    
    document.getElementById('result-section').style.display = 'block';
}

// 重新调配
function restart() {
    // 重置选择
    selectedFragrances = {
        top: [],
        middle: [],
        base: []
    };
    
    // 重置界面
    document.querySelectorAll('.fragrance-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    document.getElementById('result-section').style.display = 'none';
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);
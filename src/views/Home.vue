<template>
  <div class="home">
    <div class="container">
      <h1 class="text-center mt-3">调香实验室</h1>
      
      <!-- 基底（后调）选择 -->
      <div class="section mt-3">
        <h2>基底（后调）</h2>
        <div class="spice-grid">
          <div
            v-for="spice in baseSpices"
            :key="spice.id"
            class="spice-card"
            :class="{ active: selectedBase.includes(spice.id) }"
            @click="toggleSpice('base', spice.id)"
          >
            <img :src="spice.image" :alt="spice.name" class="spice-image" />
            <div class="spice-name">{{ spice.name }}</div>
          </div>
        </div>
      </div>
      
      <!-- 体香（中调）选择 -->
      <div class="section mt-3">
        <h2>体香（中调）</h2>
        <div class="spice-grid">
          <div
            v-for="spice in middleSpices"
            :key="spice.id"
            class="spice-card"
            :class="{ active: selectedMiddle.includes(spice.id) }"
            @click="toggleSpice('middle', spice.id)"
          >
            <img :src="spice.image" :alt="spice.name" class="spice-image" />
            <div class="spice-name">{{ spice.name }}</div>
          </div>
        </div>
      </div>
      
      <!-- 头香（前调）选择 -->
      <div class="section mt-3">
        <h2>头香（前调）</h2>
        <div class="spice-grid">
          <div
            v-for="spice in topSpices"
            :key="spice.id"
            class="spice-card"
            :class="{ active: selectedTop.includes(spice.id) }"
            @click="toggleSpice('top', spice.id)"
          >
            <img :src="spice.image" :alt="spice.name" class="spice-image" />
            <div class="spice-name">{{ spice.name }}</div>
          </div>
        </div>
      </div>
      
      <!-- 制作按钮 -->
      <div class="mt-3 mb-5">
        <button
          class="btn btn-primary w-full"
          :disabled="!canCreate"
          @click="createPerfume"
        >
          {{ isLoading ? '制作中...' : '制作我的香水' }}
        </button>
        <div v-if="error" class="error-message mt-2">{{ error }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

// 香料数据
const baseSpices = ref([])
const middleSpices = ref([])
const topSpices = ref([])

// 选中的香料
const selectedBase = ref([])
const selectedMiddle = ref([])
const selectedTop = ref([])

// 加载状态和错误信息
const isLoading = ref(false)
const error = ref('')

// 计算是否可以制作香水
const canCreate = computed(() => {
  return selectedBase.value.length > 0 && selectedMiddle.value.length > 0 && selectedTop.value.length > 0
})

// 切换香料选择状态
const toggleSpice = (type, id) => {
  let selectedArray
  switch (type) {
    case 'base':
      selectedArray = selectedBase
      break
    case 'middle':
      selectedArray = selectedMiddle
      break
    case 'top':
      selectedArray = selectedTop
      break
    default:
      return
  }
  
  const index = selectedArray.value.indexOf(id)
  if (index > -1) {
    selectedArray.value.splice(index, 1)
  } else {
    selectedArray.value.push(id)
  }
}

// 创建香水
const createPerfume = async () => {
  if (!canCreate.value) return
  
  isLoading.value = true
  error.value = ''
  
  try {
    const response = await axios.post('/api/perfume/generate', {
      base: selectedBase.value,
      middle: selectedMiddle.value,
      top: selectedTop.value
    })
    
    // 保存香水信息到 sessionStorage，以便在结果页使用
    sessionStorage.setItem('perfume', JSON.stringify(response.data.data))
    
    // 跳转到结果页
    router.push('/result')
  } catch (err) {
    error.value = err.response?.data?.message || '制作香水失败，请重试'
  } finally {
    isLoading.value = false
  }
}

// 加载香料数据
const loadSpices = async () => {
  try {
    // 这里使用模拟数据，实际项目中应该从 API 获取
    baseSpices.value = [
      { id: '1', name: '檀香', type: 'base', description: '木质香调，温暖持久', image: 'https://via.placeholder.com/150' },
      { id: '2', name: '麝香', type: 'base', description: '动物性香调，性感神秘', image: 'https://via.placeholder.com/150' },
      { id: '3', name: '琥珀', type: 'base', description: '树脂香调，沉稳优雅', image: 'https://via.placeholder.com/150' },
      { id: '4', name: '香草', type: 'base', description: '甜香调，温暖舒适', image: 'https://via.placeholder.com/150' }
    ]
    
    middleSpices.value = [
      { id: '5', name: '玫瑰', type: 'middle', description: '花香调，浪漫优雅', image: 'https://via.placeholder.com/150' },
      { id: '6', name: '茉莉', type: 'middle', description: '花香调，馥郁持久', image: 'https://via.placeholder.com/150' },
      { id: '7', name: '铃兰', type: 'middle', description: '花香调，清新淡雅', image: 'https://via.placeholder.com/150' },
      { id: '8', name: '鸢尾花', type: 'middle', description: '花香调，高贵神秘', image: 'https://via.placeholder.com/150' }
    ]
    
    topSpices.value = [
      { id: '9', name: '柠檬', type: 'top', description: '柑橘香调，清新明快', image: 'https://via.placeholder.com/150' },
      { id: '10', name: '柑橘', type: 'top', description: '柑橘香调，活力四射', image: 'https://via.placeholder.com/150' },
      { id: '11', name: '薄荷', type: 'top', description: '草本香调，清凉醒脑', image: 'https://via.placeholder.com/150' },
      { id: '12', name: ' bergamot', type: 'top', description: '柑橘香调，优雅清新', image: 'https://via.placeholder.com/150' }
    ]
  } catch (err) {
    console.error('加载香料数据失败:', err)
  }
}

// 组件挂载时加载香料数据
onMounted(() => {
  loadSpices()
})
</script>

<style scoped>
.home {
  min-height: 100vh;
  padding: 20px 0;
}

.section {
  background-color: var(--white);
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.spice-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 12px;
}

.spice-card {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.spice-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.spice-card.active {
  border: 2px solid var(--primary-color);
}

.spice-image {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.spice-name {
  padding: 8px;
  background-color: var(--white);
  font-size: 16px;
  font-weight: 500;
  text-align: center;
}

.w-full {
  width: 100%;
}

.error-message {
  color: var(--error-color);
  text-align: center;
  font-size: 14px;
}

/* 响应式设计 */
@media (max-width: 375px) {
  .spice-grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 415px) {
  .spice-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
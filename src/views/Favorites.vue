<template>
  <div class="favorites">
    <div class="container">
      <h1 class="text-center mt-3">我的收藏</h1>
      
      <!-- 未登录提示 -->
      <div v-if="!isLoggedIn" class="login-prompt mt-3">
        <p>请登录后查看收藏</p>
        <button class="btn btn-primary w-full mt-2" @click="goToLogin">去登录</button>
      </div>
      
      <!-- 收藏列表 -->
      <div v-else class="favorites-list mt-3">
        <div v-if="isLoading" class="loading-container">
          <div class="loading"></div>
          <p>加载中...</p>
        </div>
        
        <div v-else-if="favorites.length === 0" class="empty-state">
          <p>暂无收藏</p>
        </div>
        
        <div v-else class="perfume-grid">
          <div
            v-for="perfume in favorites"
            :key="perfume.id"
            class="perfume-card"
          >
            <img :src="perfume.image" :alt="perfume.name" class="perfume-image" />
            <div class="perfume-info">
              <h3>{{ perfume.name }}</h3>
              <p class="perfume-description">{{ perfume.description.substring(0, 30) }}...</p>
              <button class="btn btn-secondary w-full mt-2" @click="toggleFavorite(perfume.id, $event)">
                取消收藏
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

// 收藏数据
const favorites = ref([])
// 加载状态
const isLoading = ref(false)

// 计算用户是否登录
const isLoggedIn = computed(() => {
  return !!localStorage.getItem('token')
})

// 跳转到登录页面
const goToLogin = () => {
  router.push('/login')
}

// 查看香水详情
const viewPerfume = (perfume, event) => {
  // 阻止事件冒泡，避免触发取消收藏按钮的点击事件
  event.stopPropagation()
  // 保存香水信息到 sessionStorage
  sessionStorage.setItem('perfume', JSON.stringify(perfume))
  // 跳转到结果页
  router.push('/result')
}

// 切换收藏状态
const toggleFavorite = async (perfumeId, event) => {
  // 阻止事件冒泡，避免触发卡片的点击事件
  event.stopPropagation()
  
  try {
    const token = localStorage.getItem('token')
    await axios.delete(`/api/user/favorites/${perfumeId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    
    // 从收藏列表中移除该香水
    favorites.value = favorites.value.filter(item => item.id !== perfumeId)
    alert('取消收藏成功')
  } catch (err) {
    console.error('取消收藏失败:', err)
    alert('操作失败，请重试')
  }
}

// 加载收藏列表
const loadFavorites = async () => {
  if (!isLoggedIn.value) return
  
  isLoading.value = true
  
  try {
    const token = localStorage.getItem('token')
    const response = await axios.get('/api/user/favorites', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    
    favorites.value = response.data.data
  } catch (err) {
    console.error('加载收藏列表失败:', err)
  } finally {
    isLoading.value = false
  }
}

// 组件挂载时加载收藏列表
onMounted(() => {
  loadFavorites()
})
</script>

<style scoped>
.favorites {
  min-height: 100vh;
  padding: 20px 0;
  background-color: var(--light-gray);
}

.login-prompt {
  background-color: var(--white);
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.login-prompt p {
  margin-bottom: 16px;
  color: var(--medium-gray);
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 0;
}

.loading-container p {
  margin-top: 12px;
  color: var(--medium-gray);
}

.empty-state {
  background-color: var(--white);
  border-radius: 8px;
  padding: 40px 0;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  color: var(--medium-gray);
}

.perfume-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.perfume-card {
  background-color: var(--white);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
}

.perfume-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.perfume-image {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.perfume-info {
  padding: 12px;
}

.perfume-info h3 {
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
}

.perfume-description {
  font-size: 14px;
  color: var(--medium-gray);
  line-height: 1.4;
  margin-bottom: 12px;
}

.w-full {
  width: 100%;
}

.mt-2 {
  margin-top: 12px;
}

.mt-3 {
  margin-top: 16px;
}

/* 响应式设计 */
@media (max-width: 375px) {
  .perfume-grid {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 415px) {
  .perfume-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
<template>
  <div class="result">
    <div class="container">
      <h1 class="text-center mt-3">{{ perfume.name }}</h1>
      
      <!-- 香水印象图 -->
      <div class="image-container mt-3">
        <img :src="perfume.image" :alt="perfume.name" class="perfume-image" />
      </div>
      
      <!-- 香水描述 -->
      <div class="section mt-3">
        <h2>香水描述</h2>
        <p>{{ perfume.description }}</p>
      </div>
      
      <!-- 适合场景 -->
      <div class="section mt-3">
        <h2>适合场景</h2>
        <div class="tags">
          <span v-for="scene in perfume.scenes" :key="scene" class="tag">{{ scene }}</span>
        </div>
      </div>
      
      <!-- 标签 -->
      <div class="section mt-3">
        <h2>标签</h2>
        <div class="tags">
          <span v-for="tag in perfume.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </div>
      
      <!-- 操作按钮 -->
      <div class="buttons mt-3 mb-5">
        <button class="btn btn-secondary w-full mb-2" @click="sharePerfume">
          分享香水
        </button>
        <button 
          class="btn btn-secondary w-full mb-2" 
          @click="toggleFavorite"
        >
          {{ isFavorite ? '取消收藏' : '收藏香水' }}
        </button>
        <button class="btn btn-primary w-full" @click="createAgain">
          重新制作
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

// 香水信息
const perfume = ref({
  name: '',
  description: '',
  scenes: [],
  tags: [],
  image: ''
})

// 收藏状态
const isFavorite = ref(false)

// 分享香水
const sharePerfume = () => {
  // 这里实现分享功能，实际项目中可以使用浏览器的分享 API 或第三方分享库
  alert('分享功能开发中...')
}

// 切换收藏状态
const toggleFavorite = async () => {
  // 检查用户是否登录
  const token = localStorage.getItem('token')
  if (!token) {
    router.push('/login')
    return
  }
  
  try {
    if (isFavorite.value) {
      // 取消收藏
      await axios.delete(`/api/user/favorites/${perfume.value.id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      isFavorite.value = false
      alert('取消收藏成功')
    } else {
      // 收藏
      await axios.post('/api/user/favorites', {
        perfumeId: perfume.value.id
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      isFavorite.value = true
      alert('收藏成功')
    }
  } catch (err) {
    console.error('收藏操作失败:', err)
    alert('操作失败，请重试')
  }
}

// 重新制作香水
const createAgain = () => {
  // 清空之前的选择
  sessionStorage.removeItem('perfume')
  // 跳转到首页
  router.push('/')
}

// 组件挂载时加载香水信息
onMounted(() => {
  // 从 sessionStorage 获取香水信息
  const storedPerfume = sessionStorage.getItem('perfume')
  if (storedPerfume) {
    perfume.value = JSON.parse(storedPerfume)
  } else {
    // 如果没有香水信息，跳转到首页
    router.push('/')
  }
  
  // 检查是否已收藏
  const token = localStorage.getItem('token')
  if (token) {
    // 这里可以调用 API 检查是否已收藏
    // 暂时使用模拟数据
    isFavorite.value = false
  }
})
</script>

<style scoped>
.result {
  min-height: 100vh;
  padding: 20px 0;
}

.image-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.perfume-image {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.section {
  background-color: var(--white);
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.tags {
  margin-top: 12px;
}

.buttons {
  display: flex;
  flex-direction: column;
}

.w-full {
  width: 100%;
}

.mb-2 {
  margin-bottom: 12px;
}
</style>
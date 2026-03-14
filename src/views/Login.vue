<template>
  <div class="login">
    <div class="container">
      <h1 class="text-center mt-5">{{ isLogin ? '登录' : '注册' }}</h1>
      
      <div class="form-container mt-3">
        <!-- 注册表单 -->
        <div v-if="!isLogin" class="form">
          <div class="form-group">
            <label for="username">用户名</label>
            <input 
              type="text" 
              id="username" 
              v-model="formData.username" 
              placeholder="请输入用户名"
              @input="clearError('username')"
            />
            <div v-if="errors.username" class="error-message">{{ errors.username }}</div>
          </div>
          
          <div class="form-group">
            <label for="email">邮箱</label>
            <input 
              type="email" 
              id="email" 
              v-model="formData.email" 
              placeholder="请输入邮箱"
              @input="clearError('email')"
            />
            <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
          </div>
          
          <div class="form-group">
            <label for="password">密码</label>
            <input 
              type="password" 
              id="password" 
              v-model="formData.password" 
              placeholder="请输入密码"
              @input="clearError('password')"
            />
            <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
          </div>
          
          <button 
            class="btn btn-primary w-full mt-3" 
            :disabled="isLoading"
            @click="handleSubmit"
          >
            {{ isLoading ? '注册中...' : '注册' }}
          </button>
        </div>
        
        <!-- 登录表单 -->
        <div v-else class="form">
          <div class="form-group">
            <label for="email">邮箱</label>
            <input 
              type="email" 
              id="email" 
              v-model="formData.email" 
              placeholder="请输入邮箱"
              @input="clearError('email')"
            />
            <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
          </div>
          
          <div class="form-group">
            <label for="password">密码</label>
            <input 
              type="password" 
              id="password" 
              v-model="formData.password" 
              placeholder="请输入密码"
              @input="clearError('password')"
            />
            <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
          </div>
          
          <div class="form-group text-right">
            <a href="#" class="forgot-password">忘记密码？</a>
          </div>
          
          <button 
            class="btn btn-primary w-full mt-3" 
            :disabled="isLoading"
            @click="handleSubmit"
          >
            {{ isLoading ? '登录中...' : '登录' }}
          </button>
        </div>
        
        <!-- 错误提示 -->
        <div v-if="error" class="error-message mt-2">{{ error }}</div>
        
        <!-- 切换登录/注册 -->
        <div class="toggle mt-3 text-center">
          {{ isLogin ? '还没有账号？' : '已有账号？' }}
          <a href="#" @click.prevent="toggleForm">{{ isLogin ? '立即注册' : '立即登录' }}</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

// 登录/注册切换
const isLogin = ref(true)

// 表单数据
const formData = ref({
  username: '',
  email: '',
  password: ''
})

// 错误信息
const errors = ref({})
const error = ref('')

// 加载状态
const isLoading = ref(false)

// 切换登录/注册表单
const toggleForm = () => {
  isLogin.value = !isLogin.value
  // 清空表单和错误信息
  formData.value = {
    username: '',
    email: '',
    password: ''
  }
  errors.value = {}
  error.value = ''
}

// 清空错误信息
const clearError = (field) => {
  if (errors.value[field]) {
    delete errors.value[field]
  }
  error.value = ''
}

// 验证表单
const validateForm = () => {
  const newErrors = {}
  
  if (!isLogin.value) {
    if (!formData.value.username) {
      newErrors.username = '请输入用户名'
    }
  }
  
  if (!formData.value.email) {
    newErrors.email = '请输入邮箱'
  } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.value.email)) {
    newErrors.email = '邮箱格式不正确'
  }
  
  if (!formData.value.password) {
    newErrors.password = '请输入密码'
  } else if (formData.value.password.length < 6) {
    newErrors.password = '密码长度至少为 6 位'
  }
  
  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

// 处理表单提交
const handleSubmit = async () => {
  if (!validateForm()) return
  
  isLoading.value = true
  error.value = ''
  
  try {
    let response
    if (isLogin.value) {
      // 登录
      response = await axios.post('/api/auth/login', {
        email: formData.value.email,
        password: formData.value.password
      })
    } else {
      // 注册
      response = await axios.post('/api/auth/register', {
        username: formData.value.username,
        email: formData.value.email,
        password: formData.value.password
      })
    }
    
    // 保存 token 和用户信息
    localStorage.setItem('token', response.data.data.token)
    localStorage.setItem('user', JSON.stringify(response.data.data))
    
    // 跳转到首页
    router.push('/')
  } catch (err) {
    error.value = err.response?.data?.message || (isLogin.value ? '登录失败' : '注册失败')
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login {
  min-height: 100vh;
  padding: 20px 0;
  background-color: var(--light-gray);
}

.form-container {
  background-color: var(--white);
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

.error-message {
  color: var(--error-color);
  font-size: 12px;
  margin-top: 4px;
}

.text-right {
  text-align: right;
}

.forgot-password {
  color: var(--primary-color);
  font-size: 14px;
  text-decoration: none;
}

.forgot-password:hover {
  text-decoration: underline;
}

.toggle {
  font-size: 14px;
}

.toggle a {
  color: var(--primary-color);
  text-decoration: none;
  margin-left: 4px;
}

.toggle a:hover {
  text-decoration: underline;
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

.mt-5 {
  margin-top: 32px;
}
</style>
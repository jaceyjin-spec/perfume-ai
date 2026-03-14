const request = require('supertest')
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

// 导入路由
const authRoutes = require('../server/routes/auth')
const spiceRoutes = require('../server/routes/spices')
const perfumeRoutes = require('../server/routes/perfume')
const userRoutes = require('../server/routes/user')

// 创建测试服务器
const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/auth', authRoutes)
app.use('/api/spices', spiceRoutes)
app.use('/api/perfume', perfumeRoutes)
app.use('/api/user', userRoutes)

// 测试数据库连接
beforeAll(async () => {
  await mongoose.connect('mongodb://localhost:27017/perfume-ai-test', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
})

// 测试结束后清理数据库
afterAll(async () => {
  await mongoose.connection.dropDatabase()
  await mongoose.connection.close()
})

// 测试认证路由
describe('Auth Routes', () => {
  // 测试注册
  test('POST /api/auth/register - 成功注册', async () => {
    const response = await request(app).post('/api/auth/register').send({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    })
    
    expect(response.statusCode).toBe(200)
    expect(response.body.data).toHaveProperty('id')
    expect(response.body.data).toHaveProperty('username', 'testuser')
    expect(response.body.data).toHaveProperty('email', 'test@example.com')
    expect(response.body.data).toHaveProperty('token')
  })
  
  // 测试登录
  test('POST /api/auth/login - 成功登录', async () => {
    const response = await request(app).post('/api/auth/login').send({
      email: 'test@example.com',
      password: 'password123'
    })
    
    expect(response.statusCode).toBe(200)
    expect(response.body.data).toHaveProperty('id')
    expect(response.body.data).toHaveProperty('username', 'testuser')
    expect(response.body.data).toHaveProperty('email', 'test@example.com')
    expect(response.body.data).toHaveProperty('token')
  })
})

// 测试香料路由
describe('Spice Routes', () => {
  test('GET /api/spices - 获取香料列表', async () => {
    const response = await request(app).get('/api/spices')
    
    expect(response.statusCode).toBe(200)
    expect(Array.isArray(response.body.data)).toBe(true)
  })
})

// 测试香水路由
describe('Perfume Routes', () => {
  test('POST /api/perfume/generate - 生成香水', async () => {
    const response = await request(app).post('/api/perfume/generate').send({
      base: ['1'],
      middle: ['2'],
      top: ['3']
    })
    
    expect(response.statusCode).toBe(200)
    expect(response.body.data).toHaveProperty('id')
    expect(response.body.data).toHaveProperty('name')
    expect(response.body.data).toHaveProperty('description')
    expect(response.body.data).toHaveProperty('scenes')
    expect(response.body.data).toHaveProperty('tags')
    expect(response.body.data).toHaveProperty('image')
  })
})

const express = require('express')
const sqlite3 = require('sqlite3').verbose()
const cors = require('cors')
const dotenv = require('dotenv')

// 加载环境变量
dotenv.config()

// 创建 Express 应用
const app = express()

// 中间件
app.use(cors())
app.use(express.json())

// 数据库连接
const db = new sqlite3.Database('./perfume-ai.db', (err) => {
  if (err) {
    console.error('数据库连接失败:', err)
    process.exit(1)
  }
  console.log('数据库连接成功')
  // 创建表
  createTables()
})

// 创建表
const createTables = () => {
  // 创建用户表
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      email TEXT UNIQUE,
      password TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)
  
  // 创建香料表
  db.run(`
    CREATE TABLE IF NOT EXISTS spices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      category TEXT,
      description TEXT,
      image TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)
  
  // 创建香水表
  db.run(`
    CREATE TABLE IF NOT EXISTS perfumes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      description TEXT,
      baseNotes TEXT,
      heartNotes TEXT,
      topNotes TEXT,
      tags TEXT,
      scenes TEXT,
      image TEXT,
      userId INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)
  
  // 创建用户历史表
  db.run(`
    CREATE TABLE IF NOT EXISTS userHistory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      perfumeId INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)
  
  // 创建用户收藏表
  db.run(`
    CREATE TABLE IF NOT EXISTS userFavorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER,
      perfumeId INTEGER,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)
  
  // 插入默认香料数据
  insertDefaultSpices()
}

// 插入默认香料数据
const insertDefaultSpices = () => {
  // 检查是否已有数据
  db.get('SELECT COUNT(*) as count FROM spices', (err, row) => {
    if (err) {
      console.error('查询香料数据失败:', err)
      return
    }
    
    if (row.count === 0) {
      // 插入基础香料
      const baseNotes = [
        { name: '檀香', category: 'base', description: '温暖、木质、持久的香气', image: 'https://example.com/sandalwood.jpg' },
        { name: '麝香', category: 'base', description: '动物性、温暖、持久的香气', image: 'https://example.com/musk.jpg' },
        { name: '琥珀', category: 'base', description: '温暖、树脂、持久的香气', image: 'https://example.com/amber.jpg' },
        { name: '香草', category: 'base', description: '甜美、温暖、持久的香气', image: 'https://example.com/vanilla.jpg' }
      ]
      
      // 插入中调香料
      const heartNotes = [
        { name: '玫瑰', category: 'heart', description: '花香、浪漫、优雅的香气', image: 'https://example.com/rose.jpg' },
        { name: '茉莉', category: 'heart', description: '花香、浓郁、优雅的香气', image: 'https://example.com/jasmine.jpg' },
        { name: '百合', category: 'heart', description: '花香、清新、优雅的香气', image: 'https://example.com/lily.jpg' },
        { name: '紫罗兰', category: 'heart', description: '花香、优雅、神秘的香气', image: 'https://example.com/violet.jpg' }
      ]
      
      // 插入前调香料
      const topNotes = [
        { name: '柠檬', category: 'top', description: '柑橘、清新、活力的香气', image: 'https://example.com/lemon.jpg' },
        { name: '橙子', category: 'top', description: '柑橘、清新、活力的香气', image: 'https://example.com/orange.jpg' },
        { name: '薄荷', category: 'top', description: '清新、凉爽、活力的香气', image: 'https://example.com/mint.jpg' },
        { name: '佛手柑', category: 'top', description: '柑橘、清新、活力的香气', image: 'https://example.com/bergamot.jpg' }
      ]
      
      // 合并所有香料
      const allSpices = [...baseNotes, ...heartNotes, ...topNotes]
      
      // 插入数据
      allSpices.forEach(spice => {
        db.run(
          'INSERT INTO spices (name, category, description, image) VALUES (?, ?, ?, ?)',
          [spice.name, spice.category, spice.description, spice.image],
          (err) => {
            if (err) {
              console.error('插入香料数据失败:', err)
            }
          }
        )
      })
      
      console.log('默认香料数据插入成功')
    }
  })
}

// 导出数据库连接
module.exports = db

// 导入路由
const authRoutes = require('./routes/auth')
const spiceRoutes = require('./routes/spices')
const perfumeRoutes = require('./routes/perfume')
const userRoutes = require('./routes/user')

// 路由配置
app.use('/api/auth', authRoutes)
app.use('/api/spices', spiceRoutes)
app.use('/api/perfume', perfumeRoutes)
app.use('/api/user', userRoutes)

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// 启动服务器
app.listen(7777, () => {
  console.log('Server running on port 7777')
})

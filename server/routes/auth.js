const express = require('express')
const router = express.Router()
const db = require('../index')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

// 注册
router.post('/register', (req, res) => {
  try {
    const { username, email, password } = req.body

    // 检查邮箱是否已存在
    db.get('SELECT * FROM users WHERE email = ?', [email], (err, existingUser) => {
      if (err) {
        console.error('查询用户失败:', err)
        return res.status(500).json({ message: '注册失败，请重试' })
      }

      if (existingUser) {
        return res.status(400).json({ message: '邮箱已被注册' })
      }

      // 检查用户名是否已存在
      db.get('SELECT * FROM users WHERE username = ?', [username], (err, existingUsername) => {
        if (err) {
          console.error('查询用户失败:', err)
          return res.status(500).json({ message: '注册失败，请重试' })
        }

        if (existingUsername) {
          return res.status(400).json({ message: '用户名已被使用' })
        }

        // 加密密码
        bcrypt.hash(password, 10, (err, hashedPassword) => {
          if (err) {
            console.error('密码加密失败:', err)
            return res.status(500).json({ message: '注册失败，请重试' })
          }

          // 创建新用户
          db.run(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword],
            function(err) {
              if (err) {
                console.error('创建用户失败:', err)
                return res.status(500).json({ message: '注册失败，请重试' })
              }

              const userId = this.lastID

              // 生成 JWT token
              const token = jwt.sign({ id: userId }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' })

              res.status(200).json({
                data: {
                  id: userId,
                  username: username,
                  email: email,
                  token
                }
              })
            }
          )
        })
      })
    })
  } catch (error) {
    console.error('注册失败:', error)
    res.status(500).json({ message: '注册失败，请重试' })
  }
})

// 登录
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body

    // 查找用户
    db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
      if (err) {
        console.error('查询用户失败:', err)
        return res.status(500).json({ message: '登录失败，请重试' })
      }

      if (!user) {
        return res.status(400).json({ message: '邮箱或密码错误' })
      }

      // 验证密码
      bcrypt.compare(password, user.password, (err, isMatch) => {
        if (err) {
          console.error('密码验证失败:', err)
          return res.status(500).json({ message: '登录失败，请重试' })
        }

        if (!isMatch) {
          return res.status(400).json({ message: '邮箱或密码错误' })
        }

        // 生成 JWT token
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' })

        res.status(200).json({
          data: {
            id: user.id,
            username: user.username,
            email: user.email,
            token
          }
        })
      })
    })
  } catch (error) {
    console.error('登录失败:', error)
    res.status(500).json({ message: '登录失败，请重试' })
  }
})

module.exports = router

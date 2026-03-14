const jwt = require('jsonwebtoken')
const db = require('../index')

const auth = (req, res, next) => {
  try {
    // 从请求头获取 token
    const token = req.header('Authorization')?.replace('Bearer ', '')
    
    if (!token) {
      return res.status(401).json({ message: '未提供认证令牌' })
    }

    // 验证 token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret')
    
    // 查找用户
    db.get('SELECT * FROM users WHERE id = ?', [decoded.id], (err, user) => {
      if (err) {
        console.error('查询用户失败:', err)
        return res.status(500).json({ message: '认证失败' })
      }
      
      if (!user) {
        return res.status(401).json({ message: '用户不存在' })
      }

      // 将用户信息添加到请求对象
      req.user = user
      next()
    })
  } catch (error) {
    console.error('认证失败:', error)
    res.status(401).json({ message: '认证失败' })
  }
}

module.exports = auth

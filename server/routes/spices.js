const express = require('express')
const router = express.Router()
const db = require('../index')

// 获取香料列表
router.get('/', (req, res) => {
  try {
    const { type } = req.query
    
    let query = 'SELECT * FROM spices'
    let params = []
    
    if (type) {
      query += ' WHERE category = ?'
      params.push(type)
    }
    
    db.all(query, params, (err, spices) => {
      if (err) {
        console.error('获取香料列表失败:', err)
        return res.status(500).json({ message: '获取香料列表失败，请重试' })
      }
      
      res.status(200).json({
        data: spices
      })
    })
  } catch (error) {
    console.error('获取香料列表失败:', error)
    res.status(500).json({ message: '获取香料列表失败，请重试' })
  }
})

module.exports = router

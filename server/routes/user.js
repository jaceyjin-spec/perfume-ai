const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const db = require('../index')

// 获取用户历史记录
router.get('/history', auth, (req, res) => {
  try {
    // 查询用户历史记录
    db.all(
      'SELECT perfumeId FROM userHistory WHERE userId = ? ORDER BY createdAt DESC',
      [req.user.id],
      (err, history) => {
        if (err) {
          console.error('获取历史记录失败:', err)
          return res.status(500).json({ message: '获取历史记录失败，请重试' })
        }
        
        if (history.length === 0) {
          return res.status(200).json({ data: [] })
        }
        
        // 提取香水ID
        const perfumeIds = history.map(item => item.perfumeId)
        const placeholders = perfumeIds.map(() => '?').join(',')
        
        // 查询香水详情
        db.all(
          `SELECT * FROM perfumes WHERE id IN (${placeholders})`,
          perfumeIds,
          (err, perfumes) => {
            if (err) {
              console.error('获取香水详情失败:', err)
              return res.status(500).json({ message: '获取历史记录失败，请重试' })
            }
            
            // 解析JSON字段
            const parsedPerfumes = perfumes.map(perfume => ({
              ...perfume,
              baseNotes: JSON.parse(perfume.baseNotes),
              heartNotes: JSON.parse(perfume.heartNotes),
              topNotes: JSON.parse(perfume.topNotes),
              tags: JSON.parse(perfume.tags),
              scenes: JSON.parse(perfume.scenes)
            }))
            
            res.status(200).json({
              data: parsedPerfumes
            })
          }
        )
      }
    )
  } catch (error) {
    console.error('获取历史记录失败:', error)
    res.status(500).json({ message: '获取历史记录失败，请重试' })
  }
})

// 获取用户收藏列表
router.get('/favorites', auth, (req, res) => {
  try {
    // 查询用户收藏记录
    db.all(
      'SELECT perfumeId FROM userFavorites WHERE userId = ?',
      [req.user.id],
      (err, favorites) => {
        if (err) {
          console.error('获取收藏列表失败:', err)
          return res.status(500).json({ message: '获取收藏列表失败，请重试' })
        }
        
        if (favorites.length === 0) {
          return res.status(200).json({ data: [] })
        }
        
        // 提取香水ID
        const perfumeIds = favorites.map(item => item.perfumeId)
        const placeholders = perfumeIds.map(() => '?').join(',')
        
        // 查询香水详情
        db.all(
          `SELECT * FROM perfumes WHERE id IN (${placeholders})`,
          perfumeIds,
          (err, perfumes) => {
            if (err) {
              console.error('获取香水详情失败:', err)
              return res.status(500).json({ message: '获取收藏列表失败，请重试' })
            }
            
            // 解析JSON字段
            const parsedPerfumes = perfumes.map(perfume => ({
              ...perfume,
              baseNotes: JSON.parse(perfume.baseNotes),
              heartNotes: JSON.parse(perfume.heartNotes),
              topNotes: JSON.parse(perfume.topNotes),
              tags: JSON.parse(perfume.tags),
              scenes: JSON.parse(perfume.scenes)
            }))
            
            res.status(200).json({
              data: parsedPerfumes
            })
          }
        )
      }
    )
  } catch (error) {
    console.error('获取收藏列表失败:', error)
    res.status(500).json({ message: '获取收藏列表失败，请重试' })
  }
})

// 收藏香水
router.post('/favorites', auth, (req, res) => {
  try {
    const { perfumeId } = req.body
    
    // 检查香水是否存在
    db.get('SELECT * FROM perfumes WHERE id = ?', [perfumeId], (err, perfume) => {
      if (err) {
        console.error('查询香水失败:', err)
        return res.status(500).json({ message: '收藏失败，请重试' })
      }
      
      if (!perfume) {
        return res.status(404).json({ message: '香水不存在' })
      }
      
      // 检查是否已经收藏
      db.get(
        'SELECT * FROM userFavorites WHERE userId = ? AND perfumeId = ?',
        [req.user.id, perfumeId],
        (err, existingFavorite) => {
          if (err) {
            console.error('查询收藏记录失败:', err)
            return res.status(500).json({ message: '收藏失败，请重试' })
          }
          
          if (existingFavorite) {
            return res.status(400).json({ message: '已经收藏过该香水' })
          }
          
          // 创建收藏记录
          db.run(
            'INSERT INTO userFavorites (userId, perfumeId) VALUES (?, ?)',
            [req.user.id, perfumeId],
            (err) => {
              if (err) {
                console.error('创建收藏记录失败:', err)
                return res.status(500).json({ message: '收藏失败，请重试' })
              }
              
              res.status(200).json({
                data: {
                  message: '收藏成功'
                }
              })
            }
          )
        }
      )
    })
  } catch (error) {
    console.error('收藏失败:', error)
    res.status(500).json({ message: '收藏失败，请重试' })
  }
})

// 取消收藏
router.delete('/favorites/:perfumeId', auth, (req, res) => {
  try {
    const { perfumeId } = req.params
    
    // 检查是否存在收藏记录
    db.get(
      'SELECT * FROM userFavorites WHERE userId = ? AND perfumeId = ?',
      [req.user.id, perfumeId],
      (err, favorite) => {
        if (err) {
          console.error('查询收藏记录失败:', err)
          return res.status(500).json({ message: '取消收藏失败，请重试' })
        }
        
        if (!favorite) {
          return res.status(404).json({ message: '未找到收藏记录' })
        }
        
        // 删除收藏记录
        db.run(
          'DELETE FROM userFavorites WHERE id = ?',
          [favorite.id],
          (err) => {
            if (err) {
              console.error('删除收藏记录失败:', err)
              return res.status(500).json({ message: '取消收藏失败，请重试' })
            }
            
            res.status(200).json({
              data: {
                message: '取消收藏成功'
              }
            })
          }
        )
      }
    )
  } catch (error) {
    console.error('取消收藏失败:', error)
    res.status(500).json({ message: '取消收藏失败，请重试' })
  }
})

module.exports = router

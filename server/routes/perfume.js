const express = require('express')
const router = express.Router()
const db = require('../index')

// 生成香水
router.post('/generate', (req, res) => {
  try {
    const { base, middle, top } = req.body

    // 验证输入
    if (!base || !middle || !top || base.length === 0 || middle.length === 0 || top.length === 0) {
      return res.status(400).json({ message: '请选择所有类型的香料' })
    }

    // 生成香水信息（实际项目中应该根据香料组合生成更智能的描述）
    const perfumeName = generatePerfumeName()
    const description = generateDescription(base, middle, top)
    const scenes = generateScenes()
    const tags = generateTags()
    const image = generateImageUrl()

    // 创建香水记录
    db.run(
      'INSERT INTO perfumes (name, description, baseNotes, heartNotes, topNotes, tags, scenes, image, userId) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [perfumeName, description, JSON.stringify(base), JSON.stringify(middle), JSON.stringify(top), JSON.stringify(tags), JSON.stringify(scenes), image, req.user ? req.user.id : null],
      function(err) {
        if (err) {
          console.error('生成香水失败:', err)
          return res.status(500).json({ message: '生成香水失败，请重试' })
        }

        const perfumeId = this.lastID

        // 如果用户已登录，添加到历史记录
        if (req.user) {
          db.run(
            'INSERT INTO userHistory (userId, perfumeId) VALUES (?, ?)',
            [req.user.id, perfumeId],
            (err) => {
              if (err) {
                console.error('添加历史记录失败:', err)
                // 不影响主流程，继续返回香水信息
              }
            }
          )
        }

        res.status(200).json({
          data: {
            id: perfumeId,
            name: perfumeName,
            description: description,
            scenes: scenes,
            tags: tags,
            image: image
          }
        })
      }
    )
  } catch (error) {
    console.error('生成香水失败:', error)
    res.status(500).json({ message: '生成香水失败，请重试' })
  }
})

// 生成香水名称
function generatePerfumeName() {
  const names = [
    '午夜花园',
    '阳光海岸',
    '森林晨露',
    '都市迷情',
    '梦幻星空',
    '海洋 breeze',
    '木质幽香',
    '花香四溢',
    '柑橘清新',
    '东方神秘'
  ]
  return names[Math.floor(Math.random() * names.length)]
}

// 生成香水描述
function generateDescription(base, middle, top) {
  return `这款香水融合了 ${top.join('、')} 的清新前调，${middle.join('、')} 的优雅中调，以及 ${base.join('、')} 的持久后调，营造出独特而迷人的香气。`
}

// 生成适合场景
function generateScenes() {
  const allScenes = ['约会', '晚宴', '商务', '休闲', '运动', '旅行', '派对', '婚礼']
  const scenes = []
  const count = Math.floor(Math.random() * 3) + 2 // 2-4 个场景
  
  while (scenes.length < count) {
    const scene = allScenes[Math.floor(Math.random() * allScenes.length)]
    if (!scenes.includes(scene)) {
      scenes.push(scene)
    }
  }
  
  return scenes
}

// 生成标签
function generateTags() {
  const allTags = ['优雅', '成熟', '清新', '持久', '浪漫', '神秘', '活力', '自然', '高贵', '独特']
  const tags = []
  const count = Math.floor(Math.random() * 3) + 2 // 2-4 个标签
  
  while (tags.length < count) {
    const tag = allTags[Math.floor(Math.random() * allTags.length)]
    if (!tags.includes(tag)) {
      tags.push(tag)
    }
  }
  
  return tags
}

// 生成图片 URL（实际项目中应该调用 AI 图像生成服务）
function generateImageUrl() {
  // 使用占位符图片
  return `https://via.placeholder.com/300`
}

module.exports = router

const mongoose = require('mongoose')

const userFavoriteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  perfumeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Perfume',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const UserFavorite = mongoose.model('UserFavorite', userFavoriteSchema)

module.exports = UserFavorite

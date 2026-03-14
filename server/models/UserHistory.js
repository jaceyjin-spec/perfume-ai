const mongoose = require('mongoose')

const userHistorySchema = new mongoose.Schema({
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

const UserHistory = mongoose.model('UserHistory', userHistorySchema)

module.exports = UserHistory

const mongoose = require('mongoose')

const perfumeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  base: {
    type: [String],
    required: true
  },
  middle: {
    type: [String],
    required: true
  },
  top: {
    type: [String],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  scenes: {
    type: [String],
    required: true
  },
  tags: {
    type: [String],
    required: true
  },
  image: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const Perfume = mongoose.model('Perfume', perfumeSchema)

module.exports = Perfume

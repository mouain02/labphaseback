const mongoose = require('mongoose');

const CarouselSchema = new mongoose.Schema(
  {
    title: String,
    image: String,
    order: Number,
    active: Boolean,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Carousel', CarouselSchema);

const Carousel = require('../Models/Carousel');

exports.addCarousel = async (req, res) => {
  try {
    const { title, image, order, active } = req.body;

    const carousel = new Carousel({
      title,
      image,
      order: order || 0,
      active: active !== undefined ? active : true,
    });

    await carousel.save();
    res.status(201).json({ success: true, carousel });
  } catch (error) {
    console.error('Error adding carousel:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getCarousels = async (req, res) => {
  try {
    const carousels = await Carousel.find().sort({ order: 1 });
    res.json({ success: true, carousels });
  } catch (error) {
    console.error('Error fetching carousels:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getActiveCarousels = async (req, res) => {
  try {
    const carousels = await Carousel.find({ active: true }).sort({ order: 1 });
    res.json({ success: true, carousels });
  } catch (error) {
    console.error('Error fetching active carousels:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.updateCarousel = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, image, order, active } = req.body;

    const carousel = await Carousel.findByIdAndUpdate(
      id,
      { title, image, order, active },
      { new: true }
    );

    if (!carousel) return res.status(404).json({ success: false, error: 'Carousel not found' });
    res.json({ success: true, carousel });
  } catch (error) {
    console.error('Error updating carousel:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.deleteCarousel = async (req, res) => {
  try {
    const { id } = req.params;
    const carousel = await Carousel.findByIdAndDelete(id);

    if (!carousel) return res.status(404).json({ success: false, error: 'Carousel not found' });
    res.json({ success: true, message: 'Carousel deleted' });
  } catch (error) {
    console.error('Error deleting carousel:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

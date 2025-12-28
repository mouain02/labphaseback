const express = require('express');
const router = express.Router();
const isAuth = require('../Middleware/isAuth');
const carouselController = require('../Controllers/Carousel');

router.get('/getCarousels', carouselController.getCarousels);
router.get('/getActiveCarousels', carouselController.getActiveCarousels);
router.post('/add', isAuth, carouselController.addCarousel);
router.put('/update/:id', isAuth, carouselController.updateCarousel);
router.delete('/delete/:id', isAuth, carouselController.deleteCarousel);

module.exports = router;

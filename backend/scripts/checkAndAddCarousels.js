const mongoose = require('mongoose');
const Carousel = require('../Models/Carousel');

// Load environment variables if using .env
require('dotenv').config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.DB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

const checkAndAddCarousels = async () => {
  try {
    await connectDB();

    // Check existing carousels
    const existingCarousels = await Carousel.find();
    console.log(`Found ${existingCarousels.length} existing carousel(s)`);
    
    if (existingCarousels.length > 0) {
      console.log('\nExisting Carousels:');
      existingCarousels.forEach((c, i) => {
        console.log(`${i + 1}. ${c.title} - Active: ${c.active} - Order: ${c.order}`);
      });
    }

    // Count active carousels
    const activeCarousels = await Carousel.find({ active: true });
    console.log(`\n${activeCarousels.length} active carousel(s) found`);

    if (activeCarousels.length === 0) {
      console.log('\nNo active carousels found. Adding sample carousels...');
      
      const sampleCarousels = [
        {
          title: 'Summer Tools Sale',
          image: 'https://via.placeholder.com/1200x300/FF6B6B/ffffff?text=Summer+Tools+Sale+-+Up+to+50%25+OFF',
          order: 1,
          active: true,
        },
        {
          title: 'Professional Grade Tools',
          image: 'https://via.placeholder.com/1200x300/4ECDC4/ffffff?text=Professional+Grade+Tools+-+Shop+Now',
          order: 2,
          active: true,
        },
        {
          title: 'DIY Essentials',
          image: 'https://via.placeholder.com/1200x300/45B7D1/ffffff?text=DIY+Essentials+-+Everything+You+Need',
          order: 3,
          active: true,
        },
        {
          title: 'New Arrivals',
          image: 'https://via.placeholder.com/1200x300/96CEB4/ffffff?text=New+Arrivals+-+Check+Them+Out',
          order: 4,
          active: true,
        },
      ];

      await Carousel.insertMany(sampleCarousels);
      console.log('✓ Successfully added 4 sample carousel slides!');
    } else {
      console.log('\n✓ Active carousels already exist. No need to add samples.');
    }

    mongoose.connection.close();
    console.log('\nDatabase connection closed.');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

checkAndAddCarousels();

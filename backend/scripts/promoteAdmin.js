require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Client = require('../Models/Client');

async function run() {
  const email = process.argv[2];
  if (!email) {
    console.error('Usage: node scripts/promoteAdmin.js <email>');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.DB_URI);
    const result = await Client.updateOne({ email }, { $set: { role: 'admin' } });
    if (result.matchedCount === 0) {
      console.log(`No user found with email ${email}`);
    } else {
      console.log(`User ${email} promoted to admin.`);
    }
  } catch (err) {
    console.error('Error promoting user:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

run();

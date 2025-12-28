const mongoose = require("mongoose");

const schema = mongoose.Schema;
const ClientSchema = new schema({
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    userName: {
        type: String,
        required: true
    },
    age: {
        type: Number,
    },
    phone: {
        type: Number,
        required: true
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    location: {
        type: String
    },
    photo: {
        type: String
    },
    description: {
        type: String
    },
    date: {
        type: Date
    },
    carteCategory: {
        type: Number
    },
    carteNumber: {
        type: Number
    },
    lastLogin: {
        type: Date,
        default: Date.now
    },
    preferredLanguage: {
        type: String,
        default: "fr"
    },
    communicationPreferences: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: true },
    },
    // Email verification fields
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    emailVerificationToken: {
        type: String
    },
    emailVerificationExpires: {
        type: Date
    },
    status: {
        type: String,
        enum: ["active", "inactive", "suspended", "deleted"],
        default: "active"
    },
    signUpDate: {
        type: Date,
        default: Date.now
    },
});

module.exports = mongoose.model("Client", ClientSchema);
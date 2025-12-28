const client = require("../Models/Client");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const crypto = require('crypto');
const { sendMail } = require('../utils/email');

exports.signUp = async (req, res) => {
    try {
      const { email, password} = req.body;
      const existingClient = await client.findOne({ email });
      if (existingClient) {
        return res.status(400).send({ msg: "Email already exists!" });
      }
      const isFirstUser = (await client.countDocuments()) === 0;
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newClient = new client(req.body);
      newClient.password = hashedPassword;
      newClient.role = isFirstUser ? "admin" : "user";

      // Email verification token
      const token = crypto.randomBytes(32).toString('hex');
      newClient.emailVerificationToken = token;
      newClient.emailVerificationExpires = new Date(Date.now() + 1000 * 60 * 60 * 24); // 24h
      newClient.isEmailVerified = false;

      await newClient.save();

      // Send verification email
      const baseUrl = process.env.APP_BASE_URL || 'http://localhost:3000';
      const verifyLink = `${baseUrl}/verify-email?token=${token}`;
      try {
        await sendMail({
          to: email,
          subject: 'Verify your email',
          html: `<p>Welcome!</p><p>Please verify your email by clicking <a href="${verifyLink}">this link</a>.</p>`
        });
      } catch (mailErr) {
        console.error('Failed to send verification email:', mailErr);
      }

      const authToken = jwt.sign({ _id: newClient._id }, process.env.SECRET_KEY, { expiresIn: "1h" });
      res.status(200).send({ msg: "User registered successfully! Check your email to verify your account.", newClient, token: authToken });
    } catch (error) {
      res.status(500).send({ msg: "Error on register", error });
    }
  };

  exports.signIn = async (req, res) => {
    try {
      const { email, password } = req.body;
      const foundClient = await client.find({ email });
      if (!foundClient[0]) {
        return res.status(400).send({ msg: "Email or password invalid!" });
      } else {
        const checkedPassword = await bcrypt.compare(password, foundClient[0].password);
        if (!checkedPassword) {
          return res.status(400).send({ msg: "Email or password invalid!" });
        } else {
          // Require email verification unless admin
          if (!foundClient[0].isEmailVerified && foundClient[0].role !== 'admin') {
            return res.status(403).send({ msg: 'Email not verified. Please check your inbox.' });
          }
          const token = jwt.sign({ _id: foundClient[0]._id }, process.env.SECRET_KEY, { expiresIn: "1h" });
          return res.status(200).send({ msg: "signIn successfully", foundClient, token });
        }
      }
    } catch (error) {
      res.status(500).send({ msg: "Error on signIn", error});
    }
  };

// Verify email via token
exports.verifyEmail = async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).send({ msg: 'Verification token is required' });
    const user = await client.findOne({ emailVerificationToken: token });
    if (!user) return res.status(400).send({ msg: 'Invalid verification token' });
    if (user.emailVerificationExpires && user.emailVerificationExpires < new Date()) {
      return res.status(400).send({ msg: 'Verification token expired. Please request a new one.' });
    }
    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();
    return res.status(200).send({ msg: 'Email verified successfully' });
  } catch (error) {
    res.status(500).send({ msg: 'Error verifying email', error });
  }
};

// Resend verification email
exports.resendVerification = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await client.findOne({ email });
    if (!user) return res.status(404).send({ msg: 'User not found' });
    if (user.isEmailVerified) return res.status(200).send({ msg: 'Email already verified' });
    const token = crypto.randomBytes(32).toString('hex');
    user.emailVerificationToken = token;
    user.emailVerificationExpires = new Date(Date.now() + 1000 * 60 * 60 * 24);
    await user.save();
    const baseUrl = process.env.APP_BASE_URL || 'http://localhost:3000';
    const verifyLink = `${baseUrl}/verify-email?token=${token}`;
    await sendMail({ to: email, subject: 'Verify your email', html: `<p>Click <a href="${verifyLink}">here</a> to verify your email.</p>` });
    return res.status(200).send({ msg: 'Verification email sent' });
  } catch (error) {
    res.status(500).send({ msg: 'Error resending verification email', error });
  }
};

  exports.deleteClient = async (req, res) => {
    try {
      const { _id } = req.params;
      await client.deleteOne({ _id });
      res.status(200).send({ msg: "User deleted successfully!" });
    } catch (error) {
      res.status(500).send({ msg: "Error deleting user", error });
    }
  };
  
  exports.resetPassword = async (req, res) => {
    try {
      const { _id } = req.params;
      const { newPassword } = req.body;
      if (!newPassword) {
        return res.status(400).send({ msg: "New password is required!" });
      }
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);
      await client.updateOne({ _id }, { $set: { password: hashedPassword }});
      res.status(200).send({ msg: "Password updated successfully!" });
    } catch (error) {
      res.status(500).send({ msg: "Error on updating password", error });
    }
  };

  exports.resetUserName = async (req, res) => {
    try {
      const { _id } = req.params;
      const { userName } = req.body;
      if (!userName) {
        return res.status(400).send({ msg: "New userName is required!" });
      }
      await client.updateOne({ _id }, { $set: { userName: userName }});
      res.status(200).send({ msg: "userName updated successfully!" });
    } catch (error) {
      res.status(500).send({ msg: "Error on updating userName", error });
    }
  };

  exports.getAllClients = async (req, res) => {
    try {
      const clients = await client.find({}, '-password');
      res.status(200).send(clients);
    } catch (error) {
      res.status(500).send({ msg: "Error getting clients", error });
    }
  };
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Please provide a username'],
      trim: true,
      maxlength: [50, 'Username cannot be more than 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 6,
      select: false, // Don't return password by default
    },
    role: {
      type: String,
      enum: ['user', 'professional'],
      default: 'user',
    },
    // Professional Specific Fields
    professionalDetails: {
      category: {
        type: String,
        enum: ['Beautician', 'Interior Design', 'Photography', 'Hotel'],
        required: function () {
          return this.role === 'professional';
        },
      },
      certificateURL: {
        type: String,
        required: function () {
          return this.role === 'professional';
        },
      },
      isValidated: {
        type: Boolean,
        default: false,
        required: function () {
          return this.role === 'professional';
        },
      },
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);

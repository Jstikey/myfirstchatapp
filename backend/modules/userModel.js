const mong = require("mongoose");

const userSchema = new mong.Schema({
  userName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  isAgree: {
    type: Boolean,
    required: true,
  },
});

const userModel = mong.model("user", userSchema);

module.exports = { userModel };

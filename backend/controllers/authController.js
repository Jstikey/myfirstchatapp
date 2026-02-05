const { userModel } = require("../modules/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerController = async (req, res) => {
  try {
    const { userName, email, isAgree, password } = req.body;
    const isUserExit = await userModel.findOne({ email });

    if (isUserExit) {
      return res.status(400).json({
        success: false,
        message:
          "user with same email or userName exists!!! try with another credentials",
      });
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await userModel.create({
      userName,
      email,
      isAgree,
      password: hashedPassword,
    });

    console.log(newUser);

    if (!newUser) {
      return res.status(200).json({
        success: false,
        message: "account creation failed try again",
      });
    } else {
      return res.status(201).json({
        success: true,
        message: "account creation successful",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: true,
      message: "some thing went wrong",
    });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password, isAgree } = req.body;

    const isUserExit = await userModel.findOne({ email });

    if (!isUserExit) {
      return res.status(404).json({
        success: false,
        message: "user! does not exit! please create an account",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, isUserExit.password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        success: false,
        message: "Wrong password",
      });
    }

    const accessToken = jwt.sign(
      { userName: isUserExit.userName, email: isUserExit.email },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "60m" },
    );

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
      sameSite: "strict",
      secure: true,
    });

    res.status(200).json({
      success: true,
      message: "logged in successful!!!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: true,
      message: "some thing went wrong",
    });
  }
};

const getUserInformation = (string) => {
  const accessToken = string
    .split(";")
    .find((value) => value.trim().startsWith("accessToken"))
    .split("=")[1];

  const decodedtoken = jwt.decode(accessToken);
  return decodedtoken;
};

const logoutController = async (req, res) => {
  try {
    res.clearCookie("accessToken", {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
      sameSite: "strict",
      secure: true,
    });

    res.status(200).json({
      success: true,
      message: "logged out successfully!",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: true,
      message: "some thing went wrong",
    });
  }
};
module.exports = {
  registerController,
  loginController,
  logoutController,
  getUserInformation,
};

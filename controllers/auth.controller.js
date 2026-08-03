const authService = require("../services/auth.service");
const db = require("../database");

// =======================
// SIGN UP
// =======================
exports.signup = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }

    // Email validation
    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: "Invalid email format",
      });
    }

    // Password validation
    if (password.length < 6) {
      return res.status(400).json({
        error: "Password must be at least 6 characters",
      });
    }

    const { data, error } = await authService.signUp(email, password);

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    return res.status(201).json(data);
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

// =======================
// LOGIN
// =======================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }

    const { data, error } = await authService.login(email, password);

    if (error) {
      return res.status(401).json({
        error: error.message,
      });
    }

    return res.status(200).json({
      message: "Login successful",
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
      user: data.user,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

// =======================
// LOGOUT
// =======================
exports.logout = async (req, res) => {
  try {
    const { error } = await authService.logout();

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    return res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      error: "Internal Server Error",
    });
  }
};

// =======================
// CURRENT USER
// =======================
exports.me = async (req, res) => {
  return res.status(200).json(req.user);
};

// =======================
// PROFILE
// =======================
exports.profile = async (req, res) => {
  try {
    const { rows } = await db.query(
      "SELECT * FROM tasks ORDER BY id"
    );

    res.status(200).json({
      user: req.user,
      tasks: rows,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      error: "Failed to load profile",
    });
  }
};
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // fake login (replace later with DB)
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password required"
      });
    }

    res.json({
      token: "test-token-123",
      user: {
        id: 1,
        email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Login failed"
    });
  }
};

export const registerUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    res.json({
      message: "User created",
      user: {
        id: 1,
        email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Register failed"
    });
  }
};
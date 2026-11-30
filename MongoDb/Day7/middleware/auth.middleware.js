const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  // validation
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).send({ msg: "No token provided" });
  }
  console.log(token);

  try {
    const decoded = jwt.verify(token, "coding"); // must match login secret
    console.log(decoded);

    req.body.userId = decoded.userId; // correct field from the payload
    next();
  } catch (error) {
    return res.status(401).send({ msg: "Invalid or expired token" });
  }
};

module.exports = { auth };

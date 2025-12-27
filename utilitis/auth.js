const jwt = require("jsonwebtoken");
const User = require("../models/user");
const jwt_secret="ram";
const generateTokenForUser = async (id) => {
    const user = await User.findById(id);
    const payload={
        id: user._id,
        email: user.email,
        fullname: user.fullname,
        role: user.role,
    }
   const token = jwt.sign(payload, jwt_secret);
    return token;

    }
    function validateToken(token) {
        return jwt.verify(token, jwt_secret);
    }

module.exports = {generateTokenForUser,validateToken};
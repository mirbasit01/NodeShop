const jwt = require("jsonwebtoken")
const secret = 'mirbasit01@123'

function setUser(user) {
    return jwt.sign(
        {
            _id: user._id,
            email: user.email,
            role: 'user'
        },
        secret)
}

function setAdmin(admin) {
    return jwt.sign(
        {
            email: admin.email,
            role: 'admin'
        },
        secret)
}

function getUser(token) {
    if (!token) return null
    try {
        return jwt.verify(token, secret)
    } catch (error) {
        return null
    }
}

module.exports = {
    setUser,
    setAdmin,
    getUser
}
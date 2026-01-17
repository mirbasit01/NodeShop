const { getUser } = require('../service/auth')

async function restrictToLoggedInUserOnly(req, res, next) {
    const userUid = req.headers['authorization']
    if (!userUid) return res.status(401).json({ error: 'Access denied' })
    const token = userUid.split('Bearer ')[1]
    const user = getUser(token)

    if (!user) return res.status(401).json({ error: 'Invalid token' })
    req.user = { ...user, id: user._id }; // Add id field for compatibility
    next()
}

async function restrictToAdminOnly(req, res, next) {
    const userUid = req.headers['authorization']
    if (!userUid) return res.status(401).json({ error: 'Access denied' })
    const token = userUid.split('Bearer ')[1]
    const user = getUser(token)

    if (!user || user.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' })
    }
    req.user = { ...user, id: user._id }; // Add id field for compatibility
    next()
}

async function checkAuth(req, res, next) {
    const userUid = req.headers['authorization']
    if (userUid) {
        const token = userUid.split('Bearer ')[1]
        if (token) {
            const user = getUser(token)
            if (user) {
                req.user = { ...user, id: user._id }; // Add id field for compatibility
            }
        }
    }
    next()
}

module.exports = {
    restrictToLoggedInUserOnly,
    restrictToAdminOnly,
    checkAuth
}
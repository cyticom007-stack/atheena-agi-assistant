const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// JWT secret key
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Register new user - DEMO MODE
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // For demo, always succeed
        const token = jwt.sign(
            { userId: 'demo-user-123', email: email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            success: true,
            message: 'User registered successfully (Demo Mode)',
            token,
            user: {
                id: 'demo-user-123',
                username: username,
                email: email,
                role: 'user'
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Failed to register user' });
    }
});

// User login - DEMO MODE
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // For demo, accept any email/password
        const token = jwt.sign(
            { userId: 'demo-user-123', email: email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            success: true,
            message: 'Login successful (Demo Mode)',
            token,
            user: {
                id: 'demo-user-123',
                username: 'DemoUser',
                email: email,
                role: 'user',
                preferences: {
                    voiceType: 'female',
                    responseSpeed: 5,
                    webSearch: true
                }
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Failed to login' });
    }
});

// Get current user - DEMO MODE
router.get('/me', async (req, res) => {
    // Return demo user always for demo mode
    res.json({
        success: true,
        user: {
            _id: 'demo-user-123',
            name: 'Demo User',
            email: 'demo@atheena.local',
            role: 'admin'
        }
    });
});

// Update user preferences - DEMO MODE
router.put('/preferences', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const { preferences } = req.body;

        // For demo, just return success
        res.json({
            success: true,
            message: 'Preferences updated successfully (Demo Mode)',
            user: {
                _id: decoded.userId,
                preferences: preferences
            }
        });

    } catch (error) {
        console.error('Update preferences error:', error);
        res.status(500).json({ error: 'Failed to update preferences' });
    }
});

// Logout (clear token on client side)
router.post('/logout', (req, res) => {
    try {
        // In a real implementation, you might want to add token to a blacklist
        res.json({
            success: true,
            message: 'Logout successful'
        });

    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({ error: 'Failed to logout' });
    }
});

// Password reset request
router.post('/password/forgot', async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // In a real implementation, you would send a password reset email
        // For now, return a success message
        res.json({
            success: true,
            message: 'Password reset email sent'
        });

    } catch (error) {
        console.error('Password forgot error:', error);
        res.status(500).json({ error: 'Failed to process password reset' });
    }
});

// Password reset
router.post('/password/reset', async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        // In a real implementation, you would verify the token
        // For now, find user by token (this is just a placeholder)
        const user = await User.findOne({ resetToken: token });
        if (!user) {
            return res.status(404).json({ error: 'Invalid token' });
        }

        // Update password
        user.password = newPassword;
        user.resetToken = undefined;
        await user.save();

        res.json({
            success: true,
            message: 'Password reset successfully'
        });

    } catch (error) {
        console.error('Password reset error:', error);
        res.status(500).json({ error: 'Failed to reset password' });
    }
});

// Middleware to verify token
function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
}

// DEMO MODE: Authentication disabled for all routes
// Apply authentication middleware to protected routes - DISABLED FOR DEMO
// router.use(authenticateToken);

// Protected routes (example)
router.get('/protected', (req, res) => {
    res.json({
        success: true,
        message: 'This is a protected route (DEMO MODE)',
        user: { _id: 'demo-user-123', email: 'demo@atheena.local' }
    });
});

module.exports = router;
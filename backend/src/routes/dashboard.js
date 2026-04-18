const express = require('express');
const router = express.Router();

// Get dashboard overview - DEMO MODE
router.get('/overview', async (req, res) => {
    try {
        // Mock data for demo
        res.json({
            success: true,
            data: {
                totalUsers: 1,
                activeConversations: 0,
                totalVoiceCommands: 0,
                systemHealth: 'healthy',
                recentActivity: [],
                userStats: {
                    active: 1,
                    inactive: 0
                }
            }
        });

    } catch (error) {
        console.error('Dashboard overview error:', error);
        res.status(500).json({ error: 'Failed to retrieve dashboard data' });
    }
});

// Get detailed analytics - DEMO MODE
router.get('/analytics', async (req, res) => {
    try {
        // Mock analytics data
        res.json({
            success: true,
            analytics: {
                voiceCommandsByDay: [],
                userEngagement: [],
                responseTimes: [],
                errorRates: []
            }
        });

    } catch (error) {
        console.error('Analytics error:', error);
        res.status(500).json({ error: 'Failed to retrieve analytics' });
    }
});

// Get user management data - DEMO MODE
router.get('/users', async (req, res) => {
    try {
        const { page = 1, limit = 10, search = '' } = req.query;

        // Mock user data
        const mockUsers = [{
            _id: 'demo-user-123',
            username: 'DemoUser',
            email: 'demo@atheena.local',
            role: 'admin',
            createdAt: new Date(),
            lastLogin: new Date()
        }];

        res.json({
            success: true,
            users: mockUsers,
            pagination: {
                current: 1,
                pages: 1,
                total: 1
            }
        });

    } catch (error) {
        console.error('Users error:', error);
        res.status(500).json({ error: 'Failed to retrieve users' });
    }
});

// Get system logs - DEMO MODE
router.get('/logs', async (req, res) => {
    try {
        const { type = 'all', page = 1, limit = 50 } = req.query;

        // Mock logs
        const sampleLogs = [
            { id: 1, type: 'system', message: 'Server started successfully', timestamp: new Date() },
            { id: 2, type: 'voice', message: 'User asked about weather', timestamp: new Date(Date.now() - 3600000) },
            { id: 3, type: 'user', message: 'New user registered', timestamp: new Date(Date.now() - 7200000) },
            { id: 4, type: 'error', message: 'Voice recognition failed', timestamp: new Date(Date.now() - 10800000) },
            { id: 5, type: 'system', message: 'Database connected', timestamp: new Date(Date.now() - 14400000) }
        ];

        const filteredLogs = type === 'all' 
            ? sampleLogs 
            : sampleLogs.filter(log => log.type === type);

        const paginatedLogs = filteredLogs.slice(0, parseInt(limit));

        res.json({
            success: true,
            logs: paginatedLogs,
            pagination: {
                current: parseInt(page),
                pages: Math.ceil(filteredLogs.length / limit),
                total: filteredLogs.length
            }
        });

    } catch (error) {
        console.error('Logs error:', error);
        res.status(500).json({ error: 'Failed to retrieve logs' });
    }
});

module.exports = router;
const express = require('express');
const router = express.Router();

// DEMO MODE SETTINGS - All endpoints return sample data without database

// Default demo preferences
const demoPreferences = {
    voiceType: 'female',
    responseSpeed: 5,
    webSearch: true,
    calendarSync: false,
    autoLock: false,
    theme: 'dark',
    notifications: true
};

// Get user settings
router.get('/user', async (req, res) => {
    res.json({
        success: true,
        settings: demoPreferences
    });
});

// Update user settings
router.put('/user', async (req, res) => {
    Object.assign(demoPreferences, req.body.preferences);
    res.json({
        success: true,
        message: 'Settings updated successfully',
        settings: demoPreferences
    });
});

// Get system settings
router.get('/system', async (req, res) => {
    const systemSettings = {
        voiceEngine: 'watson',
        maxConcurrentSessions: 100,
        responseTimeout: 30000,
        loggingLevel: 'info',
        autoSaveConversations: true,
        dataRetentionDays: 30,
        apiRateLimit: {
            windowMs: 15 * 60 * 1000,
            max: 100
        }
    };

    res.json({
        success: true,
        settings: systemSettings
    });
});

// Update system settings (admin only)
router.put('/system', async (req, res) => {
    res.json({
        success: true,
        message: 'System settings updated successfully',
        settings: req.body.settings
    });
});

// Get integration settings
router.get('/integrations', async (req, res) => {
    const integrations = {
        webSearch: demoPreferences.webSearch || false,
        calendarSync: demoPreferences.calendarSync || false,
        emailIntegration: false,
        cloudStorage: false,
        thirdPartyApis: []
    };

    res.json({
        success: true,
        integrations
    });
});

// Update integration settings
router.put('/integrations', async (req, res) => {
    if (req.body.integrations) {
        demoPreferences.webSearch = req.body.integrations.webSearch;
        demoPreferences.calendarSync = req.body.integrations.calendarSync;
    }
    
    res.json({
        success: true,
        message: 'Integration settings updated successfully',
        integrations: {
            webSearch: demoPreferences.webSearch,
            calendarSync: demoPreferences.calendarSync
        }
    });
});

// Get security settings
router.get('/security', async (req, res) => {
    const securitySettings = {
        voiceLock: demoPreferences.autoLock || false,
        twoFactorAuth: false,
        sessionTimeout: 30,
        dataEncryption: true,
        privacyMode: false
    };

    res.json({
        success: true,
        security: securitySettings
    });
});

// Update security settings
router.put('/security', async (req, res) => {
    if (req.body.security) {
        demoPreferences.autoLock = req.body.security.voiceLock;
    }
    
    res.json({
        success: true,
        message: 'Security settings updated successfully',
        security: {
            voiceLock: demoPreferences.autoLock,
            sessionTimeout: 30,
            dataEncryption: true
        }
    });
});

// Get voice preferences
router.get('/voice', async (req, res) => {
    const voicePreferences = {
        voiceType: demoPreferences.voiceType || 'female',
        responseSpeed: demoPreferences.responseSpeed || 5,
        pitch: demoPreferences.voiceType === 'male' ? 0.8 : demoPreferences.voiceType === 'female' ? 1.2 : 1.0,
        volume: 1.0,
        enableVoiceFeedback: true
    };

    res.json({
        success: true,
        voice: voicePreferences
    });
});

// Update voice preferences
router.put('/voice', async (req, res) => {
    if (req.body.voice) {
        demoPreferences.voiceType = req.body.voice.voiceType;
        demoPreferences.responseSpeed = req.body.voice.responseSpeed;
    }
    
    res.json({
        success: true,
        message: 'Voice preferences updated successfully',
        voice: {
            voiceType: demoPreferences.voiceType,
            responseSpeed: demoPreferences.responseSpeed
        }
    });
});

// Get all settings (combined)
router.get('/all', async (req, res) => {
    const allSettings = {
        user: demoPreferences,
        system: {
            voiceEngine: 'watson',
            maxConcurrentSessions: 100,
            responseTimeout: 30000,
            loggingLevel: 'info',
            autoSaveConversations: true,
            dataRetentionDays: 30
        },
        integrations: {
            webSearch: demoPreferences.webSearch || false,
            calendarSync: demoPreferences.calendarSync || false
        },
        security: {
            voiceLock: demoPreferences.autoLock || false,
            sessionTimeout: 30,
            dataEncryption: true
        },
        voice: {
            voiceType: demoPreferences.voiceType || 'female',
            responseSpeed: demoPreferences.responseSpeed || 5
        }
    };

    res.json({
        success: true,
        settings: allSettings
    });
});

module.exports = router;
const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    sessionId: {
        type: String,
        required: true,
        unique: true
    },
    messages: [{
        type: {
            type: String,
            enum: ['user', 'assistant', 'system'],
            required: true
        },
        content: {
            type: String,
            required: true
        },
        timestamp: {
            type: Date,
            default: Date.now
        },
        voiceData: {
            type: mongoose.Schema.Types.Mixed
        },
        metadata: {
            type: mongoose.Schema.Types.Mixed
        }
    }],
    status: {
        type: String,
        enum: ['active', 'completed', 'archived'],
        default: 'active'
    },
    duration: {
        type: Number,
        default: 0 // in seconds
    },
    analytics: {
        totalMessages: {
            type: Number,
            default: 0
        },
        userMessages: {
            type: Number,
            default: 0
        },
        assistantMessages: {
            type: Number,
            default: 0
        },
        systemMessages: {
            type: Number,
            default: 0
        },
        averageResponseTime: {
            type: Number,
            default: 0
        }
    },
    tags: [{
        type: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Add message to conversation
conversationSchema.methods.addMessage = function(message) {
    this.messages.push(message);
    this.analytics.totalMessages++;
    
    switch(message.type) {
        case 'user':
            this.analytics.userMessages++;
            break;
        case 'assistant':
            this.analytics.assistantMessages++;
            break;
        case 'system':
            this.analytics.systemMessages++;
            break;
    }

    // Update duration
    if (this.messages.length > 1) {
        const lastMessageTime = this.messages[this.messages.length - 2].timestamp;
        const currentTime = new Date();
        this.duration += (currentTime - lastMessageTime) / 1000;
    }

    return this.save();
};

// Get conversation summary
conversationSchema.methods.getSummary = function() {
    return {
        sessionId: this.sessionId,
        userId: this.userId,
        totalMessages: this.analytics.totalMessages,
        duration: this.duration,
        status: this.status,
        createdAt: this.createdAt,
        updatedAt: this.updatedAt
    };
};

module.exports = mongoose.model('Conversation', conversationSchema);
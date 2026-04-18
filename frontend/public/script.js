document.addEventListener('DOMContentLoaded', function() {
    // Initialize variables
    let recognition;
    let isListening = false;
    let currentUser = null;
    const API_BASE_URL = '/api';
    let sessionId = 'session-' + Date.now();

    // Initialize everything
    initializePage();

    function initializePage() {
        console.log('Initializing Atheena AGI Assistant...');
        initializeVoiceRecognition();
        initializeUptime();
        loadDashboardData();
        loadSettings();
        setupEventListeners();
        console.log('Atheena AGI Assistant initialized');
    }

    function initializeVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onstart = function() {
                isListening = true;
                updateListeningStatus(true);
            };

            recognition.onresult = function(event) {
                let transcript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    transcript += event.results[i][0].transcript;
                }
                if (transcript.trim()) {
                    handleUserMessage(transcript);
                }
            };

            recognition.onend = function() {
                isListening = false;
                updateListeningStatus(false);
            };

            recognition.onerror = function(event) {
                console.error('Speech recognition error:', event.error);
                isListening = false;
                updateListeningStatus(false);
            };
        }
    }

    function initializeUptime() {
        let uptimeSeconds = 0;
        setInterval(function() {
            uptimeSeconds++;
            updateUptimeDisplay(uptimeSeconds);
        }, 1000);
    }

    function setupEventListeners() {
        const startVoiceBtn = document.getElementById('startVoice');
        const stopVoiceBtn = document.getElementById('stopVoice');
        const navLinks = document.querySelectorAll('.nav-link');
        const searchLogsInput = document.getElementById('searchLogs');
        const logFilter = document.getElementById('logFilter');
        const responseSpeedInput = document.getElementById('responseSpeed');

        if (startVoiceBtn) startVoiceBtn.addEventListener('click', startListening);
        if (stopVoiceBtn) stopVoiceBtn.addEventListener('click', stopListening);

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                switchContent(targetId);
                if (targetId === 'logs') {
                    setTimeout(loadLogs, 100);
                }
            });
        });

        if (responseSpeedInput) {
            responseSpeedInput.addEventListener('input', function() {
                const speedValue = document.getElementById('speedValue');
                if (speedValue) speedValue.textContent = this.value + 'x';
            });
        }

        if (searchLogsInput) {
            searchLogsInput.addEventListener('input', function() {
                filterLogs();
            });
        }

        if (logFilter) {
            logFilter.addEventListener('change', function() {
                filterLogs();
            });
        }
    }

    function switchContent(contentId) {
        const contents = document.querySelectorAll('.content');
        contents.forEach(content => {
            content.classList.remove('active');
        });

        const selectedContent = document.getElementById(contentId);
        if (selectedContent) {
            selectedContent.classList.add('active');
        }

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + contentId) {
                link.classList.add('active');
            }
        });
    }

    // Voice Functions
    function startListening() {
        if (recognition && !isListening) {
            recognition.start();
            const startBtn = document.getElementById('startVoice');
            const stopBtn = document.getElementById('stopVoice');
            if (startBtn) startBtn.classList.add('hidden');
            if (stopBtn) stopBtn.classList.remove('hidden');
        }
    }

    function stopListening() {
        if (recognition && isListening) {
            recognition.stop();
            const startBtn = document.getElementById('startVoice');
            const stopBtn = document.getElementById('stopVoice');
            if (startBtn) startBtn.classList.remove('hidden');
            if (stopBtn) stopBtn.classList.add('hidden');
        }
    }

    function updateListeningStatus(isListening) {
        const listeningIndicator = document.getElementById('listeningIndicator');
        if (listeningIndicator) {
            listeningIndicator.classList.toggle('hidden', !isListening);
        }
    }

    function updateUptimeDisplay(seconds) {
        const uptime = document.getElementById('uptime');
        if (uptime) {
            const hours = Math.floor(seconds / 3600);
            const minutes = Math.floor((seconds % 3600) / 60);
            const secs = seconds % 60;
            uptime.textContent = 
                String(hours).padStart(2, '0') + ':' + 
                String(minutes).padStart(2, '0') + ':' + 
                String(secs).padStart(2, '0');
        }
    }

    function handleUserMessage(message) {
        addConversationItem(message, 'user');
        sendMessageToBackend(message);
    }

    function addConversationItem(message, type) {
        const conversation = document.getElementById('conversation');
        if (!conversation) return;

        const item = document.createElement('div');
        item.className = `conversation-item ${type}-message`;
        item.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-${type === 'user' ? 'user' : 'robot'}"></i>
            </div>
            <div class="message-content">${escapeHtml(message)}</div>
        `;
        conversation.appendChild(item);
        conversation.scrollTop = conversation.scrollHeight;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    async function sendMessageToBackend(message) {
        try {
            const response = await fetch(`${API_BASE_URL}/voice/process`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    voiceData: { text: message },
                    userId: currentUser?.id || 'demo-user-123',
                    sessionId: sessionId
                })
            });

            if (response.ok) {
                const data = await response.json();
                addConversationItem(data.response, 'assistant');
                speakResponse(data.response);
            } else {
                const assistantResponse = generateAssistantResponse(message);
                addConversationItem(assistantResponse, 'assistant');
                speakResponse(assistantResponse);
            }
        } catch (error) {
            console.error('API error:', error);
            const assistantResponse = generateAssistantResponse(message);
            addConversationItem(assistantResponse, 'assistant');
            speakResponse(assistantResponse);
        }
    }

    function generateAssistantResponse(userMessage) {
        const responses = [
            "I understand. How can I assist you further?",
            "That's interesting! Tell me more.",
            "I see. What would you like to do next?",
            "Got it. Is there anything else I can help with?",
            "Thank you for sharing that. How else may I assist you?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    function speakResponse(response) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(response);
            utterance.lang = 'en-US';

            const voiceType = document.getElementById('voiceType')?.value || 'female';
            const responseSpeed = document.getElementById('responseSpeed')?.value || '5';

            utterance.rate = parseFloat(responseSpeed) / 5;
            utterance.pitch = voiceType === 'male' ? 0.8 : voiceType === 'female' ? 1.2 : 1.0;

            speechSynthesis.speak(utterance);
        }
    }

    // Dashboard Functions
    async function loadDashboardData() {
        try {
            const response = await fetch(`${API_BASE_URL}/dashboard/overview`);
            if (response.ok) {
                const data = await response.json();
                updateDashboardUI(data.data);
            }
        } catch (error) {
            console.error('Failed to load dashboard data:', error);
        }
    }

    function updateDashboardUI(data) {
        if (data) {
            const activeSessions = document.getElementById('activeSessions');
            const tasksCompleted = document.getElementById('tasksCompleted');
            const insightsGenerated = document.getElementById('insightsGenerated');

            if (activeSessions) activeSessions.textContent = data.activeConversations || '0';
            if (tasksCompleted) tasksCompleted.textContent = data.totalVoiceCommands || '0';
            if (insightsGenerated) insightsGenerated.textContent = '0';
        }
    }

    // Settings Functions
    async function loadSettings() {
        try {
            const response = await fetch(`${API_BASE_URL}/settings/user`);
            if (response.ok) {
                const data = await response.json();
                applySettings(data.settings);
            }
        } catch (error) {
            console.error('Failed to load settings:', error);
        }
    }

    function applySettings(settings) {
        if (settings) {
            const voiceType = document.getElementById('voiceType');
            const responseSpeed = document.getElementById('responseSpeed');
            const webSearch = document.getElementById('webSearch');
            const autoLock = document.getElementById('autoLock');

            if (voiceType) voiceType.value = settings.voiceType || 'female';
            if (responseSpeed) responseSpeed.value = settings.responseSpeed || '5';
            if (webSearch) webSearch.checked = settings.webSearch !== false;
            if (autoLock) autoLock.checked = settings.autoLock === true;
        }
    }

    // Logs Functions
    async function loadLogs() {
        try {
            const response = await fetch(`${API_BASE_URL}/dashboard/logs`);
            if (response.ok) {
                const data = await response.json();
                displayLogs(data.logs || []);
            }
        } catch (error) {
            console.error('Failed to load logs:', error);
        }
    }

    function displayLogs(logs) {
        const logList = document.getElementById('logList');
        if (!logList) return;

        logList.innerHTML = '';
        logs.forEach(log => {
            const logItem = document.createElement('div');
            logItem.className = `log-item log-${log.type}`;
            logItem.setAttribute('data-type', log.type);
            logItem.setAttribute('data-message', log.message.toLowerCase());
            logItem.innerHTML = `
                <div class="log-icon">
                    <i class="fas fa-${getLogIcon(log.type)}"></i>
                </div>
                <div class="log-content">
                    <div class="log-message">${escapeHtml(log.message)}</div>
                    <div class="log-time">${new Date(log.timestamp).toLocaleString()}</div>
                </div>
            `;
            logList.appendChild(logItem);
        });
    }

    function filterLogs() {
        const searchInput = document.getElementById('searchLogs');
        const filterSelect = document.getElementById('logFilter');
        
        if (!searchInput || !filterSelect) return;

        const searchTerm = searchInput.value.toLowerCase();
        const filterType = filterSelect.value;
        
        const logItems = document.querySelectorAll('.log-item');
        logItems.forEach(item => {
            const logType = item.getAttribute('data-type');
            const logMessage = item.getAttribute('data-message');
            
            const matchesSearch = logMessage.includes(searchTerm);
            const matchesFilter = filterType === 'all' || logType === filterType;
            
            item.style.display = (matchesSearch && matchesFilter) ? 'flex' : 'none';
        });
    }

    function getLogIcon(type) {
        const icons = {
            'system': 'cog',
            'voice': 'microphone',
            'user': 'user',
            'error': 'exclamation-circle'
        };
        return icons[type] || 'circle';
    }

    // Load logs initially
    setTimeout(() => {
        loadLogs();
    }, 500);
});

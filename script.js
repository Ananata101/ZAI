// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    // Get references to all the necessary DOM elements
    const chatLog = document.getElementById('chat-log');
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const settingsBtn = document.getElementById('settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const closeBtn = document.querySelector('.close-btn');
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    const apiKeyInput = document.getElementById('api-key-input');
    const modelSelect = document.getElementById('model-select');

    let apiKey = '';
    let model = 'gpt-3.5-turbo';

    // --- Function to load settings from localStorage ---
    function loadSettings() {
        const savedApiKey = localStorage.getItem('apiKey');
        const savedModel = localStorage.getItem('model');
        if (savedApiKey) {
            apiKey = savedApiKey;
            apiKeyInput.value = apiKey;
        }
        if (savedModel) {
            model = savedModel;
            modelSelect.value = model;
        }
    }

    // --- Function to save settings to localStorage ---
    function saveSettings() {
        apiKey = apiKeyInput.value.trim();
        model = modelSelect.value;
        localStorage.setItem('apiKey', apiKey);
        localStorage.setItem('model', model);
        alert('Settings saved!');
        settingsModal.style.display = 'none';
    }

    // --- Function to add a message to the chat log ---
    function addMessage(message, sender) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', `${sender}-message`);
        messageElement.textContent = message;
        chatLog.appendChild(messageElement);
        // Scroll to the bottom of the chat log
        chatLog.scrollTop = chatLog.scrollHeight;
    }

    // --- Function to get AI response ---
    async function getAIResponse(userMessage) {
        if (!apiKey) {
            addMessage('Please set your API key in the settings.', 'ai');
            return;
        }

        const apiUrl = 'https://api.openai.com/v1/chat/completions';

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: model,
                    messages: [{ role: 'user', content: userMessage }]
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(`API Error: ${errorData.error.message}`);
            }

            const data = await response.json();
            const aiMessage = data.choices[0].message.content;
            addMessage(aiMessage, 'ai');

        } catch (error) {
            console.error('Error fetching AI response:', error);
            addMessage(`Error: ${error.message}`, 'ai');
        }
    }

    // --- Event Listener for the chat form submission ---
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the form from reloading the page
        const userMessage = userInput.value.trim();

        if (userMessage) {
            addMessage(userMessage, 'user');
            userInput.value = ''; // Clear the input field
            getAIResponse(userMessage);
        }
    });

    // --- Event Listeners for the settings modal ---
    settingsBtn.addEventListener('click', () => {
        settingsModal.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
        settingsModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            settingsModal.style.display = 'none';
        }
    });

    // --- Event Listener for saving settings ---
    saveSettingsBtn.addEventListener('click', saveSettings);

    // --- Load settings when the application starts ---
    loadSettings();
    addMessage("Hello! I'm Zai. How can I help you today?", 'ai');
});

document.addEventListener("DOMContentLoaded", () => {
    const chatBubble = document.getElementById("chat-bubble");
    const chatWindow = document.getElementById("chat-window");
    const closeBtn = document.getElementById("close-btn");
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages");

    // API endpoint for your backend
    const API_ENDPOINT = "http://127.0.0.1:8000/chat";

    // Toggle chat window visibility
    chatBubble.addEventListener("click", () => {
        chatWindow.classList.toggle("hidden");
    });

    closeBtn.addEventListener("click", () => {
        chatWindow.classList.add("hidden");
    });

    // Handle form submission
    chatForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const question = chatInput.value.trim();
        if (!question) return;

        // Display user's message
        addMessage(question, "user");
        chatInput.value = "";
        
        // Show typing indicator
        addMessage("...", "assistant", true);

        try {
            const response = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ question: question }),
            });

            if (!response.ok) {
                throw new Error("Network response was not ok.");
            }

            const data = await response.json();

            // Remove typing indicator and display bot's response
            removeTypingIndicator();
            addMessage(data.answer, "assistant");

        } catch (error) {
            console.error("Error:", error);
            removeTypingIndicator();
            addMessage("Sorry, something went wrong. Please try again.", "assistant");
        }
    });

    function addMessage(text, sender, isTyping = false) {
        const messageElement = document.createElement("div");
        messageElement.classList.add("message", sender);
        if (isTyping) {
            messageElement.classList.add("typing-indicator");
        }
        messageElement.textContent = text;
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll to bottom
    }

    function removeTypingIndicator() {
        const typingIndicator = chatMessages.querySelector(".typing-indicator");
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
});
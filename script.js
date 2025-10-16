// Constructor Function for Messages
function Message(text, sender) {
  this.text = text;
  this.sender = sender;
}

// Array to store all messages
let messages = [];

// DOM elements
const chatBox = document.getElementById("chat-box");
const inputField = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

// Event Listeners
sendBtn.addEventListener("click", sendMessage);
inputField.addEventListener("keypress", function (e) {
  if (e.key === "Enter") sendMessage();
});

// Function to send message
function sendMessage() {
  try {
    const text = inputField.value.trim();

    // Handle empty message using exception
    if (!text) {
      throw new Error("Message cannot be empty!");
    }

    // Create and store user message
    const userMessage = new Message(text, "User");
    messages.push(userMessage);
    appendMessage(userMessage);

    inputField.value = "";

    // Simulate bot reply after a delay
    setTimeout(() => {
      const replyText = getAutoReply();
      const botMessage = new Message(replyText, "Bot");
      messages.push(botMessage);
      appendMessage(botMessage);
    }, 1500);
  } catch (error) {
    alert(error.message);
  }
}

// Function to append a message node dynamically
function appendMessage(msg) {
  const messageDiv = document.createElement("div");
  messageDiv.textContent = msg.text;

  // Add common message class
  messageDiv.classList.add("message");

  // Dynamically add user or bot class
  if (msg.sender === "User") {
    messageDiv.classList.add("user");
  } else {
    messageDiv.classList.add("bot");
  }

  // Append message to chat box
  chatBox.appendChild(messageDiv);

  // Scroll to bottom automatically
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Function to generate random bot replies
function getAutoReply() {
  const replies = [
    "tell me more",
    "really?",
    "can you elaborate?",
    "good to hear that!",
    "i am fine too",
    "whats up?",
    "hello!",
    "how are you?",
    "That's interesting!",
    "Tell me more!",
    "I'm here to chat 😊",
    "Nice one!",
    "Haha, good point!",
    "Got it!",
    "Wow, that's hilarious! 😂",
    "You're full of surprises!",
    "Let's keep the fun going! 🎉",
    "Mind blown! 🤯",
    "That's epic!",
    "You're on fire today! 🔥",
    "LMAO, can't stop laughing!",
    "Share more juicy details! 🍿",
    "This chat is lit! 💥",
    "You're a genius! 🧠",
    "Let's turn up the excitement! 🚀"
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}

# 🤖 AI Chat Bot (Gemini API + MathJax Support)

## 📌 Project Overview

This project is a **web-based AI Chat Bot** that allows users to interact with an AI model using text and images. It integrates **Google Gemini API** for generating intelligent responses and supports **mathematical rendering using MathJax**.

The interface is designed to be clean, responsive, and interactive, making it suitable for learning, chatting, and experimenting with AI.

---

## 🚀 Features

* 💬 Real-time AI chat interaction
* 🧠 Powered by **Google Gemini API**
* 🖼️ Image input support (user can upload images)
* 📐 Math rendering using **MathJax**
* 🎨 Clean and responsive UI
* 📱 Mobile-friendly design
* ✨ Markdown-like formatting support:

  * **Bold text**
  * Headings
  * Bullet points
* 🔄 Smooth scrolling chat experience

---

## 🛠️ Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **API:** Google Generative Language API (Gemini)
* **Libraries:**

  * MathJax (for LaTeX rendering)

---

## 📂 Project Structure

```
AI-ChatBot/
│
├── index.html        # Main HTML file
├── style2.css        # Styling file
├── script2.js        # Core logic & API handling
├── ai.png            # AI avatar
├── user.png          # User avatar
├── img.svg           # Image upload icon
├── submit.svg        # Send button icon
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/sannikgarai/ChatBot.git
cd ChatBot
```

### 2. Add Your API Key

Open `script2.js` and replace:

```javascript
const API_KEY = "YOUR_API_KEY_HERE";
```

⚠️ **Important:** Never expose your API key in public repositories.

---

### 3. Run the Project

Simply open `index.html` in your browser:

```bash
start index.html
```

---

## 🧪 How It Works

1. User enters a message (and optionally uploads an image)
2. Data is sent to **Gemini API**
3. AI response is received and formatted:

   * Markdown → HTML conversion
   * Math expressions → LaTeX (MathJax rendering)
4. Response is displayed in the chat UI

---

## 📐 Math Support

You can type math expressions like:

```
$x^2 + y^2 = z^2$
```

or

```
$$\int_0^1 x^2 dx$$
```

They will render beautifully using MathJax.

---

## 🎯 Future Improvements

* 🔐 Secure backend for API key protection
* 🎙️ Voice input/output support
* 🧠 Chat history storage
* 🌙 Dark/Light theme toggle
* ⚡ Typing animation for AI responses

---

## ⚠️ Limitations

* API key is currently exposed in frontend (not secure for production)
* Depends on internet connectivity
* Limited error handling for API failures

---


## 📜 License

This project is open-source and available under the **MIT License**.

---

## 🙌 Acknowledgements

* Google Gemini API
* MathJax Library

---


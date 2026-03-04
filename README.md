# 🎤 Hybrid Voice LeetCode Coder

> Convert your voice into working C++ code on LeetCode using AI

Ever wished you could just **speak your logic** and see it turn into C++ code instantly? That's exactly what this does! 

This Chrome extension listens to your voice, understands your intent using AI, and injects clean C++ code directly into the LeetCode editor.

---

## ✨ Features

- **Voice-to-Code** - Speak naturally, get C++ code instantly
- **Strict Mode** - Direct transcription (OpenAI powered)  
- **Optimize Mode** - Improve existing code (Groq powered)
- **Auto-Inject** - Code appears in LeetCode editor automatically
- **Secure** - API keys stored locally, never exposed

---

## 🛠 Installation

### Quick Setup (2 minutes)

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/voice-hybrid-coder.git
   cd voice-hybrid-coder
   ```

2. **Load into Chrome**
   - Go to `chrome://extensions/`
   - Enable **Developer mode** (top-right)
   - Click **Load unpacked**
   - Select this folder

3. **Done!** 

---

## 🔑 Setup API Keys

### Step 1: Get Your API Keys

- **OpenAI**: https://platform.openai.com/api-keys
- **Groq**: https://console.groq.com/keys (Free tier available)

### Step 2: Configure the Extension

1. Right-click the extension icon
2. Click **Options**
3. Enter your API keys
4. Click **Save Settings**

---

## 🚀 How to Use

### Basic Workflow

1. Go to [LeetCode](https://leetcode.com)
2. Click the extension icon
3. Choose a mode:
   - **Strict Mode** → Voice → C++ code
   - **Optimize Mode** → Improve code
4. Click **Start Speaking**
5. Allow microphone access when prompted
6. Speak clearly and naturally
7. Code appears in the editor! 🎯

---

## 💬 Example Prompts

### Example 1: Create a Function
**You say:** "Create a function that takes two integers and returns their sum"

**You get:**
```cpp
int add(int a, int b) {
    return a + b;
}
```

### Example 2: Loop Through Array
**You say:** "Loop through the array and print each element"

**You get:**
```cpp
for (int i = 0; i < arr.size(); i++) {
    cout << arr[i] << endl;
}
```

✅ No robotic phrasing needed—just explain naturally!

---

## 🔐 Security

- API keys **never hardcoded** in source code
- Stored securely using **Chrome's storage API**
- Each user manages their **own credentials**
- `.env` files **not committed** to Git
- See [SECURITY.md](SECURITY.md) for more details

---

## 📁 Project Structure

```
voice-hybrid-coder/
├── manifest.json       # Chrome extension config
├── popup.html          # Extension UI
├── popup.js            # Core logic & voice handling
├── options.html        # API key settings page
├── options.js          # Settings handler
├── content.js          # LeetCode editor integration
├── style.css           # UI styling
├── SECURITY.md         # Security documentation
├── .gitignore          # Git ignore rules
├── .env.example        # API key template
└── README.md           # This file
```

---

## 🧯 Troubleshooting

### "Microphone permission denied"
**Solution:**
1. Go to `chrome://settings/content/microphone`
2. Find this extension and set to **Allow**
3. Reload the extension

### "Error: 429 (Rate Limit Exceeded)"
**Solution:**
- You've hit the free-tier API rate limit
- **Option 1:** Wait a few minutes and try again
- **Option 2:** Switch to Groq mode (much higher free limits)
- **Option 3:** Upgrade your API plan

### "No microphone found"
**Solution:**
1. Check Windows Settings → Privacy & Security → Microphone
2. Turn microphone **ON**
3. Set your mic as the default recording device
4. Restart Chrome

### "No speech detected"
**Solution:**
- Click "Start Speaking" again
- Speak louder and clearer
- Make sure there's no background noise

---

## 💰 API Costs

- **OpenAI gpt-4o-mini** → ~$0.0001 per request (Accurate, good for strict mode)
- **Groq llama3** → Free tier available (Fast, great for optimization)

Perfect for students practicing daily! 🎓

---

## 🤝 Contributing

I welcome contributions! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📜 License

MIT License - see LICENSE file for details

---


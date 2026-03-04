let mode = "strict";
let generatedCode = "";
let openaiApiKey = "";
let groqApiKey = "";
let strictBtn, optimizeBtn, startBtn, resultDiv;

document.addEventListener("DOMContentLoaded", () => {
  strictBtn = document.getElementById("strict");
  optimizeBtn = document.getElementById("optimize");
  startBtn = document.getElementById("start");
  resultDiv = document.getElementById("result");

  chrome.storage.sync.get(["openaiApiKey", "groqApiKey"], (result) => {
    if (result.openaiApiKey) openaiApiKey = result.openaiApiKey;
    if (result.groqApiKey) groqApiKey = result.groqApiKey;
  });

  strictBtn.onclick = () => {
    mode = "strict";
    strictBtn.classList.add("active");
    optimizeBtn.classList.remove("active");
  };

  optimizeBtn.onclick = () => {
    mode = "optimize";
    optimizeBtn.classList.add("active");
    strictBtn.classList.remove("active");
  };

  startBtn.onclick = () => {
    resultDiv.innerText = "🎤 Requesting microphone access...";
    
    // Request microphone permission from the browser
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        // Permission granted - stop the stream as we just needed permission
        stream.getTracks().forEach(track => track.stop());
        
        // Now try speech recognition
        initiateSpeechRecognition();
      })
      .catch(error => {
        resultDiv.innerText = `❌ Microphone access denied: ${error.message}\n\nPlease enable microphone access in Chrome settings for this extension.`;
        console.error('Permission Error:', error);
      });
  };

  function initiateSpeechRecognition() {
    if (!window.webkitSpeechRecognition && !window.SpeechRecognition) {
      resultDiv.innerText = "Error: Speech Recognition not supported in this browser.";
      return;
    }

    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;
    
    resultDiv.innerText = "🎤 Listening...";

    recognition.onerror = (event) => {
      const errorMessages = {
        'no-speech': 'No speech detected. Please try again.',
        'audio-capture': 'No microphone device found. Please check your microphone.',
        'not-allowed': 'Microphone permission denied. Please allow microphone access in Chrome settings.',
        'not-found': 'No microphone found. Please connect a microphone and try again.',
        'network': 'Network error. Please check your internet connection.',
        'aborted': 'Speech recognition was aborted.'
      };
      const message = errorMessages[event.error] || `Error: ${event.error}`;
      resultDiv.innerText = message;
      console.error('Speech Recognition Error:', event.error);
    };

    recognition.onstart = () => {
      resultDiv.innerText = "🎤 Listening...";
    };

    recognition.onend = () => {
      if (resultDiv.innerText === "🎤 Listening...") {
        resultDiv.innerText = "No speech detected. Please try again.";
      }
    };

    recognition.onresult = async (event) => {
      const speechText = event.results[0][0].transcript;
      resultDiv.innerText = "⏳ Processing...";

      if (mode === "strict") {
        await handleStrictMode(speechText);
      } else {
        await handleOptimizeMode(speechText);
      }
    };

    try {
      recognition.start();
    } catch (error) {
      resultDiv.innerText = `Error: ${error.message}`;
      console.error('Speech Recognition Start Error:', error);
    }
  }
});

async function handleStrictMode(text) {
  if (!openaiApiKey) {
    resultDiv.innerText = "Error: OpenAI API key not set. Please configure it in settings.";
    return;
  }

  const steps = text.split(/\.|then|next/);

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    if (!step.trim()) continue;

    try {
      resultDiv.innerText = `⏳ Processing step ${i + 1}/${steps.length}...`;
      
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + openaiApiKey
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: `
You are a strict syntax translator.
Convert instruction into C++.
Do NOT optimize.
Do NOT improve.
Do NOT reorder.
Return only code line.
              `
            },
            {
              role: "user",
              content: step.trim()
            }
          ]
        })
      });

      if (response.status === 429) {
        resultDiv.innerText = "⚠️ Rate limit exceeded. Please wait before trying again.";
        return;
      }

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`API Error ${response.status}: ${error.error?.message || 'Unknown error'}`);
      }

      const data = await response.json();
      const codeLine = data.choices[0].message.content;

      generatedCode += codeLine + "\n";

      chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        if (tabs[0]) {
          chrome.tabs.sendMessage(tabs[0].id, {
            type: "inject",
            code: codeLine
          }).catch(err => console.log("Content script not available"));
        }
      });

      // Add delay between API calls to avoid rate limiting
      if (i < steps.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

    } catch (error) {
      resultDiv.innerText = `❌ Error: ${error.message}`;
      console.error('API Error:', error);
      return;
    }
  }
  
  resultDiv.innerText = "✅ Done! Code generated.";
}

async function handleOptimizeMode(speechText) {
  if (!groqApiKey) {
    resultDiv.innerText = "Error: Groq API key not set. Please configure it in settings.";
    return;
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + groqApiKey
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          {
  role: "system",
  content: `
You are a competitive programming code optimizer.

Rules:
- Return ONLY the final optimized code.
- Do NOT explain.
- Do NOT provide alternatives.
- Do NOT provide multiple versions.
- Do NOT include markdown.
- Do NOT include comments.
- Return only pure compilable code.
`
},
          {
            role: "user",
            content: speechText.trim()
          }
        ],
        temperature: 0.2
      })
    });

    if (response.status === 429) {
      resultDiv.innerText = "⚠️ Rate limit exceeded. Please wait before trying again.";
      return;
    }

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`API Error ${response.status}: ${error.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    const optimizedCode = data.choices[0].message.content;
    resultDiv.innerText = "✅ Optimization complete:\n\n" + optimizedCode;

    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          type: "inject",
          code: optimizedCode
        }).catch(err => console.log("Content script not available"));
      }
    });
  } catch (error) {
    resultDiv.innerText = `❌ Error: ${error.message}`;
    console.error('API Error:', error);
  }
}
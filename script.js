const API_KEY = "AIzaSyDYUYHnZ1WrlAkncgI_mwgX2UGI4UFCprA";


async function askAI() {
    const question = document.getElementById("question").value;
    const answerDiv = document.getElementById("answer");

    
      
    if (!question) {
        answerDiv.innerText = "Please enter a question.";
        return;
    }

    answerDiv.innerText = "Thinking...";

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: question }]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        // SAFE CHECK
        if (!data.candidates || !data.candidates.length) {
            answerDiv.innerText = "No response from AI. Check API key.";
            return;
        }

        answerDiv.innerText =
            data.candidates[0].content.parts[0].text;

    } catch (error) {
        answerDiv.innerText = "Error connecting to AI.";
        console.error(error);
    }
}

function toggleMode() {
    const body = document.body;
    const btn = document.querySelector(".toggle-btn");

    if (body.classList.contains("light")) {
        body.classList.remove("light");
        body.classList.add("dark");
        btn.textContent = "☀️";
    } else {
        body.classList.remove("dark");
        body.classList.add("light");
        btn.textContent = "🌙";
    }
}

function startVoice() {
    if (!('webkitSpeechRecognition' in window)) {
        alert("Voice input not supported. Use Google Chrome.");
        return;
    }

    const recognition = new webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.start();

    recognition.onresult = function(event) {
        const speechText = event.results[0][0].transcript;
        document.getElementById("question").value = speechText;
    };

    recognition.onerror = function() {
        alert("Voice recognition error. Try again.");
    };
}

window.onload = function () {
    loadHistory();

    const answerBox = document.getElementById("answer");
    answerBox.innerText = "👋 Welcome to Campus Study Buddy!\nAsk me anything about studies or campus life.";
};


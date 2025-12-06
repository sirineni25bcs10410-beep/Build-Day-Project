// Initialize SpeechRecognition
window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.continuous = true;
recognition.interimResults = true;
recognition.lang = "en-US";

let isListening = false;

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const saveBtn = document.getElementById("saveBtn");
const output = document.getElementById("output");
const notesList = document.getElementById("notesList");

// Start Listening
startBtn.onclick = () => {
    if (!isListening) {
        recognition.start();
        isListening = true;
        startBtn.disabled = true;
        stopBtn.disabled = false;
    }
};

// Stop Listening
stopBtn.onclick = () => {
    if (isListening) {
        recognition.stop();
        isListening = false;
        startBtn.disabled = false;
        stopBtn.disabled = true;
    }
};

// On Speech Result
recognition.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
    }
    output.value = transcript;
};

// Save Note
saveBtn.onclick = () => {
    if (output.value.trim() === "") return;

    const noteDiv = document.createElement("div");
    noteDiv.className = "note";

    const text = document.createElement("span");
    text.textContent = output.value;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => noteDiv.remove();

    noteDiv.appendChild(text);
    noteDiv.appendChild(delBtn);
    notesList.appendChild(noteDiv);

    output.value = "";
};

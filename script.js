function searchGoogle() {
    let query = document.getElementById("searchInput").value;
    if (query !== "") {
        window.location.href = "https://www.google.com/search?q=" + query;
    }
}

function feelingLucky() {
    let query = document.getElementById("searchInput").value;
    if (query !== "") {
        window.location.href = "https://www.google.com/search?btnI=I&q=" + query;
    }
}

// Voice Search Implementation
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let isListening = false;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
        isListening = true;
        document.getElementById('voiceBtn').style.backgroundColor = '#4285f4';
        document.getElementById('voiceBtn').style.color = 'white';
    };

    recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcriptSegment = event.results[i][0].transcript;
            transcript += transcriptSegment;
        }
        document.getElementById('searchInput').value = transcript;
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        document.getElementById('voiceBtn').style.backgroundColor = '#e74c3c';
    };

    recognition.onend = () => {
        isListening = false;
        document.getElementById('voiceBtn').style.backgroundColor = '#3c4043';
        document.getElementById('voiceBtn').style.color = 'white';
    };
}

document.getElementById('voiceBtn').addEventListener('click', () => {
    if (SpeechRecognition) {
        if (isListening) {
            recognition.stop();
        } else {
            document.getElementById('searchInput').value = '';
            recognition.start();
        }
    } else {
        alert('Speech Recognition not supported in this browser');
    }
});

// Allow Enter key to search
document.getElementById('searchInput').addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        searchGoogle();
    }
});

// Image Search Implementation
document.getElementById('imageBtn').addEventListener('click', () => {
    document.getElementById('imageInput').click();
});

document.getElementById('imageInput').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const imageData = e.target.result;
            // Store in sessionStorage for processing
            sessionStorage.setItem('searchImage', imageData);
            // Redirect to Google Images with image
            window.location.href = 'https://www.google.com/searchbyimage?image_url=&encoded_image=' + encodeURIComponent(imageData);
        };
        reader.readAsDataURL(file);
    }
});
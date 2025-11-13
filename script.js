/* === (Poin 3: Menggunakan JavaScript) === */

// Poin 3: Variables (let/const)
// Memilih elemen dari HTML menggunakan 'const' karena elemen ini tidak akan berubah
const sendButton = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatWindow = document.getElementById('chat-window');

// Poin 3: Event Listeners
// 1. Event listener untuk tombol 'Kirim'
sendButton.addEventListener('click', handleSendMessage);

// 2. Event listener untuk tombol 'Enter' pada keyboard
userInput.addEventListener('keypress', function(event) {
    // Jika tombol yang ditekan adalah 'Enter' (kode 13)
    if (event.key === 'Enter') {
        handleSendMessage();
    }
});

// Poin 3: Functions
// Fungsi utama untuk menangani pengiriman pesan
function handleSendMessage() {
    // Poin 3: Variable (let)
    // Mengambil teks dari input user, 'let' karena nilainya akan berubah
    let userMessageText = userInput.value;

    // Pengecekan agar tidak mengirim pesan kosong
    if (userMessageText.trim() === "") {
        return; // Hentikan fungsi jika pesan kosong
    }

    // Poin 3: DOM Manipulation
    // Menampilkan pesan user di jendela chat
    appendMessage(userMessageText, 'user-message');

    // Mengosongkan input field setelah dikirim
    userInput.value = "";

    // Dapatkan respons dari bot
    let botResponseText = getBotResponse(userMessageText);

    // Simulasi bot sedang mengetik (delay 0.5 detik)
    setTimeout(() => {
        // Poin 3: DOM Manipulation
        // Menampilkan pesan bot di jendela chat
        appendMessage(botResponseText, 'bot-message');
    }, 500);
}

// Fungsi untuk menambahkan pesan baru ke jendela chat
function appendMessage(message, messageType) {
    // Poin 3: DOM Manipulation (createElement)
    const messageElement = document.createElement('div');
    messageElement.className = messageType; // 'user-message' or 'bot-message'
    messageElement.innerText = message;
    
    // Menambahkan elemen pesan baru ke dalam chatWindow
    chatWindow.appendChild(messageElement);
    
    // Auto-scroll ke pesan terbaru
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

/* === (Poin 4: Chatbot bisa menjawab 3 varian jawaban) === */
// Poin 3: Functions
function getBotResponse(userMessage) {
    // Mengubah pesan user menjadi huruf kecil agar tidak sensitif (misal: "Halo" dan "halo" sama)
    const message = userMessage.toLowerCase();

    // Poin 3: If-else statements
    // Di sinilah logika 3 varian jawaban (atau lebih) ditempatkan

    // Varian 1
    if (message.includes('halo') || message.includes('hai')) {
        return 'Halo juga! Ada yang bisa saya bantu hari ini?';
    } 
    // Varian 2
    else if (message.includes('terima kasih') || message.includes('makasih')) {
        return 'Sama-sama! Senang bisa membantu Anda.';
    } 
    // Varian 3
    else if (message.includes('siapa namamu') || message.includes('kamu siapa')) {
        return 'Saya adalah MySimpleBot, chatbot sederhana yang dibuat dengan JavaScript.';
    
    }
     // Varian 3
    else if (message.includes('siapa yang buat kamu') || message.includes('siapa pencipta kamu')) {
        return 'pencipta saya mas rendra.';
    
    }
    // Jawaban default (jika tidak ada yang cocok)
    else {
        return 'Maaf, saya tidak mengerti pertanyaan Anda. Saya masih dalam tahap belajar.';
    }
}

/* === (Poin 5: Website dapat berjalan tanpa error) === */
// Kode ini dirancang untuk berjalan tanpa error di browser modern.
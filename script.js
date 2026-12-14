// Sayfadaki gerekli HTML elemanlarını seçiyorum.
const themeToggle = document.getElementById("themeToggle");
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const characterCount = document.getElementById("characterCount");
const formFeedback = document.getElementById("formFeedback");

// 1. Tema düğmesine basıldığında sayfanın açık/koyu görünümünü değiştirir.
function toggleTheme() {
    const isLightTheme = document.body.classList.toggle("light-theme");

    if (isLightTheme) {
        themeToggle.textContent = "Switch to Dark Mode";
        themeToggle.setAttribute("aria-pressed", "true");
    } else {
        themeToggle.textContent = "Switch to Light Mode";
        themeToggle.setAttribute("aria-pressed", "false");
    }
}

// 2. Form alanlarını kontrol eder; eksik veya hatalı girişte gönderimi durdurur.
function validateForm(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formFeedback.classList.remove("error");

    if (name === "" || email === "" || message === "") {
        showFeedback("Please fill in all fields.", true);
    } else if (!emailPattern.test(email)) {
        showFeedback("Please enter a valid email address.", true);
    } else {
        // Bu ödevde sunucu bağlantısı yok; form verileri kaydedilmez veya gönderilmez.
        showFeedback("Form validation successful. Demo mode - no message sent.", false);
        contactForm.reset();
        updateCharacterCount();
    }
}

// 3. Mesaj alanına yazıldıkça karakter sayısını günceller.
function updateCharacterCount() {
    const currentLength = messageInput.value.length;
    const maxLength = messageInput.maxLength;

    characterCount.textContent = `${currentLength} / ${maxLength} characters`;

    if (currentLength >= maxLength) {
        characterCount.classList.add("limit-reached");
    } else {
        characterCount.classList.remove("limit-reached");
    }
}

// Formun altında kullanıcıya durum veya hata mesajı gösterir.
function showFeedback(message, isError) {
    formFeedback.textContent = message;
    formFeedback.classList.toggle("error", isError);
}

// Olay dinleyicileri, kullanıcı etkileşimlerini ilgili fonksiyonlara bağlar.
themeToggle.addEventListener("click", toggleTheme);
contactForm.addEventListener("submit", validateForm);
messageInput.addEventListener("input", updateCharacterCount);

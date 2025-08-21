document.addEventListener("DOMContentLoaded", function () {
    // Hitung hari
    const jadian = new Date("2025-06-22");
    const now = new Date();
    const selisih = Math.floor((now - jadian) / (1000 * 60 * 60 * 24));
    document.getElementById("dayCount").textContent = `Kita sudah bersama selama ${selisih} hari 💑 Walau aslinya jauh lebih lama sih mwehehe:3`;

    // Floating hearts
    const heartsContainer = document.getElementById("heartsContainer");
    setInterval(() => {
        const heart = document.createElement("span");
        heart.textContent = "💖";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heartsContainer.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }, 500);

    // Form Ucapan
    const form = document.getElementById("loveForm");
    const list = document.getElementById("messageList");
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("yourName").value;
        const msg = document.getElementById("yourMessage").value;
        const entry = document.createElement("p");
        entry.innerHTML = `<strong>${name}</strong>: ${msg}`;
        list.prepend(entry);
        form.reset();
    });

    // Tombol "enggak" kabur
    const noBtn = document.getElementById("noBtn");
    noBtn.addEventListener("mouseover", () => {
        const x = Math.random() * (window.innerWidth - 100);
        const y = Math.random() * (window.innerHeight - 50);
        noBtn.style.position = "absolute";
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    });

    document.getElementById("yesBtn").addEventListener("click", () => {
        alert("Awww 😍 Aku sayang kamu jugakkkkk!!🥰🥰🥰");
    });
});

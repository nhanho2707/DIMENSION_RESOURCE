// ===============================
// Simple Demo JavaScript File
// ===============================

// 1. Log ra console
console.log("✅ Script loaded successfully!");

// 2. Hàm chào người dùng
function greet(name) {
    return `Hello, ${name}! Welcome to my JS hosting 🚀`;
}

// 3. Hàm tính tổng
function sum(a, b) {
    return a + b;
}

// 4. Tự động chạy khi load
(function () {
    console.log(greet("Nhan"));
    console.log("Sum 5 + 7 =", sum(5, 7));
})();

// 5. Gắn vào window để gọi từ HTML
window.myScript = {
    greet,
    sum
};

// 6. Ví dụ tạo element trên web (nếu dùng trong HTML)
document.addEventListener("DOMContentLoaded", function () {
    const div = document.createElement("div");
    div.innerHTML = "🔥 JS loaded from GitHub Pages!";
    div.style.padding = "10px";
    div.style.background = "#222";
    div.style.color = "#fff";

    document.body.appendChild(div);
});
// ===== Theme Toggle =====
const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", theme);
});
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// ===== Fade-in on Scroll =====
const fadeElements = document.querySelectorAll(".fade");
const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -20px 0px" };

const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
    });
}, appearOptions);

fadeElements.forEach(el => appearOnScroll.observe(el));

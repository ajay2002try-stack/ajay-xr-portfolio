// Clock
const clock = document.getElementById("clock");
const showTime = () => {
  clock.textContent = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).format(new Date());
};
showTime();
setInterval(showTime, 30000);

// Fade in on scroll
const items = document.querySelectorAll(".reveal, .chapter .card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.02, rootMargin: "0px 0px -50px 0px" });
  items.forEach((item) => observer.observe(item));
} else {
  items.forEach((item) => item.classList.add("visible"));
}

// Soft light that follows the mouse on cards
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - box.left}px`);
    card.style.setProperty("--my", `${event.clientY - box.top}px`);
  });
});

// Short name intro, once per visit
const intro = document.querySelector(".intro");
let seen = false;
try { seen = sessionStorage.getItem("intro") === "1"; sessionStorage.setItem("intro", "1"); } catch (error) { /* storage blocked */ }
if (seen || location.hash) intro.remove();
else intro.addEventListener("animationend", (event) => { if (event.target === intro) intro.remove(); });

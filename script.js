const navLinks = document.querySelectorAll("nav a");
const path = window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  if (href === path) link.classList.add("active");
});

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const chatbotBtn = document.querySelector(".chatbot");
const chatWindow = document.querySelector(".chat-window");
if (chatbotBtn && chatWindow) {
  chatbotBtn.addEventListener("click", () => {
    chatWindow.classList.toggle("open");
  });
}

const slider = document.querySelector("[data-slider]");
if (slider) {
  const track = slider.querySelector(".testimonial-track");
  const slides = Array.from(slider.querySelectorAll(".testimonial-slide"));
  const prevBtn = slider.querySelector("[data-prev]");
  const nextBtn = slider.querySelector("[data-next]");
  const dotsWrap = slider.querySelector("[data-dots]");
  let currentIndex = 0;
  let timerId = null;

  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Đi tới cảm nhận ${index + 1}`);
    dot.addEventListener("click", () => {
      currentIndex = index;
      renderSlide();
      resetAutoPlay();
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function renderSlide() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    renderSlide();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    renderSlide();
  }

  function startAutoPlay() {
    timerId = window.setInterval(nextSlide, 4200);
  }

  function resetAutoPlay() {
    if (timerId) window.clearInterval(timerId);
    startAutoPlay();
  }

  prevBtn.addEventListener("click", () => {
    prevSlide();
    resetAutoPlay();
  });

  nextBtn.addEventListener("click", () => {
    nextSlide();
    resetAutoPlay();
  });

  slider.addEventListener("mouseenter", () => {
    if (timerId) window.clearInterval(timerId);
  });

  slider.addEventListener("mouseleave", () => {
    startAutoPlay();
  });

  renderSlide();
  startAutoPlay();
}

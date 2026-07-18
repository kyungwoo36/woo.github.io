// 로딩 화면 제거
window.addEventListener("load", () => {
  document.getElementById("loader").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 600);
});

// 패럴랙스 효과
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  document.querySelector(".parallax-text").style.transform =
    `translateY(${scrollY * 0.2}px)`;
  document.querySelector(".parallax-sub").style.transform =
    `translateY(${scrollY * 0.15}px)`;
});

// 페이지 전환 페이드
const sections = document.querySelectorAll(".fade-section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.2 });

sections.forEach(sec => observer.observe(sec));

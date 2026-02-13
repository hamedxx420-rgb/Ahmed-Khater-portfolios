
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("header nav a");
const yearSpan = document.getElementById("year");
const themeToggle = document.getElementById("themeToggle");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Theme toggle
function setTheme(isDark){
  document.body.classList.toggle('dark', isDark);
  themeToggle.textContent = isDark ? '☾' : '☀';
}
setTheme(true);

themeToggle.addEventListener("click", () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
});

// Observe sections to update active link
const observer = new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`header nav a[href="#${id}"]`);
    if (entry.isIntersecting && link){
      navLinks.forEach(a=>a.classList.remove('active'));
      link.classList.add('active');
    }
  });
}, { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 });
sections.forEach(sec=> observer.observe(sec));

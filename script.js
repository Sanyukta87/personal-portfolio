document.addEventListener("DOMContentLoaded", () => {

  // Typing effect
  new Typed("#typing-text", {
    strings: ["Portfolio", "Hi, I'm Sanyukta", "Full-Stack Developer"],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
  });

  // AOS
  AOS.init({
    duration: 1000,
    once: true
  });

  // Scroll progress bar
  window.addEventListener("scroll", () => {
    const scrolled =
      (window.scrollY /
        (document.body.scrollHeight - window.innerHeight)) *
      100;
    document.getElementById("scroll-progress").style.width = scrolled + "%";
  });

  // 🌗 DARK / LIGHT TOGGLE
  const toggleBtn = document.getElementById("theme-toggle");
  const icon = toggleBtn.querySelector("i");

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    // Icon switch
    if (document.body.classList.contains("light")) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
    }
  });

});


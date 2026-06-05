const reveals = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    reveals.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (sectionTop < windowHeight - 120) {
        section.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
  const circles = document.querySelectorAll(".circle-range");

  const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, {
    threshold: 0.5
  });

  circles.forEach((circle) => {
    circleObserver.observe(circle);
  });
const fills = document.querySelectorAll(".range-fill");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            const bar = entry.target;
            bar.style.width = bar.dataset.width;
        }
    });
}, {
    threshold: 0.4
});

fills.forEach(fill => {
    observer.observe(fill);
});

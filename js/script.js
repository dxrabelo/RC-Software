const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar?.classList.add("active");
  } else {
    navbar?.classList.remove("active");
  }
});


const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

hiddenElements.forEach((el) => observer.observe(el));


const counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {
  const updateCounter = () => {
    const target = Number(counter.getAttribute("data-target"));
    const current = Number(counter.innerText);

    const increment = target / 100;

    if (current < target) {
      counter.innerText = Math.ceil(current + increment);
      setTimeout(updateCounter, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
});


const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (!topBtn) return;

  if (window.scrollY > 300) {
    topBtn.style.display = "flex";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});


const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

menuBtn?.addEventListener("click", () => {
  menu?.classList.toggle("open");
});


document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu?.classList.remove("open");
  });
});


const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}


const title = document.querySelector(".hero h1");

if (title) {
  const text = title.textContent;
  title.textContent = "";

  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      title.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    }
  }

  typeWriter();
}

document.addEventListener("DOMContentLoaded", () => {

  const loader = document.getElementById("loader");

  window.addEventListener("load", () => {
    setTimeout(() => loader?.classList.add("hide"), 400);
  });

  setTimeout(() => loader?.classList.add("hide"), 2200);

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menuBtn");

  menuBtn?.addEventListener("click", () => nav?.classList.toggle("open"));

  document.querySelectorAll("nav a").forEach(a => {
    a.addEventListener("click", () => nav?.classList.remove("open"));
  });

  // TYPING ANIMATION
  const type = document.getElementById("typing");
  const words = ["TECHNOLOGY", "ARTIFICIAL INTELLIGENCE", "GAMING", "WEB PROJECTS"];

  let wi = 0, ci = 0, del = false;

  function typeLoop() {
    if (!type) return;

    const w = words[wi];
    type.textContent = w.slice(0, ci);

    if (!del && ci < w.length) {
      ci++;
      setTimeout(typeLoop, 85);
    } else if (!del) {
      del = true;
      setTimeout(typeLoop, 1100);
    } else if (ci > 0) {
      ci--;
      setTimeout(typeLoop, 35);
    } else {
      del = false;
      wi = (wi + 1) % words.length;
      setTimeout(typeLoop, 250);
    }
  }

  typeLoop();

  // SCROLL REVEAL
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach(e => observer.observe(e));
  } else {
    document.querySelectorAll(".reveal").forEach(e => e.classList.add("visible"));
  }

  // STARS
  const stars = document.getElementById("stars");

  if (stars) {
    for (let i = 0; i < 65; i++) {
      const s = document.createElement("i");
      s.className = "star";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.animationDelay = Math.random() * 4 + "s";
      stars.appendChild(s);
    }
  }

  // CURSOR GLOW
  const glow = document.querySelector(".cursor-glow");

  window.addEventListener("pointermove", e => {
    if (glow && e.pointerType === "mouse") {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    }
  });

  // PROFILE 3D
  const profile = document.getElementById("profile");

  if (profile && matchMedia("(hover:hover)").matches) {
    profile.addEventListener("mousemove", e => {
      const r = profile.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;

      profile.style.transform =
        `perspective(900px) rotateY(${x * 12 - 5}deg) rotateX(${-y * 10}deg)`;
    });

    profile.addEventListener("mouseleave", () => {
      profile.style.transform = "rotateY(-7deg) rotateX(4deg)";
    });
  }

  // GALLERY LIGHTBOX
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");

  function closeLightbox() {
    lb?.classList.remove("show");
    if (lbImg) lbImg.src = "";
  }

  document.querySelectorAll(".gallery button").forEach(b => {
    b.addEventListener("click", () => {
      const im = b.querySelector("img");
      if (!im?.naturalWidth || !lb || !lbImg) return;

      lbImg.src = b.dataset.img;
      lb.classList.add("show");
    });
  });

  document.getElementById("closeLightbox")?.addEventListener("click", closeLightbox);

  lb?.addEventListener("click", e => {
    if (e.target === lb) closeLightbox();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
  });

  // SCROLL PROGRESS
  const topBtn = document.getElementById("topBtn");
  const progress = document.getElementById("progress");

  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;

    if (progress) {
      progress.style.width = (max ? scrollY / max * 100 : 0) + "%";
    }

    topBtn?.classList.toggle("show", scrollY > 500);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  topBtn?.addEventListener("click", () => {
    scrollTo({ top: 0, behavior: "smooth" });
  });

  // ACTIVE NAVIGATION
  if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll("main section[id]");

    const navObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          document.querySelectorAll("nav a").forEach(a => {
            a.classList.toggle("active", a.hash === "#" + e.target.id);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach(s => navObs.observe(s));
  }

  // WELCOME TOAST
  try {
    if (!sessionStorage.getItem("kjWelcome")) {
      const t = document.getElementById("toast");

      setTimeout(() => t?.classList.add("show"), 1200);
      setTimeout(() => t?.classList.remove("show"), 4200);

      sessionStorage.setItem("kjWelcome", "1");
    }
  } catch (e) {}

  // SERVICE WORKER
  if (
    "serviceWorker" in navigator &&
    (location.protocol === "https:" || location.hostname === "localhost")
  ) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // ====================================
  // KJ ROSE GOLD GIFT EXPERIENCE
  // ====================================

  const gift = document.getElementById("kj-gift");

  if (gift) {

    const openButton = document.getElementById("kjGiftOpen");
    const prompt = document.getElementById("kjGiftPrompt");
    const instruction = document.getElementById("kjGiftInstruction");

    const panel = document.getElementById("kjGiftMessage");
    const line = document.getElementById("kjMessageLine");
    const subtitle = document.getElementById("kjMessageSubtitle");
    const category = document.getElementById("kjMessageCategory");
    const counter = document.getElementById("kjMessageCounter");

    const nextButton = document.getElementById("kjGiftNext");
    const prevButton = document.getElementById("kjGiftPrev");
    const closeButton = document.getElementById("kjGiftClose");

    if (
      openButton && prompt && instruction && panel &&
      line && subtitle && category && counter &&
      nextButton && prevButton && closeButton
    ) {

      const messages = [
        {
          category: "A THOUGHT FROM THE HEART",
          line: "Some feelings are too deep to explain.",
          subtitle: "And some stories are simply meant to be felt."
        },
        {
          category: "THE BEAUTY OF LIFE",
          line: "Not every beautiful soul has a beautiful journey.",
          subtitle: "Sometimes the strongest smiles hide the deepest stories."
        },
        {
          category: "A LITTLE REMINDER",
          line: "Never lose the kindness that makes you different.",
          subtitle: "The world needs more hearts that genuinely care."
        },
        {
          category: "ABOUT MEMORIES",
          line: "People may become memories, but feelings stay.",
          subtitle: "Some moments remain special, no matter how much time passes."
        },
        {
          category: "WITH LOVE & RESPECT",
          line: "If you are here, you are already part of a little story.",
          subtitle: "Thank you for giving a moment of your time. — Kiran Jadhav"
        }
      ];

      let currentIndex = 0;
      let opened = false;
      let openingTimer = null;

      function renderMessage() {
        const item = messages[currentIndex];

        counter.textContent =
          String(currentIndex + 1).padStart(2, "0") +
          " / " +
          String(messages.length).padStart(2, "0");

        category.textContent = item.category;
        line.textContent = item.line;
        subtitle.textContent = item.subtitle;

        line.style.animation = "none";
        subtitle.style.animation = "none";

        void line.offsetWidth;

        line.style.animation = "kjTextReveal .8s ease both";
        subtitle.style.animation = "kjTextReveal .9s ease both";

        prevButton.disabled = currentIndex === 0;

        nextButton.textContent =
          currentIndex === messages.length - 1
            ? "START AGAIN ↻"
            : "NEXT FEELING →";
      }

      function openGift() {
        if (opened) return;

        opened = true;

        gift.classList.add("opening");
        openButton.disabled = true;
        openButton.setAttribute("aria-expanded", "true");

        prompt.style.opacity = "0";
        instruction.style.opacity = "0";

        openingTimer = window.setTimeout(() => {
          panel.classList.add("visible");
          panel.setAttribute("aria-hidden", "false");

          renderMessage();

          panel.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }, 1000);
      }

      function closeGift() {
        window.clearTimeout(openingTimer);

        panel.classList.remove("visible");
        panel.setAttribute("aria-hidden", "true");

        gift.classList.remove("opening");

        openButton.disabled = false;
        openButton.setAttribute("aria-expanded", "false");

        prompt.style.opacity = "";
        instruction.style.opacity = "";

        opened = false;
        currentIndex = 0;

        openButton.focus();
      }

      // ONLY ONE OPEN HANDLER
      openButton.addEventListener("click", openGift);

      nextButton.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % messages.length;
        renderMessage();
      });

      prevButton.addEventListener("click", () => {
        if (currentIndex > 0) {
          currentIndex--;
          renderMessage();
        }
      });

      closeButton.addEventListener("click", closeGift);

      // iPHONE TOUCH SUPPORT
      openButton.style.touchAction = "manipulation";
      openButton.style.pointerEvents = "auto";

      gift.querySelectorAll(
        ".kj-gift-petal, .kj-gift-glow, .kj-gift-noise"
      ).forEach(el => {
        el.style.pointerEvents = "none";
      });

    }
  }

});

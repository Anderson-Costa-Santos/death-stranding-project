
gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

window.scrollTo(0, 0);

// Smooth scroll
const smoother = ScrollSmoother.create({
  wrapper: ".smooth-wrapper",
  content: ".smooth-content",
  smooth: 5,
  effects: true,
});




smoother.paused(true);

// ===== PRELOAD ANIMATION (COM SCROLL SEGURANÇA) =====
let userScrolledEarly = false;

// Bloqueia o scroll durante o preload
smoother.paused(true);

// Detecta scroll prematuro do usuário
const onEarlyScroll = () => {
  userScrolledEarly = true;
  gsap.to(".scroll-indicator", { opacity: 0, duration: 0.3, ease: "power2.out" });
  window.removeEventListener("wheel", onEarlyScroll);
  window.removeEventListener("touchmove", onEarlyScroll);
};
window.addEventListener("wheel", onEarlyScroll);
window.addEventListener("touchmove", onEarlyScroll);

gsap.to(".preload-image", {
  scale: 1.05,
  duration: 1.2,
  yoyo: true,
  repeat: 1,
  ease: "power1.inOut",
  onComplete: () => {
    // fade da preload
    gsap.to(".preload-image", {
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      onComplete: () => {
        // scroll automático para logo-scroll-section
        smoother.scrollTo(".logo-scroll-section", true, "power2.out", 1.5);

        // libera scroll do usuário
        smoother.paused(false);

        // se o usuário não rolou antes, mostra scroll-indicator após 3s
        if (!userScrolledEarly) {
          setTimeout(() => {
            gsap.to(".scroll-indicator", { opacity: 1, duration: 0.8, ease: "power2.out" });

            // detecta o primeiro scroll e esconde indicador
            const onUserScroll = () => {
              gsap.to(".scroll-indicator", { opacity: 0, duration: 0.3, ease: "power2.out" });
              window.removeEventListener("wheel", onUserScroll);
              window.removeEventListener("touchmove", onUserScroll);
            };
            window.addEventListener("wheel", onUserScroll);
            window.addEventListener("touchmove", onUserScroll);
          }, 3000);
        }
      }
    });
  }
});
// ===== TIMELINE PRINCIPAL =====
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".logo-scroll-section",
    start: "top top",
    end: "+=4000",
    scrub: 1.9,
    pin: true,
    pinSpacing: false,
    markers: false
  }
});

// 1️⃣ LOGO APARECE
tl.fromTo(".effect-logo",
  { opacity: 0, filter: "blur(20px)", scale: 0.85, duration: 3 },
  { opacity: 1, filter: "blur(0px)", scale: 1, duration: 3 }
)
  // 2️⃣ LOGO DESAPARECE
  .to(".effect-logo",
    { opacity: 0, filter: "blur(15px)", scale: 1.2, duration: 3 }
  )
  // 3️⃣ TÍTULO APARECE
  .fromTo(".title-text",
    { opacity: 0, filter: "blur(15px)", scale: 0.85, duration: 3 },
    { opacity: 1, filter: "blur(0px)", scale: 1, duration: 3 }
  )
  // 🔴 PAUSA NO SCROLL
  .to({}, { duration: 3 })
  // 4️⃣ TÍTULO DESAPARECE
  .to(".title-text",
    { opacity: 0, filter: "blur(15px)", scale: 1.2, duration: 3 }
  )
  // 🔴 MAIS UMA PAUSA
  .to({}, { duration: 0.5 })
  // 5️⃣ DESCRIÇÃO APARECE
  .fromTo(".description-text",
    { opacity: 0, filter: "blur(20px)", scale: 0.85, duration: 3 },
    { opacity: 1, filter: "blur(0px)", scale: 1, duration: 3 }
  )
  .to({}, { duration: 1.5 })
  // 4️⃣ DESCRIÇÃO DESAPARECE
  .to(".description-text",
    { opacity: 0, filter: "blur(20px)", scale: 1.2, duration: 3 }
  );

// H2 ANIMATION
tl.fromTo(".animate-h2",
  { opacity: 0, y: 50, scale: 0.95 },
  { opacity: 1, y: 0, scale: 1, duration: 2 }
);

gsap.from(".bg-sections h2", {
  opacity: 0,
  y: 80,
  filter: "blur(20px)",
  duration: 1.2,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".bg-sections",
    start: "top 70%",
    toggleActions: "play none none none"
  }
});



// ===== RAIN EFFECT =====
const canvas = document.getElementById("rain-canvas");
const ctx = canvas.getContext("2d");
let rainActive = false;
let drops = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

for (let i = 0; i < 120; i++) {
  drops.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    length: Math.random() * 20 + 10,
    speed: Math.random() * 4 + 4
  });
}

function drawRain() {
  if (!rainActive) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "rgba(255,255,255,0.25)";
  ctx.lineWidth = 1;
  drops.forEach(drop => {
    ctx.beginPath();
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x, drop.y + drop.length);
    ctx.stroke();
    drop.y += drop.speed;
    if (drop.y > canvas.height) {
      drop.y = -20;
      drop.x = Math.random() * canvas.width;
    }
  });
  requestAnimationFrame(drawRain);
}

ScrollTrigger.create({
  trigger: ".section-title2",
  start: "bottom 80%",
  onEnter: () => {
    rainActive = true;
    gsap.to("#rain-canvas", { opacity: 1, duration: 1.5 });
    drawRain();
  },
  onLeaveBack: () => {
    rainActive = false;
    gsap.to("#rain-canvas", { opacity: 0, duration: 0.8 });
  }
});

// ===== TESTIMONIALS =====
gsap.from(".testimonial", {
  opacity: 0,
  y: 80,
  filter: "blur(10px)",
  duration: 1.2,
  ease: "power3.out",
  stagger: 0.25,
  scrollTrigger: {
    trigger: ".testimonials",
    start: "top 70%",
    end: "top 30%"
  }
});

// ===== SPONSORS =====
const sponsorsTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".sponsors",
    start: "top 70%",
    end: "bottom 80%",
    toggleActions: "play none none none"
  }
});
sponsorsTl.fromTo(".sponsor-logos img",
  { opacity: 0, y: 50, filter: "brightness(0) invert(1) blur(12px)", scale: 0.9 },
  { opacity: 1, y: 0, filter: "brightness(0) invert(1) blur(0px)", scale: 1, duration: 1, stagger: 0.4, ease: "power3.out" }
);

ScrollTrigger.create({
  trigger: ".destinations",
  start: "top top",
  end: "+=800", // duração que você quer que a sessão fique “pinada”
  pin: true,
  pinSpacing: true, // mantém o espaço correto
  scrub: 1,         // se quiser desaceleração visual suave
});

gsap.from(".footer h2, .footer h4, .footer p", {
  opacity: 0,
  y: 60,
  filter: "blur(8px)",
  duration: 1,
  ease: "power3.out",
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".footer",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});

// ===== DESTINATIONS CARDS =====
gsap.utils.toArray(".destinations .card").forEach((card,i) => {
  gsap.fromTo(card,
    { opacity: 0, filter: "blur(15px)", y: 50 },
    {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: card,
        start: "top 75%",
        end: "top 25%",
        scrub: 2,
        markers: false,
        toggleActions: "play none none reverse"
      }
    });
});
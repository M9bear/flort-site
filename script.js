let step = 0;

const pages = ["start", "page1", "page2", "page3", "question", "final"];

const typedContent = {
  title1: "Sana neden bunu yaptım?",
  text1: "Çünkü sana sıradan bir şey göndermek istemedim. Biraz düşünüp, biraz uğraşıp, içimde kalan bir hissi daha güzel bir şeye çevirmek istedim.",

  title2: "Bazı insanlar farklı geliyor",
  text2: "Hayata sonradan giriyor ama sanki uzun zamandır varmış gibi hissettiriyor. Seninle ilgili en sevdiğim şeylerden biri de bu his zaten.",

  title3: "En sevdiğim taraf",
  text3: "Bir şeyleri zorlamadan güzel güzel yaşayabiliyor olmamız. Acele etmeden bile bu kadar iyi hissettirmesi bence başlı başına çok özel.",

  finalTitle: "Asıl mesele şu...",
  finalText1: "Sen fark etmeden insanın içine yerleşiyorsun.",
  finalText2: "Ve ben bu hissi gerçekten seviyorum."
};

function hideAllPages() {
  pages.forEach(id => {
    const el = document.getElementById(id);
    el.classList.remove("active");
    el.classList.add("hidden");
  });
}

function showPage(id) {
  hideAllPages();
  const page = document.getElementById(id);
  page.classList.remove("hidden");
  page.classList.add("active");
}

function nextPage() {
  if (step < pages.length - 1) {
    step++;
    showPage(pages[step]);
    runPageAnimations();
  }
}

function startExperience() {
  const music = document.getElementById("music");
  const btn = document.getElementById("musicBtn");

  music.play().then(() => {
    btn.innerText = "⏸";
  }).catch(() => {});

  step = 1;
  showPage("page1");
  runPageAnimations();
}

function restartSite() {
  step = 0;
  document.getElementById("replyBox").classList.add("hidden");
  document.getElementById("replyBox").innerText = "";
  showPage("start");
}

function answer(text) {
  const replyBox = document.getElementById("replyBox");
  replyBox.innerText = text;
  replyBox.classList.remove("hidden");
}

function checkPassword() {
  const password = document.getElementById("passwordInput").value.trim().toLowerCase();
  const errorText = document.getElementById("errorText");
  const music = document.getElementById("music");
  const btn = document.getElementById("musicBtn");

  if (password === "bahar") {
    document.getElementById("lockScreen").style.display = "none";
    errorText.innerText = "";

    music.play().then(() => {
      btn.innerText = "⏸";
    }).catch(() => {});
  } else {
    errorText.innerText = "yanlış şifre 😅";
  }
}

function toggleMusic() {
  const music = document.getElementById("music");
  const btn = document.getElementById("musicBtn");

  if (music.paused) {
    music.play().then(() => {
      btn.innerText = "⏸";
    }).catch(() => {});
  } else {
    music.pause();
    btn.innerText = "🎵";
  }
}

function typeWriter(elementId, text, speed = 26) {
  const el = document.getElementById(elementId);
  if (!el) return;

  el.textContent = "";
  let i = 0;

  function write() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(write, speed);
    }
  }

  write();
}

function runPageAnimations() {
  const current = pages[step];

  if (current === "page1") {
    typeWriter("title1", typedContent.title1, 35);
    setTimeout(() => typeWriter("text1", typedContent.text1, 18), 400);
  }

  if (current === "page2") {
    typeWriter("title2", typedContent.title2, 35);
    setTimeout(() => typeWriter("text2", typedContent.text2, 18), 400);
  }

  if (current === "page3") {
    typeWriter("title3", typedContent.title3, 35);
    setTimeout(() => typeWriter("text3", typedContent.text3, 18), 400);
  }

  if (current === "final") {
    typeWriter("finalTitle", typedContent.finalTitle, 35);
    setTimeout(() => typeWriter("finalText1", typedContent.finalText1, 20), 350);
    setTimeout(() => typeWriter("finalText2", typedContent.finalText2, 20), 1500);
  }
}

function createHearts() {
  const hearts = document.getElementById("hearts");
  if (!hearts) return;

  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = Math.random() > 0.5 ? "♥" : "♡";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 4 + 5) + "s";
    heart.style.fontSize = (Math.random() * 10 + 12) + "px";
    heart.style.opacity = Math.random() * 0.5 + 0.3;

    hearts.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 9000);
  }, 700);
}

document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("passwordInput");

  if (input) {
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        checkPassword();
      }
    });
  }

  createHearts();
});
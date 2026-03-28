// ---------- TYPEWRITER WELCOME ----------
const message = "✨ Welcome to Ravindra's IAS Institute – Premium Coaching! ✨";
let typeIndex = 0;
const speed = 100;

function typeWriter() {
  if (typeIndex < message.length) {
    document.getElementById("typewriter").innerHTML += message.charAt(typeIndex);
    typeIndex++;
    setTimeout(typeWriter, speed);
  }
}
window.addEventListener('load', typeWriter);

// ---------- HERO SLIDER ----------
let slides = document.querySelectorAll(".hero-slide");
let slideIndex = 0;
setInterval(() => {
  slides[slideIndex].classList.remove("active");
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add("active");
}, 4000);

// ---------- PARTICLES ----------
let p = document.getElementById("particles");
for (let i = 0; i < 60; i++) {
  let d = document.createElement("div");
  d.style.width = "4px";
  d.style.height = "4px";
  d.style.background = "#d4af37";
  d.style.position = "absolute";
  d.style.top = Math.random() * 100 + "%";
  d.style.left = Math.random() * 100 + "%";
  d.style.borderRadius = "50%";
  d.style.animation = `move ${5 + Math.random() * 10}s infinite`;
  p.appendChild(d);
}
let style = document.createElement("style");
style.innerHTML = `
@keyframes move {
  0% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0); }
}`;
document.head.appendChild(style);

// ---------- COURSE INQUIRY CHATBOT ----------
let chatState = {
  step: 0,       // 0: ask course, 1: ask preparation, 2: suggest batch, 3: ask budget
  course: "",
  preparingFor: "",
  batch: "",
  budget: 0
};

function toggleChat() {
  const c = document.getElementById("chatbox");
  c.style.display = c.style.display === "flex" ? "none" : "flex";
}

function sendMessage() {
  const input = document.getElementById("userInput");
  const msg = input.value.trim();
  if (msg === "") return;
  const body = document.getElementById("chatBody");

  // Show user message
  body.innerHTML += `<p class="user">${msg}</p>`;
  body.scrollTop = body.scrollHeight;
  input.value = "";

  setTimeout(() => {
    let botMsg = "";
    switch(chatState.step) {
      case 0:
        chatState.course = msg;
        chatState.step = 1;
        botMsg = `Awesome! Which exam are you preparing for in ${chatState.course}? (e.g., UPSC, SSC, JEE)`;
        break;

      case 1:
        chatState.preparingFor = msg;
        chatState.step = 2;
        botMsg = `Got it! For ${chatState.course} preparing for ${chatState.preparingFor}, which batch would you prefer? Morning, Evening, or Weekend?`;
        break;

      case 2:
        chatState.batch = msg;
        chatState.step = 3;
        botMsg = `Perfect! Lastly, what is your budget in INR (e.g., 25000)?`;
        break;

      case 3:
        chatState.budget = parseInt(msg.replace(/\D/g, '')) || 0;
        botMsg = getCourseRecommendation(chatState);
        highlightCourseCard(chatState.course);
        chatState.step = 0; // reset
        break;
    }

    body.innerHTML += `<p class="bot">${botMsg}</p>`;
    body.scrollTop = body.scrollHeight;
  }, 500);
}

// ---------- COURSE RECOMMENDATION ----------
function getCourseRecommendation(state) {
  let rec = `✨ Recommendation for you: ${state.course} (${state.preparingFor}) in ${state.batch} batch. `;
  if(state.budget < 10000){
    rec += `💰 Budget-friendly option. Approx ₹${state.budget}.`;
  } else if(state.budget < 30000){
    rec += `🏆 Standard package. Approx ₹${state.budget}.`;
  } else {
    rec += `🌟 Premium package with full features. Approx ₹${state.budget}.`;
  }
  return rec;
}

// ---------- HIGHLIGHT COURSE CARD ----------
function highlightCourseCard(courseName) {
  document.querySelectorAll('.card').forEach(card => {
    card.style.boxShadow = "0 0 10px rgba(212,175,55,0.6)";
    card.style.transform = "translateY(0)";
  });

  const cards = document.querySelectorAll('.card h3');
  cards.forEach(h3 => {
    if (h3.innerText.toLowerCase().includes(courseName.toLowerCase())) {
      h3.parentElement.style.boxShadow = "0 0 25px rgba(255,215,0,1), 0 0 50px rgba(212,175,55,0.9)";
      h3.parentElement.style.transform = "translateY(-10px)";
    }
  });
}

// ---------- SHOW LOGGED-IN USER ----------
const userName = sessionStorage.getItem("user_name");
if(userName){
  const welcomeDiv = document.getElementById("welcomeUser");
  if(welcomeDiv){
    welcomeDiv.innerText = "Welcome, " + userName + "!";
  }
}
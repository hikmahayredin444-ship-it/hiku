// 🌞 Greeting Based on Time (Home Page)
const hour = new Date().getHours();
let greeting;
if (hour < 12) greeting = "Good Morning 🌞";
else if (hour < 18) greeting = "Good Afternoon ☀️";
else greeting = "Good Evening 🌙";

if (window.location.pathname.includes("index.html")) {
 // 🌞 Greeting Based on Time (Home Page)
const hour = new Date().getHours();
let greeting;
if (hour < 12) greeting = "Good Morning 🌞";
else if (hour < 18) greeting = "Good Afternoon ☀️";
else greeting = "Good Evening 🌙";

if (window.location.pathname.includes("index.html")) {
  // 🌞 Greeting Based on Time (Home Page)
const hour = new Date().getHours();
let greeting;
if (hour < 12) greeting = "Good Morning 🌞";
else if (hour < 18) greeting = "Good Afternoon ☀️";
else greeting = "Good Evening 🌙";

if (window.location.pathname.includes("index.html")) {
 alert(greeting + ', Hikma welcomes you to her portfolio!');
}

// 🌸 Smooth Fade-in for All Pages
document.body.style.opacity = 0;
window.addEventListener("load", () => {
  document.body.style.transition = "opacity 1.5s ease-in-out";
  document.body.style.opacity = 1;

  // Animate Main Title
  const title = document.querySelector("h1");
  if (title) {
    title.style.transition = "all 1.5s ease";
    title.style.color = "#ff66b2";
    title.style.textShadow = "0 0 10px #ffb3d9, 0 0 20px #ff66b2";
  }
});

// 🌈 Glowing Menu Links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("mouseenter", () => {
    link.style.textShadow = "0 0 10px #ff99cc, 0 0 20px #ff66b2";
  });
  link.addEventListener("mouseleave", () => {
    link.style.textShadow = "none";
  });
});

// 💖 Button Click Animation
document.querySelectorAll("button, .btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.95)";
    btn.style.boxShadow = "0 0 20px #ff99cc";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
      btn.style.boxShadow = "none";
    }, 200);
  });
});

// 🩷 About Page Animation
if (window.location.pathname.includes("about.html")) {
  document.querySelectorAll("p, h3").forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(20px)";
    setTimeout(() => {
      el.style.transition = "all 1s ease";
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }, i * 200);
  });
}

// 💪 Skills Page Animation (Progress Bars)
if (window.location.pathname.includes("skills.html") || window.location.pathname.includes("skill.html")) {
  document.querySelectorAll("li").forEach((skill, i) => {
    skill.style.opacity = 0;
    skill.style.transform = "translateX(-30px)";
    setTimeout(() => {
      skill.style.transition = "all 0.8s ease";
      skill.style.opacity = 1;
      skill.style.transform = "translateX(0)";
    }, i * 150);
  });
}

// 🧠 Projects Page Animation
if (window.location.pathname.includes("projects.html") || window.location.pathname.includes("project.html")) {
  document.querySelectorAll(".project").forEach((proj, i) => {
    proj.style.opacity = 0;
    proj.style.transform = "scale(0.9)";
    setTimeout(() => {
      proj.style.transition = "all 0.8s ease";
      proj.style.opacity = 1;
      proj.style.transform = "scale(1)";
    }, i * 200);
  });
}

// 💌 Contact Page Animation
if (window.location.pathname.includes("contact.html")) {
  document.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("focus", () => {
      field.style.boxShadow = "0 0 10px #ff66b2";
    });
    field.addEventListener("blur", () => {
      field.style.boxShadow = "none";
    });
  });
}
}

// 🌸 Smooth Fade-in for All Pages
document.body.style.opacity = 0;
window.addEventListener("load", () => {
  document.body.style.transition = "opacity 1.5s ease-in-out";
  document.body.style.opacity = 1;

  // Animate Main Title
  const title = document.querySelector("h1");
  if (title) {
    title.style.transition = "all 1.5s ease";
    title.style.color = "#ff66b2";
    title.style.textShadow = "0 0 10px #ffb3d9, 0 0 20px #ff66b2";
  }
});

// 🌈 Glowing Menu Links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("mouseenter", () => {
    link.style.textShadow = "0 0 10px #ff99cc, 0 0 20px #ff66b2";
  });
  link.addEventListener("mouseleave", () => {
    link.style.textShadow = "none";
  });
});

// 💖 Button Click Animation
document.querySelectorAll("button, .btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.95)";
    btn.style.boxShadow = "0 0 20px #ff99cc";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
      btn.style.boxShadow = "none";
    }, 200);
  });
});

// 🩷 About Page Animation
if (window.location.pathname.includes("about.html")) {
  document.querySelectorAll("p, h3").forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(20px)";
    setTimeout(() => {
      el.style.transition = "all 1s ease";
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }, i * 200);
  });
}

// 💪 Skills Page Animation (Progress Bars)
if (window.location.pathname.includes("skills.html") || window.location.pathname.includes("skill.html")) {
  document.querySelectorAll("li").forEach((skill, i) => {
    skill.style.opacity = 0;
    skill.style.transform = "translateX(-30px)";
    setTimeout(() => {
      skill.style.transition = "all 0.8s ease";
      skill.style.opacity = 1;
      skill.style.transform = "translateX(0)";
    }, i * 150);
  });
}

// 🧠 Projects Page Animation
if (window.location.pathname.includes("projects.html") || window.location.pathname.includes("project.html")) {
  document.querySelectorAll(".project").forEach((proj, i) => {
    proj.style.opacity = 0;
    proj.style.transform = "scale(0.9)";
    setTimeout(() => {
      proj.style.transition = "all 0.8s ease";
      proj.style.opacity = 1;
      proj.style.transform = "scale(1)";
    }, i * 200);
  });
}

// 💌 Contact Page Animation
if (window.location.pathname.includes("contact.html")) {
  document.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("focus", () => {
      field.style.boxShadow = "0 0 10px #ff66b2";
    });
    field.addEventListener("blur", () => {
      field.style.boxShadow = "none";
    });
  });
}
}

// 🌸 Smooth Fade-in for All Pages
document.body.style.opacity = 0;
window.addEventListener("load", () => {
  document.body.style.transition = "opacity 1.5s ease-in-out";
  document.body.style.opacity = 1;

  // Animate Main Title
  const title = document.querySelector("h1");
  if (title) {
    title.style.transition = "all 1.5s ease";
    title.style.color = "#ff66b2";
    title.style.textShadow = "0 0 10px #ffb3d9, 0 0 20px #ff66b2";
  }
});

// 🌈 Glowing Menu Links
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("mouseenter", () => {
    link.style.textShadow = "0 0 10px #ff99cc, 0 0 20px #ff66b2";
  });
  link.addEventListener("mouseleave", () => {
    link.style.textShadow = "none";
  });
});

// 💖 Button Click Animation
document.querySelectorAll("button, .btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.95)";
    btn.style.boxShadow = "0 0 20px #ff99cc";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
      btn.style.boxShadow = "none";
    }, 200);
  });
});

// 🩷 About Page Animation
if (window.location.pathname.includes("about.html")) {
  document.querySelectorAll("p, h3").forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(20px)";
    setTimeout(() => {
      el.style.transition = "all 1s ease";
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }, i * 200);
  });
}

// 💪 Skills Page Animation (Progress Bars)
if (window.location.pathname.includes("skills.html") || window.location.pathname.includes("skill.html")) {
  document.querySelectorAll("li").forEach((skill, i) => {
    skill.style.opacity = 0;
    skill.style.transform = "translateX(-30px)";
    setTimeout(() => {
      skill.style.transition = "all 0.8s ease";
      skill.style.opacity = 1;
      skill.style.transform = "translateX(0)";
    }, i * 150);
  });
}

// 🧠 Projects Page Animation
if (window.location.pathname.includes("projects.html") || window.location.pathname.includes("project.html")) {
  document.querySelectorAll(".project").forEach((proj, i) => {
    proj.style.opacity = 0;
    proj.style.transform = "scale(0.9)";
    setTimeout(() => {
      proj.style.transition = "all 0.8s ease";
      proj.style.opacity = 1;
      proj.style.transform = "scale(1)";
    }, i * 200);
  });
}

// 💌 Contact Page Animation
if (window.location.pathname.includes("contact.html")) {
  document.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("focus", () => {
      field.style.boxShadow = "0 0 10px #ff66b2";
    });
    field.addEventListener("blur", () => {
      field.style.boxShadow = "none";
    });
  });
}
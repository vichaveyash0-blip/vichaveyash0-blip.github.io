const translations = {
  en:{
    "nav.about":"About","nav.skills":"Skills","nav.projects":"Projects","nav.education":"Education","nav.contact":"Contact",
    "hero.eyebrow":"ECE • EMBEDDED • IOT • AUTOMATION","hero.title":"Engineering practical","hero.titleAccent":"electronics & systems.","hero.text":"B.Tech Electronics & Communication Engineering student building focused experience in embedded systems, IoT monitoring, and industrial automation.","hero.projects":"View Projects","hero.resume":"Download Resume",
    "about.title":"About Me","about.p1":"I am Yash Vichave, an Electronics & Communication Engineering student from Nashik, Maharashtra. My interests are in embedded development, sensors, IoT monitoring, PLCs, and automation workflows.","about.p2":"I am continuing to build a technically credible portfolio through documented experiments, verifiable source code, and clear separation between academic work and completed implementations.",
    "skills.title":"Technical Skills","projects.title":"Projects Showcase","education.title":"Education & Roadmap","contact.title":"Contact"
  },
  hi:{
    "nav.about":"परिचय","nav.skills":"कौशल","nav.projects":"प्रोजेक्ट","nav.education":"शिक्षा","nav.contact":"संपर्क",
    "hero.eyebrow":"ECE • एम्बेडेड • IOT • ऑटोमेशन","hero.title":"व्यावहारिक इंजीनियरिंग","hero.titleAccent":"इलेक्ट्रॉनिक्स और सिस्टम.","hero.text":"इलेक्ट्रॉनिक्स एवं संचार इंजीनियरिंग का बी.टेक छात्र, एम्बेडेड सिस्टम, IoT मॉनिटरिंग और इंडस्ट्रीयल ऑटोमेशन में केंद्रित अनुभव विकसित कर रहा हूँ.","hero.projects":"प्रोजेक्ट देखें","hero.resume":"रिज्यूमे डाउनलोड",
    "about.title":"मेरे बारे में","about.p1":"मैं यश विचवे हूँ, महाराष्ट्र के नाशिक से इलेक्ट्रॉनिक्स एवं संचार इंजीनियरिंग का छात्र हूँ। मेरी रुचि एम्बेडेड विकास, सेंसर, IoT मॉनिटरिंग, PLC और ऑटोमेशन वर्कफ़्लो में है.","about.p2":"मैं प्रलेखित प्रयोगों, सत्यापन योग्य स्रोत कोड और शैक्षणिक कार्य तथा पूर्ण कार्यान्वयन के स्पष्ट अंतर के माध्यम से विश्वसनीय इंजीनियरिंग पोर्टफोलियो बना रहा हूँ.",
    "skills.title":"तकनीकी कौशल","projects.title":"प्रोजेक्ट प्रदर्शनी","education.title":"शिक्षा एवं रोडमैप","contact.title":"संपर्क"
  },
  mr:{
    "nav.about":"माझ्याबद्दल","nav.skills":"कौशल्ये","nav.projects":"प्रकल्प","nav.education":"शिक्षण","nav.contact":"संपर्क",
    "hero.eyebrow":"ECE • EMBEDDED • IOT • ऑटोमेशन","hero.title":"व्यावहारिक अभियांत्रिकी","hero.titleAccent":"इलेक्ट्रॉनिक्स आणि सिस्टम.","hero.text":"इलेक्ट्रॉनिक्स आणि कम्युनिकेशन इंजिनीअरिंगचा बी.टेक विद्यार्थी. Embeded सिस्टम, IoT मॉनिटरिंग आणि Industrial ऑटोमेशनमध्ये अनुभव विकसित करत आहे.","hero.projects":"प्रकल्प पहा","hero.resume":"रेझ्युमे डाउनलोड",
    "about.title":"माझ्याबद्दल","about.p1":"मी यश विचवे, महाराष्ट्रातील नाशिकचा इलेक्ट्रॉनिक्स आणि कम्युनिकेशन इंजिनीअरिंग विद्यार्थी आहे. Embedded development, sensors, IoT मॉनिटरिंग, PLC आणि ऑटोमेशनमध्ये माझी आवड आहे.","about.p2":"माहिती असलेली प्रयोगे, पडताळता येणारा स्रोत कोड आणि शैक्षणिक काम व पूर्ण implementation यातील स्पष्ट फरक ठेवून मी विश्वासार्ह पोर्टफोलिओ तयार करत आहे.",
    "skills.title":"तांत्रिक कौशल्ये","projects.title":"प्रकल्प प्रदर्शनी","education.title":"शिक्षण आणि रोडमैप","contact.title":"संपर्क"
  }
};

const language = document.querySelector("#language");
language.addEventListener("change", () => {
  const selected = language.value;
  document.documentElement.lang = selected;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[selected][key]) el.textContent = translations[selected][key];
  });
  localStorage.setItem("portfolio-language", selected);
});

const savedLanguage = localStorage.getItem("portfolio-language");
if (savedLanguage && translations[savedLanguage]) {
  language.value = savedLanguage;
  language.dispatchEvent(new Event("change"));
}

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name") || "").trim();
  const email = String(form.get("email") || "").trim();
  const message = String(form.get("message") || "").trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:vichaveyash0@gmail.com?subject=${subject}&body=${body}`;
});

document.querySelector("#year").textContent = new Date().getFullYear();


const translations = {
  en: {
    navHome: "Home",
    navAbout: "About",
    navSkills: "Skills",
    navServices: "Services",
    navProjects: "Projects",
    navContact: "Contact",

    heroEyebrow: "WELCOME TO MY PORTFOLIO",
    heroHello: "Hello, I'm",
    heroRole: "Creative Web Developer",
    heroDescription: "I build modern, creative and responsive websites that turn ideas into reality.",
    heroButton1: "Explore My Work",
    heroButton2: "Contact Me",
    heroLocation: "Based in Egypt",
    codeStatus: "Building something awesome...",

    aboutEyebrow: "GET TO KNOW ME",
    aboutTitle: "About Me",
    aboutSubtitle: "A little introduction about who I am.",
    aboutCardTitle: "I'm Youssef Amr",
    aboutText: "I'm a beginner web developer passionate about creating beautiful websites. I'm learning HTML and CSS, improving my skills, and working toward building professional web experiences.",
    aboutTag1: "Creative",
    aboutTag2: "Hardworking",
    aboutTag3: "Always Learning",

    skillsEyebrow: "WHAT I WORK WITH",
    skillsTitle: "My Skills",
    skillsSubtitle: "Technologies I'm learning and using.",
    htmlDescription: "Building the structure of websites.",
    cssDescription: "Styling and creating responsive designs.",
    jsDescription: "Currently learning interactive web development.",

    servicesEyebrow: "WHAT I CAN DO",
    servicesTitle: "My Services",
    servicesSubtitle: "Simple ideas, turned into beautiful websites.",
    service1Title: "Landing Pages",
    service1Text: "Modern landing pages for products, brands and businesses.",
    service2Title: "Business Websites",
    service2Text: "Clean websites that help businesses present their work online.",
    service3Title: "Responsive Design",
    service3Text: "Websites that work smoothly on phones, tablets and computers.",

    projectsEyebrow: "MY RECENT WORK",
    projectsTitle: "Featured Projects",
    projectsSubtitle: "A selection of projects I've been working on.",
    projectType1: "Fashion Website",
    project1Text: "A modern streetwear website concept for a local fashion brand in Alexandria.",
    projectType2: "E-commerce Concept",
    perfumeProjectName: "Perfume World",
    perfumePreview: "PERFUME WORLD",
    project2Text: "A classic bilingual perfume catalog displaying different brands and prices.",

    contactEyebrow: "LET'S WORK TOGETHER",
    contactTitle: "Have a project in mind?",
    contactText: "Have an idea for a website? Let's talk about it.",
    whatsappButton: "Contact me on WhatsApp",
    emailButton: "Send me an Email",

    footerText: "All rights reserved.",
    backTop: "Back to top ↑"
  },

  ar: {
    navHome: "الرئيسية",
    navAbout: "من أنا",
    navSkills: "مهاراتي",
    navServices: "خدماتي",
    navProjects: "أعمالي",
    navContact: "تواصل معي",

    heroEyebrow: "أهلاً بك في معرض أعمالي",
    heroHello: "أهلاً، أنا",
    heroRole: "مطور مواقع إبداعي",
    heroDescription: "أصمم مواقع عصرية وإبداعية ومتجاوبة، وأحوّل الأفكار إلى مواقع حقيقية.",
    heroButton1: "شاهد أعمالي",
    heroButton2: "تواصل معي",
    heroLocation: "مقيم في مصر",
    codeStatus: "أعمل على شيء رائع...",

    aboutEyebrow: "تعرف عليّ",
    aboutTitle: "من أنا",
    aboutSubtitle: "نبذة بسيطة عني.",
    aboutCardTitle: "أنا يوسف عمرو",
    aboutText: "أنا مطور مواقع مبتدئ، عندي شغف بتصميم مواقع جميلة ومميزة. أتعلم HTML وCSS، وأطور مهاراتي باستمرار عشان أقدر أقدم تجارب ويب احترافية.",
    aboutTag1: "مبدع",
    aboutTag2: "مجتهد",
    aboutTag3: "أتعلم باستمرار",

    skillsEyebrow: "التقنيات التي أستخدمها",
    skillsTitle: "مهاراتي",
    skillsSubtitle: "التقنيات التي أتعلمها وأستخدمها.",
    htmlDescription: "إنشاء الهيكل الأساسي للمواقع.",
    cssDescription: "تنسيق المواقع وتصميمها لتناسب جميع الشاشات.",
    jsDescription: "أتعلم حالياً تطوير المواقع التفاعلية.",

    servicesEyebrow: "ماذا أستطيع أن أقدم؟",
    servicesTitle: "خدماتي",
    servicesSubtitle: "أفكار بسيطة تتحول إلى مواقع جميلة.",
    service1Title: "صفحات الهبوط",
    service1Text: "تصميم صفحات عصرية للمنتجات والعلامات التجارية والشركات.",
    service2Title: "مواقع الشركات",
    service2Text: "مواقع منظمة تساعد الأنشطة التجارية على عرض خدماتها عبر الإنترنت.",
    service3Title: "تصميم متجاوب",
    service3Text: "مواقع تعمل بشكل ممتاز على الموبايل والتابلت والكمبيوتر.",

    projectsEyebrow: "أحدث أعمالي",
    projectsTitle: "مشاريعي المميزة",
    projectsSubtitle: "مجموعة من المشاريع التي عملت عليها.",
    projectType1: "موقع أزياء",
    project1Text: "تصميم موقع عصري لعلامة ملابس ستريت وير محلية في الإسكندرية.",
    projectType2: "متجر إلكتروني",
    perfumeProjectName: "عالم البرفانات",
    perfumePreview: "عالم البرفانات",
    project2Text: "كتالوج عطور بتصميم كلاسيكي، يعرض ماركات مختلفة وأسعارها باللغتين.",

    contactEyebrow: "لنعمل معاً",
    contactTitle: "هل لديك مشروع في ذهنك؟",
    contactText: "عندك فكرة لموقع؟ خلينا نتكلم عنها.",
    whatsappButton: "تواصل معي عبر واتساب",
    emailButton: "راسلني عبر الإيميل",

    footerText: "جميع الحقوق محفوظة.",
    backTop: "العودة للأعلى ↑"
  }
};

const languageBtn = document.getElementById("languageBtn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function changeLanguage(language) {
  const selectedLanguage = translations[language];

  if (!selectedLanguage) return;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (selectedLanguage[key] !== undefined) {
      element.textContent = selectedLanguage[key];
    }
  });

  languageBtn.textContent = language === "ar" ? "English" : "العربية";

  localStorage.setItem("portfolioLanguage", language);
}

const savedLanguage = localStorage.getItem("portfolioLanguage") || "en";
changeLanguage(savedLanguage);

languageBtn.addEventListener("click", () => {
  const currentLanguage = document.documentElement.lang;
  const newLanguage = currentLanguage === "en" ? "ar" : "en";

  changeLanguage(newLanguage);
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

document.getElementById("year").textContent = new Date().getFullYear();

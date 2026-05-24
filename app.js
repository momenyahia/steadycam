// translations.js - Localization dictionary for English and Arabic
const translations = {
  en: {
    navHome: "Home",
    navServices: "Services",
    navPricing: "Pricing Tiers",
    navPortfolio: "Our Work",
    navContact: "Let's Talk",
    heroTag: "Elevating Digital Brands",
    heroTitle: "Accelerate Your Business with Smart <span class='gradient'>Marketing</span>",
    heroDesc: "We craft cinematic media production and data-driven marketing campaigns to double your revenue and scale your sales in Egypt.",
    btnGetStarted: "Get Started",
    btnViewWork: "View Our Work",
    servicesTitle: "Our Core Expertise",
    servicesDesc: "Combining visual storytelling with high-performance digital marketing campaigns.",
    service1Title: "Performance Marketing",
    service1Desc: "High-ROAS paid advertising campaigns on Facebook, Instagram, Google, and TikTok to drive leads and sales.",
    service2Title: "Media Production",
    service2Desc: "Cinematic promotional videos, product photography, and high-engaging social reels that build trust.",
    service3Title: "Social Media Management",
    service3Desc: "Strategic content creation, community engagement, and page moderation to keep your brand active and alive.",
    pricingTitle: "Flexible Pricing Tiers",
    pricingDesc: "Choose the perfect package tailored for your business stage. No hidden fees.",
    portfolioTitle: "Featured Case Studies",
    portfolioDesc: "A glimpse of campaigns and visual production that achieved massive growth for our clients.",
    contactTitle: "Start Your Growth Journey",
    contactDesc: "Ready to scale your business? Fill out the form and our growth experts will contact you within 24 hours.",
    contactInfoHead: "Contact Info",
    contactInfoDesc: "Have questions? Reach out to us directly or schedule a free strategy session.",
    labelName: "Full Name",
    labelEmail: "Email Address",
    labelPhone: "Phone Number",
    labelPackage: "Select a Package",
    labelMsg: "Your Message (Optional)",
    placeholderName: "E.g., Momen Sherif",
    placeholderEmail: "E.g., info@steadycamegypt.com",
    placeholderPhone: "E.g., 01xxxxxxxxx",
    placeholderMsg: "Tell us about your business goals...",
    btnSubmit: "Send Message",
    footerDesc: "Steady Cam Agency - The media-driven performance marketing agency scaling local brands in Cairo, Egypt.",
    btnSelectPack: "Select Package",
    toastSuccess: "Thank you! Your message has been sent successfully. We will contact you soon.",
    toastError: "Please fill in all required fields."
  },
  ar: {
    navHome: "الرئيسية",
    navServices: "الخدمات",
    navPricing: "باقات الأسعار",
    navPortfolio: "أعمالنا",
    navContact: "تواصل معنا",
    heroTag: "ارتقِ بعلامتك التجارية رقمياً",
    heroTitle: "ضاعف مبيعات شركتك بـ <span class='gradient'>تسويق ذكي</span> ومبتكر",
    heroDesc: "نحن ندمج المحتوى البصري والسينمائي الإبداعي مع حملات الإعلانات المموّلة القائمة على الأرقام والتحليل لمضاعفة أرباحك في السوق المصري.",
    btnGetStarted: "ابدأ الآن",
    btnViewWork: "عرض أعمالنا",
    servicesTitle: "خدماتنا الأساسية",
    servicesDesc: "ندمج بين الإبداع البصري في صناعة الميديا وحملات التسويق الرقمي عالية الأداء.",
    service1Title: "الإعلانات الممولة والأداء",
    service1Desc: "إدارة وتوجيه الحملات الإعلانية على فيسبوك، إنستجرام، جوجل، وتيك توك لتحقيق أعلى عائد استثماري (ROAS).",
    service2Title: "صناعة الميديا والإنتاج",
    service2Desc: "إنتاج فيديوهات ترويجية سينمائية، تصوير منتجات احترافي، وصناعة فيديوهات قصيرة (Reels/TikTok) تخطف العين.",
    service3Title: "إدارة السوشيال ميديا",
    service3Desc: "كتابة المحتوى الإبداعي وتصميم المنشورات وإدارة الصفحات مع التفاعل اليومي لبناء جمهور وفيّ لعلامتك.",
    pricingTitle: "باقات أسعار مرنة ومحددة",
    pricingDesc: "اختر الباقة المثالية التي تناسب حجم ومرحلة عملك الحالية. بدون تكاليف خفية.",
    portfolioTitle: "أبرز قصص نجاحنا",
    portfolioDesc: "نظرة سريعة على الحملات والإنتاج الإبداعي الذي حقق نمواً كبيراً لمبيعات عملائنا.",
    contactTitle: "ابدأ رحلة نمو شركتك اليوم",
    contactDesc: "هل أنت جاهز لتطوير أعمالك؟ املأ الاستمارة وسيتواصل معك خبراء النمو لدينا خلال 24 ساعة.",
    contactInfoHead: "معلومات الاتصال",
    contactInfoDesc: "لديك استفسار؟ تواصل معنا مباشرة أو احجز جلسة استشارة تسويقية مجانية.",
    labelName: "الاسم بالكامل",
    labelEmail: "البريد الإلكتروني",
    labelPhone: "رقم الهاتف",
    labelPackage: "اختر الباقة المناسبة",
    labelMsg: "تفاصيل إضافية (اختياري)",
    placeholderName: "مثال: مؤمن شريف",
    placeholderEmail: "مثال: info@steadycamegypt.com",
    placeholderPhone: "مثال: 01xxxxxxxxx",
    placeholderMsg: "احكيلنا عن أهداف شركتك والمنتجات اللي بتسوقلها...",
    btnSubmit: "إرسال الطلب",
    footerDesc: "وكالة Steady Cam للتسويق - شريك النمو القائم على صناعة الميديا والإعلانات عالية الأداء للبراندات المحلية في مصر.",
    btnSelectPack: "اختر الباقة",
    toastSuccess: "تم إرسال طلبك بنجاح! شكرًا لتواصلك معنا وسنقوم بالرد عليك في أقرب وقت.",
    toastError: "برجاء ملء جميع الحقول المطلوبة بشكل صحيح."
  }
};

let currentLang = "ar"; // default to Arabic for Egyptian user

document.addEventListener("DOMContentLoaded", () => {
  // Setup Navigation Scroll Effect
  window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Mobile Menu Toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("nav");
  
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  // Handle active class on nav links during scroll
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.pageYOffset >= sectionTop - 150) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });

  // Initialize Data Dynamic Rendering
  renderPricing();
  renderPortfolio("all");
  updateLanguageElements();

  // Setup Language Switcher Action
  const btnLang = document.querySelector(".btn-lang");
  btnLang.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "ar" : "en";
    
    // Toggle body class for RTL
    if (currentLang === "ar") {
      document.body.classList.add("rtl");
      btnLang.innerHTML = '🌐 EN';
    } else {
      document.body.classList.remove("rtl");
      btnLang.innerHTML = '🌐 العربية';
    }
    
    updateLanguageElements();
    renderPricing();
    renderPortfolio(document.querySelector(".filter-btn.active").getAttribute("data-filter"));
    setupDropdownPackages();
  });

  // Setup Portfolio Filters
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const filter = btn.getAttribute("data-filter");
      renderPortfolio(filter);
    });
  });

  // Contact Form Submission Handling
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const packageVal = document.getElementById("clientPackage").value;
    
    if (!name || !phone) {
      showToast(translations[currentLang].toastError, "error");
      return;
    }
    
    // Simulation of success
    showToast(translations[currentLang].toastSuccess, "success");
    contactForm.reset();
  });
});

// Render Pricing Tiers Dynamic Grid
function renderPricing() {
  const grid = document.getElementById("pricingGrid");
  grid.innerHTML = "";
  
  agencyData.packages.forEach(pack => {
    const isPopular = pack.popular ? "popular" : "";
    const name = currentLang === "ar" ? pack.nameAr : pack.name;
    const desc = currentLang === "ar" ? pack.descriptionAr : pack.description;
    const period = currentLang === "ar" ? pack.periodAr : pack.period;
    const featuresList = currentLang === "ar" ? pack.featuresAr : pack.features;
    
    let featuresHTML = "";
    featuresList.forEach(feat => {
      featuresHTML += `<li><i class="fas fa-check-circle"></i> ${feat}</li>`;
    });
    
    const card = document.createElement("div");
    card.className = `pricing-card ${isPopular}`;
    card.innerHTML = `
      <div class="pricing-header">
        <h3>${name}</h3>
        <p>${desc}</p>
        <div class="price">
          ${pack.price}
          <span class="currency">${period}</span>
        </div>
      </div>
      <ul class="pricing-features">
        ${featuresHTML}
      </ul>
      <button class="btn-pricing" onclick="selectPackage('${pack.id}')">
        ${translations[currentLang].btnSelectPack}
      </button>
    `;
    grid.appendChild(card);
  });
}

// Render Portfolio items grid with category filter
function renderPortfolio(filter) {
  const grid = document.getElementById("portfolioGrid");
  grid.innerHTML = "";
  
  const filteredProjects = filter === "all" 
    ? agencyData.projects 
    : agencyData.projects.filter(p => p.category.toLowerCase().replace(/\s+/g, '-') === filter);
    
  filteredProjects.forEach(proj => {
    const title = currentLang === "ar" ? proj.titleAr : proj.title;
    const cat = currentLang === "ar" ? proj.categoryAr : proj.category;
    const desc = currentLang === "ar" ? proj.descAr : proj.desc;
    
    const card = document.createElement("div");
    card.className = "portfolio-card";
    card.innerHTML = `
      <div class="portfolio-img">
        <img src="${proj.image}" alt="${title}">
        <div class="portfolio-overlay"></div>
      </div>
      <div class="portfolio-body">
        <span class="portfolio-tag">${cat}</span>
        <h3>${title}</h3>
        <p>${desc}</p>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Update DOM texts based on selected language dictionary
function updateLanguageElements() {
  const dict = translations[currentLang];
  
  // Nav links
  document.getElementById("navHome").innerText = dict.navHome;
  document.getElementById("navServices").innerText = dict.navServices;
  document.getElementById("navPricing").innerText = dict.navPricing;
  document.getElementById("navPortfolio").innerText = dict.navPortfolio;
  document.getElementById("navContact").innerText = dict.navContact;
  
  document.getElementById("btnContactNav").innerText = dict.navContact;
  
  // Hero section
  document.getElementById("heroTagText").innerText = dict.heroTag;
  document.getElementById("heroTitle").innerHTML = dict.heroTitle;
  document.getElementById("heroDesc").innerText = dict.heroDesc;
  document.getElementById("btnGetStarted").innerText = dict.btnGetStarted;
  document.getElementById("btnViewWork").innerText = dict.btnViewWork;
  
  // Services
  document.getElementById("servicesTitle").innerText = dict.servicesTitle;
  document.getElementById("servicesDesc").innerText = dict.servicesDesc;
  document.getElementById("service1Title").innerText = dict.service1Title;
  document.getElementById("service1Desc").innerText = dict.service1Desc;
  document.getElementById("service2Title").innerText = dict.service2Title;
  document.getElementById("service2Desc").innerText = dict.service2Desc;
  document.getElementById("service3Title").innerText = dict.service3Title;
  document.getElementById("service3Desc").innerText = dict.service3Desc;
  
  // Pricing & Portfolio Section Headers
  document.getElementById("pricingTitle").innerText = dict.pricingTitle;
  document.getElementById("pricingDesc").innerText = dict.pricingDesc;
  document.getElementById("portfolioTitle").innerText = dict.portfolioTitle;
  document.getElementById("portfolioDesc").innerText = dict.portfolioDesc;
  
  // Portfolio Filters translations
  const filters = document.querySelectorAll(".filter-btn");
  filters[0].innerText = currentLang === "ar" ? "الكل" : "All Projects";
  filters[1].innerText = currentLang === "ar" ? "إعلانات مموّلة" : "Performance Marketing";
  filters[2].innerText = currentLang === "ar" ? "إنتاج ميديا" : "Media Production";
  filters[3].innerText = currentLang === "ar" ? "بناء الهوية" : "Branding";
  
  // Contact
  document.getElementById("contactTitle").innerText = dict.contactTitle;
  document.getElementById("contactDesc").innerText = dict.contactDesc;
  document.getElementById("contactInfoHead").innerText = dict.contactInfoHead;
  document.getElementById("contactInfoDesc").innerText = dict.contactInfoDesc;
  
  // Labels
  document.getElementById("labelName").innerText = dict.labelName;
  document.getElementById("labelEmail").innerText = dict.labelEmail;
  document.getElementById("labelPhone").innerText = dict.labelPhone;
  document.getElementById("labelPackage").innerText = dict.labelPackage;
  document.getElementById("labelMsg").innerText = dict.labelMsg;
  
  // Placeholders
  document.getElementById("clientName").placeholder = dict.placeholderName;
  document.getElementById("clientEmail").placeholder = dict.placeholderEmail;
  document.getElementById("clientPhone").placeholder = dict.placeholderPhone;
  document.getElementById("clientMsg").placeholder = dict.placeholderMsg;
  document.getElementById("btnSubmit").innerText = dict.btnSubmit;
  
  // Footer
  document.getElementById("footerDesc").innerText = dict.footerDesc;
  
  // Populate dropdown options
  setupDropdownPackages();
}

// Build the packages dropdown list dynamically in the contact form
function setupDropdownPackages() {
  const select = document.getElementById("clientPackage");
  select.innerHTML = "";
  
  // Default Option
  const defOpt = document.createElement("option");
  defOpt.value = "";
  defOpt.innerText = currentLang === "ar" ? "-- اختر باقة مناسبة --" : "-- Select Package --";
  select.appendChild(defOpt);
  
  agencyData.packages.forEach(pack => {
    const opt = document.createElement("option");
    opt.value = pack.id;
    opt.innerText = currentLang === "ar" ? `${pack.nameAr} (${pack.price} ج.م)` : `${pack.name} (${pack.price} EGP)`;
    select.appendChild(opt);
  });
}

// Custom interactive callback: Auto-fills the pricing package inside the contact form & scrolls down
function selectPackage(packageId) {
  const select = document.getElementById("clientPackage");
  select.value = packageId;
  
  // Smooth scroll to contact form section
  const contactSec = document.getElementById("contact");
  contactSec.scrollIntoView({ behavior: "smooth" });
  
  // Focus name field
  setTimeout(() => {
    document.getElementById("clientName").focus();
  }, 800);
}

// Visual Toast System for Form Action Status
function showToast(message, type) {
  // Remove existing toast if visible
  const oldToast = document.querySelector(".toast-popup");
  if (oldToast) oldToast.remove();
  
  const toast = document.createElement("div");
  toast.className = `toast-popup ${type}`;
  toast.innerText = message;
  
  // Styling rules for dynamic toast
  Object.assign(toast.style, {
    position: "fixed",
    bottom: "30px",
    left: "50%",
    transform: "translateX(-50%)",
    padding: "1rem 2rem",
    borderRadius: "10px",
    fontSize: "0.95rem",
    fontWeight: "600",
    color: "#fff",
    zIndex: "9999",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
    transition: "all 0.3s ease",
    background: type === "success" ? "#10B981" : "#EF4444"
  });
  
  document.body.appendChild(toast);
  
  // Auto-dismiss
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

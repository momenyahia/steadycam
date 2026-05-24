const agencyData = {
  packages: [
    {
      id: "starter-10k",
      name: "Starter Package",
      nameAr: "الباقة الفضية (10 آلاف)",
      price: 10000,
      period: "EGP / month",
      periodAr: "ج.م / شهرياً",
      description: "Essential social media presence with video content.",
      descriptionAr: "حضور أساسي لعلامتك على السوشيال ميديا مع إنتاج فيديو.",
      popular: false,
      accentColor: "#8B5CF6", // purple
      features: [
        "2 Videos Included",
        "13 Professional Designs",
        "15 Posts per Month",
        "Page Moderation (Inbox & Comments)",
        "Social Media Strategic Plan",
        "Social Media Page Management",
        "Media Buying & Ads Setup"
      ],
      featuresAr: [
        "إنتاج فيديوهات عدد 2",
        "تصميم 13 صورة احترافية",
        "15 منشوراً شهرياً",
        "إدارة الردود والرسائل والتعليقات",
        "إعداد خطة السوشيال ميديا",
        "إدارة صفحات السوشيال ميديا",
        "إدارة الحملات الإعلانية الممولة"
      ]
    },
    {
      id: "standard-15k",
      name: "Standard Package",
      nameAr: "الباقة الذهبية (15 ألف)",
      price: 15000,
      period: "EGP / month",
      periodAr: "ج.م / شهرياً",
      description: "More video power and custom stories to boost engagement.",
      descriptionAr: "محتوى مرئي أكثر واستوريز مخصصة لتفاعل أعلى.",
      popular: false,
      accentColor: "#3B82F6", // blue
      features: [
        "4 Videos Included",
        "10 Professional Designs",
        "15 Posts per Month",
        "15 Stories per Month",
        "Page Moderation (Inbox & Comments)",
        "Social Media Strategic Plan",
        "Social Media Page Management",
        "Media Buying & Ads Setup",
        "Ads Budget: 1,000 EGP Managed"
      ],
      featuresAr: [
        "إنتاج فيديوهات عدد 4",
        "تصميم 10 صور احترافية",
        "15 منشوراً شهرياً",
        "15 استوري شهرياً",
        "إدارة الردود والرسائل والتعليقات",
        "إعداد خطة السوشيال ميديا",
        "إدارة صفحات السوشيال ميديا",
        "إدارة الحملات الإعلانية الممولة",
        "تمويل إعلاني بقيمة 1,000 ج.م"
      ]
    },
    {
      id: "growth-20k",
      name: "Growth Package",
      nameAr: "الباقة الاحترافية (20 ألف)",
      price: 20000,
      period: "EGP / month",
      periodAr: "ج.م / شهرياً",
      description: "Designed for scaling brands requiring heavy video production and advertising.",
      descriptionAr: "الباقة المثالية للعلامات التجارية التي تتطلع للنمو وتتطلب إنتاج فيديو وتمويل مستمر.",
      popular: true,
      accentColor: "#06B6D4", // cyan
      features: [
        "8 Videos Included",
        "10 Professional Designs",
        "18 Posts per Month",
        "30 Stories per Month",
        "Page Moderation (Inbox & Comments)",
        "Social Media Strategic Plan",
        "Social Media Page Management",
        "Media Buying & Ads Setup",
        "Ads Budget: 2,000 EGP Managed"
      ],
      featuresAr: [
        "إنتاج فيديوهات عدد 8",
        "تصميم 10 صور احترافية",
        "18 منشوراً شهرياً",
        "30 استوري شهرياً",
        "إدارة الردود والرسائل والتعليقات",
        "إعداد خطة السوشيال ميديا",
        "إدارة صفحات السوشيال ميديا",
        "إدارة الحملات الإعلانية الممولة",
        "تمويل إعلاني بقيمة 2,000 ج.م"
      ]
    },
    {
      id: "advanced-40k",
      name: "Advanced Package",
      nameAr: "الباقة المتقدمة (40 ألف)",
      price: 40000,
      period: "EGP / month",
      periodAr: "ج.م / شهرياً",
      description: "Includes on-site shooting visits and high ad spend handling for maximum impact.",
      descriptionAr: "تشمل زيارات تصوير في مقر العميل وإدارة ميزانية إعلانية ضخمة للانتشار الأقصى.",
      popular: false,
      accentColor: "#EC4899", // pink
      features: [
        "8 - 10 Videos Included",
        "2 On-site Video/Photo Visits",
        "10 Professional Designs",
        "18 Posts per Month",
        "30 Stories per Month",
        "Page Moderation (Inbox & Comments)",
        "Social Media Strategic Plan",
        "Social Media Page Management",
        "Media Buying & Ads Setup",
        "Ads Budget: 8,000 EGP Managed"
      ],
      featuresAr: [
        "إنتاج 8 إلى 10 فيديوهات",
        "زيارتان تصوير ومونتاج بموقع العميل",
        "تصميم 10 صور احترافية",
        "18 منشوراً شهرياً",
        "30 استوري شهرياً",
        "إدارة الردود والرسائل والتعليقات",
        "إعداد خطة السوشيال ميديا",
        "إدارة صفحات السوشيال ميديا",
        "إدارة الحملات الإعلانية الممولة",
        "تمويل إعلاني بقيمة 8,000 ج.م"
      ]
    },
    {
      id: "elite-80k",
      name: "Ultimate Package",
      nameAr: "الباقة الشاملة / الماسية (80 ألف)",
      price: 80000,
      period: "EGP / month",
      periodAr: "ج.م / شهرياً",
      description: "A full-time videographer & photographer dedicated to your brand for full digital domination.",
      descriptionAr: "فريق تصوير وميديا مخصص لبراندك بالكامل مع ميزانية إعلانية ضخمة للسيطرة على السوق.",
      popular: false,
      accentColor: "#F59E0B", // gold
      features: [
        "Full Time Videographer & Photographer",
        "15 Professional Designs",
        "30 Posts per Month",
        "30 Stories per Month",
        "Page Moderation (Inbox & Comments)",
        "Social Media Strategic Plan",
        "Social Media Page Management",
        "Media Buying & Ads Setup",
        "Ads Budget: 20,000 EGP Managed"
      ],
      featuresAr: [
        "مصور وفوتوجرافر مخصص بدوام كامل",
        "تصميم 15 صورة احترافية",
        "30 منشوراً شهرياً",
        "30 استوري شهرياً",
        "إدارة الردود والرسائل والتعليقات",
        "إعداد خطة السوشيال ميديا",
        "إدارة صفحات السوشيال ميديا",
        "إدارة الحملات الإعلانية الممولة",
        "تمويل إعلاني بقيمة 20,000 ج.م"
      ]
    }
  ],
  projects: [
    {
      title: "E-Commerce ROAS Explosion",
      titleAr: "حملة مضاعفة مبيعات متجر إلكتروني",
      category: "Performance Marketing",
      categoryAr: "إعلانات مموّلة",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
      desc: "Boosted local apparel store sales by 4.2x ROAS in just 30 days using optimized Meta funnels.",
      descAr: "زيادة مبيعات متجر ملابس محلي بمعدل عائد على الإعلان 4.2x خلال 30 يوماً باستخدام قنوات بيع Meta المحسّنة."
    },
    {
      title: "Cinematic Food Production",
      titleAr: "إنتاج سينمائي لسلسلة مطاعم",
      category: "Media Production",
      categoryAr: "إنتاج مرئي وميديا",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80",
      desc: "Produced high-end video ads for a premium burger chain, generating over 1M organic views.",
      descAr: "إنتاج فيديو إعلاني سينمائي لسلسلة مطاعم برجر فاخرة، حقق أكثر من مليون مشاهدة مجانية."
    },
    {
      title: "Real Estate Lead Machine",
      titleAr: "جلب عملاء لشركة تطوير عقاري",
      category: "Lead Generation",
      categoryAr: "جلب عملاء مستهدفين",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80",
      desc: "Generated 350+ qualified property buying leads with an average cost per lead 40% lower than market average.",
      descAr: "توفير أكثر من 350 عميل محتمل جاد لشراء عقارات بتكلفة أقل بنسبة 40% من متوسط السوق."
    },
    {
      title: "Luxury Brand Identity",
      titleAr: "بناء هوية بصرية لعلامة فاخرة",
      category: "Branding",
      categoryAr: "هوية بصرية وتصميم",
      image: "https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=600&q=80",
      desc: "Full rebranding including logo design, visual style guides, and package designs for a cosmetics brand.",
      descAr: "إعادة بناء كاملة للهوية تشمل تصميم الشعار، دليل الهوية البصرية، وتغليف المنتجات لعلامة تجميل."
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = agencyData;
}

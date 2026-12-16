document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // תפריט מובייל
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  const closeMobileNav = () => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  };

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760 && !mobileNav.hidden) {
        closeMobileNav();
      }
    });
  }

  // סימון קישור ניווט פעיל בגלילה
  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 130;
    let currentId = sections[0]?.id || "";

    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const match = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", match);
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // אנימציות גלילה
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // בדיקת טעינת קבצי מדיה קיימים והסתרת סלוט ריק רק כשקובץ נטען בהצלחה
  const checkMediaSlot = (el) => {
    const placeholder = el.parentElement?.querySelector(".media-placeholder");
    if (!placeholder) return;

    const showPlaceholder = () => {
      el.style.display = "none";
      placeholder.style.display = "flex";
    };

    const showMedia = () => {
      placeholder.style.display = "none";
      el.style.display = "block";
    };

    if (el.tagName === "IMG") {
      if (el.complete && el.naturalWidth > 0) {
        showMedia();
      } else {
        showPlaceholder();
      }
      el.addEventListener("load", showMedia);
      el.addEventListener("error", showPlaceholder);
    } else if (el.tagName === "VIDEO") {
      showPlaceholder();
      el.addEventListener("loadeddata", showMedia);
      el.addEventListener("error", showPlaceholder);
    }
  };

  document.querySelectorAll("[data-fallback-hide='true']").forEach(checkMediaSlot);

  // סינון גלריה
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryCards = document.querySelectorAll(".gallery-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";

      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));

      galleryCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // מודאל גלריה
  const modal = document.getElementById("mediaModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  let lastFocusedEl = null;

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (modalBody) modalBody.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!modal || !modalTitle || !modalBody) return;
      lastFocusedEl = btn;
      const title = btn.getAttribute("data-modal-title") || "SHALEV ARZUAN";
      const src = btn.getAttribute("data-modal-src") || "";
      const type = btn.getAttribute("data-modal-type") || "image";

      modalTitle.textContent = title;
      modalBody.innerHTML = "";

      if (type === "video") {
        const vid = document.createElement("video");
        vid.src = src;
        vid.controls = true;
        vid.autoplay = true;
        vid.playsInline = true;
        vid.addEventListener("error", () => {
          modalBody.innerHTML = `<p style="margin:0;color:#a6aebc;">הקובץ <code>${src}</code> טרם הועלה לתיקיית הפרויקט.</p>`;
        });
        modalBody.appendChild(vid);
      } else {
        const img = document.createElement("img");
        img.src = src;
        img.alt = title;
        img.addEventListener("error", () => {
          modalBody.innerHTML = `<p style="margin:0;color:#a6aebc;">הקובץ <code>${src}</code> טרם הועלה לתיקיית הפרויקט.</p>`;
        });
        modalBody.appendChild(img);
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      modalClose?.focus();
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && !modal.hidden) {
        closeModal();
      } else if (mobileNav && !mobileNav.hidden) {
        closeMobileNav();
      }
    }
  });

  // טופס פניות עסקיות ושיתופי פעולה
  const businessForm = document.getElementById("businessForm");
  const formStatus = document.getElementById("formStatus");

  businessForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("senderName");
    const emailInput = document.getElementById("senderEmail");
    const messageInput = document.getElementById("messageBody");

    const nameVal = nameInput?.value.trim() || "";
    const emailVal = emailInput?.value.trim() || "";
    const msgVal = messageInput?.value.trim() || "";

    if (!nameVal || !emailVal || !emailVal.includes("@") || !msgVal) {
      if (formStatus) {
        formStatus.textContent =
          currentLang === "en"
            ? "Please fill in your name, a valid email address, and inquiry details."
            : "נא למלא שם, כתובת אימייל תקינה ואת פרטי הפנייה.";
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent =
        currentLang === "en"
          ? "Inquiry prepared. For direct contact, you can also reach out via Instagram (@shalevarzuan) or TikTok (@shalev_arzuan)."
          : "הפנייה נבדקה בהצלחה. ליצירת קשר ישירה מהירה ניתן לפנות גם לאינסטגרם (@shalevarzuan) או לטיקטוק (@shalev_arzuan).";
    }
    businessForm.reset();
  });

  // החלפת שפה עברית / אנגלית
  const translations = {
    en: {
      skip_link: "Skip to main content",
      nav_home: "Home",
      nav_about: "About",
      nav_disciplines: "Disciplines",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      hero_badge: "Ashkelon • Instagram & TikTok",
      hero_subname: "שליו ארזואן",
      hero_discipline: "MUAY THAI | KICKBOXING | FIGHTER",
      hero_lead:
        "Content creator based in Ashkelon on Instagram and TikTok focused on martial arts and boxing—handwork, footwork, combinations, heavy bag sessions, and training content.",
      cta_instagram: "Instagram",
      cta_tiktok: "TikTok",
      hero_slot_title: "Main Hero Feature Frame",
      hero_slot_desc:
        "Place your primary training or portrait photo at assets/hero.jpg and it will display automatically inside this frame.",
      hero_caption_left: "SHALEV ARZUAN • שליו ארזואן",
      hero_caption_right: "Ashkelon",
      about_eyebrow: "01 / ABOUT",
      about_title: "Journey, Training & Content Creation",
      about_p1:
        "I am Shalev Arzuan (שליו ארזואן), a content creator based in Ashkelon sharing martial arts and boxing content on Instagram (@shalevarzuan) and TikTok (@shalev_arzuan).",
      about_p2:
        "My path in combat sports is built on consistent mat and gym work—connecting rhythm, precision, training discipline, and steady progression in stand-up, combinations, and footwork.",
      about_p3:
        "Through my social channels and this personal hub, I bring together my personal brand, workout moments, and a direct channel for business inquiries and collaborations.",
      pillar1_title: "Bio & Location",
      pillar1_desc: "Shalev Arzuan based in Ashkelon — clear, consistent presence across social platforms.",
      pillar2_title: "Training & Progression",
      pillar2_desc: "Ongoing focus on striking technique, timing, explosive power, and distance control.",
      pillar3_title: "Content & Collaborations",
      pillar3_desc: "Short-form videos, gym clips, and brand partnerships tailored to combat sports.",
      disc_eyebrow: "02 / DISCIPLINES",
      disc_title: "Core Disciplines & Training Focus",
      d1_title: "Muay Thai",
      d1_desc:
        "Combining punches, kicks, knees, and elbows alongside clinch work, balance, and round-to-round pace.",
      d2_title: "Kickboxing",
      d2_desc:
        "Dynamic stand-up striking, sharp transitions between hands and kicks, fast reactions, and angle control.",
      d3_title: "Heavy Bag Training",
      d3_desc:
        "Building endurance, strike power, and continuous flow on the heavy bag while maintaining structured guard and recovery.",
      d4_title: "Techniques, Combinations & Footwork",
      d4_desc:
        "Drilling clean strike sequences, footwork mechanics, angle shifts, and controlled openings in motion.",
      gal_eyebrow: "03 / GALLERY",
      gal_title: "Training Photos, Boxing Videos & Short Clips",
      filter_all: "All",
      filter_photos: "Training Photos",
      filter_boxing: "Boxing Videos",
      filter_shorts: "Short Clips",
      g1_title: "Training Photo #01",
      g1_desc: "Place an image at assets/gallery-1.jpg to display this training photo.",
      g2_title: "Boxing Video #01",
      g2_desc: "Place a video at assets/boxing-session-1.mp4 to enable playback.",
      g3_title: "High-Quality Short #01",
      g3_desc: "Place a short clip at assets/short-clip-1.mp4 for vertical/short showcase.",
      g4_title: "Training Photo #02",
      g4_desc: "Place an image at assets/gallery-2.jpg to display the second photo.",
      g5_title: "Boxing Video #02",
      g5_desc: "Place a video at assets/boxing-session-2.mp4 to enable playback.",
      g6_title: "High-Quality Short #02",
      g6_desc: "Place a short clip at assets/short-clip-2.mp4 for vertical/short showcase.",
      view_item: "Preview / Details",
      contact_eyebrow: "04 / CONTACT",
      contact_title: "Social Channels & Business Inquiries",
      social_box_title: "Official Channels",
      social_box_desc: "Follow for new training clips, updates, and direct messages:",
      location_label: "Location:",
      location_value: "Ashkelon, Israel",
      form_title: "Business & Collaborations",
      form_desc: "Send details for sponsorships, campaigns, content creation, or brand partnerships.",
      label_name: "Full Name / Brand",
      ph_name: "e.g. Alex Cohen / Sports Brand",
      label_email: "Contact Email",
      label_type: "Inquiry Type",
      opt_collab: "Collaboration / Sponsorship",
      opt_content: "Content Creation & Social",
      opt_appearance: "Event / Special Project",
      opt_other: "General Inquiry",
      label_message: "Inquiry Details",
      ph_message: "Share brief details about the collaboration, timeline, and goals...",
      btn_submit: "Send Business Inquiry",
      footer_sub: "שליו ארזואן • Ashkelon",
      footer_rights: "All rights reserved."
    }
  };

  const heDefaults = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) heDefaults[key] = el.textContent || "";
  });

  const hePlaceholders = {};
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) hePlaceholders[key] = el.getAttribute("placeholder") || "";
  });

  let currentLang = "he";
  const langToggle = document.getElementById("langToggle");
  const langCode = document.getElementById("langCode");

  const applyLanguage = (lang) => {
    currentLang = lang;
    const isEn = lang === "en";
    document.documentElement.lang = isEn ? "en" : "he";
    document.documentElement.dir = isEn ? "ltr" : "rtl";

    if (langCode) {
      langCode.textContent = isEn ? "HE" : "EN";
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      el.textContent = isEn ? translations.en[key] || heDefaults[key] : heDefaults[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!key) return;
      el.setAttribute(
        "placeholder",
        isEn ? translations.en[key] || hePlaceholders[key] : hePlaceholders[key]
      );
    });
  };

  langToggle?.addEventListener("click", () => {
    applyLanguage(currentLang === "he" ? "en" : "he");
  });
});
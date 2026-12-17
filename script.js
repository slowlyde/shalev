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

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileNav.hidden) {
        closeMobileNav();
        menuToggle.focus();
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

  // בדיקת תמונת פתיחה אם הועלתה
  const heroImg = document.querySelector("[data-fallback-hide='true']");
  const heroPlaceholder = heroImg?.parentElement?.querySelector(".media-placeholder");
  if (heroImg && heroPlaceholder) {
    const showPlaceholder = () => {
      heroImg.style.display = "none";
      heroPlaceholder.style.display = "flex";
    };
    const showMedia = () => {
      heroPlaceholder.style.display = "none";
      heroImg.style.display = "block";
    };
    if (heroImg.complete && heroImg.naturalWidth > 0) {
      showMedia();
    } else {
      showPlaceholder();
    }
    heroImg.addEventListener("load", showMedia);
    heroImg.addEventListener("error", showPlaceholder);
  }

  // תרגומים עברית / אנגלית
  const translations = {
    en: {
      skip_link: "Skip to main content",
      nav_home: "Home",
      nav_about: "About",
      nav_disciplines: "Focus",
      nav_tips: "Bag Tips & Gloves",
      nav_contact: "Channels",
      hero_badge: "Ashkelon • Home Bag Setup • Social",
      hero_subname: "שליו ארזואן",
      hero_discipline: "BOXING | BAG TRAINING | HOME ROOM",
      hero_lead:
        "Building step by step: setting up my room, hanging a heavy bag, practicing clean fundamentals, and filming simple, honest training clips right from there.",
      cta_instagram: "Instagram",
      cta_tiktok: "TikTok",
      hero_slot_title: "Home Heavy Bag Corner",
      hero_slot_desc:
        "Once the room is set and the bag is up, you can place a photo at assets/hero.jpg.",
      hero_caption_left: "שליו ארזואן • Home Sessions",
      hero_caption_right: "Ashkelon",
      about_eyebrow: "01 / ABOUT",
      about_title: "Starting Simple: Straight From the Room",
      about_p1:
        "I'm Shalev Arzuan (שליו ארזואן) from Ashkelon. My pages are still small and growing slowly, with real focus on learning and sharing practical basics.",
      about_p2:
        "The plan is to fix up my room, hang a heavy bag properly, and film my clips straight from there—simple drills, posture, and everyday progress.",
      about_p3:
        "This site is kept clean and easy so anyone starting out on a bag can get clear tips without confusion.",
      pillar1_title: "Room & Heavy Bag",
      pillar1_desc: "Safe space in the room, solid mount, and clear, straightforward videos.",
      pillar2_title: "Consistency Over Ego",
      pillar2_desc: "Three clean rounds of stance, breathing, and guard beat wild swinging.",
      pillar3_title: "Small Community, Real Start",
      pillar3_desc: "Built for beginners who want practical bag guidance from day one.",
      disc_eyebrow: "02 / FOCUS",
      disc_title: "What We Focus On in Training & Clips",
      d1_title: "Beginner Heavy Bag Work",
      d1_desc:
        "How to stand in front of the bag, judge range, throw clean jabs and straights, and return to guard.",
      d2_title: "Stance, Feet & Breathing",
      d2_desc:
        "Balance, light movement on the balls of the feet, and short exhales on punches so you don't gas out fast.",
      d3_title: "Simple Combinations",
      d3_desc:
        "Short, repeatable combos (like 1-2 or 1-2-3) instead of complex sequences where hands drop.",
      d4_title: "Boxing, Kickboxing & Muay Thai",
      d4_desc:
        "Stand-up fundamentals inspired by striking arts, always prioritizing wrist safety and control at home.",
      tips_eyebrow: "03 / BEGINNER BAG TIPS & GLOVE CHECK",
      tips_title: "How to Start on a Heavy Bag Without Hurting Yourself",
      tip1_title: "Hand Wraps & Gloves First",
      tip1_desc:
        "Don't hit a heavy bag bare-knuckled or in flimsy gloves. Good wraps support your wrist and knuckles.",
      tip2_title: "Land With Your Front Two Knuckles",
      tip2_desc:
        "On straight punches, aim to connect cleanly with the first two knuckles on a tight, firm fist.",
      tip3_title: "Start Around 60% Power & Breathe",
      tip3_desc:
        "Beginners often throw max power for 20 seconds and burn out. Keep a steady rhythm, exhale, and keep hands up.",
      tip4_title: "Keep Range Where Arms Nearly Extend",
      tip4_desc:
        "Too close makes punches cramped; too far pulls you off balance forward.",
      checker_eyebrow: "QUICK GLOVE CHECK",
      checker_title: "Glove Size Estimate (oz) by Age, Weight & Height",
      checker_desc:
        "Enter your details for a rough bag glove size estimate. General guidance only—always test fit with hand wraps.",
      label_age: "Age (yrs)",
      label_weight: "Weight (kg)",
      label_height: "Height (cm)",
      btn_check_glove: "Check Recommended Glove Size",
      result_idle: "Your estimate will appear here after entering age, weight, and height.",
      contact_eyebrow: "04 / CHANNELS & PLAN",
      contact_title: "Where to Follow the Room Clips",
      social_box_title: "My Social Pages",
      social_box_desc:
        "Small pages growing step by step—where room bag clips, basics, and beginner tips will live:",
      location_label: "Location:",
      location_value: "Ashkelon, Israel",
      room_plan_title: "Next Steps for the Room & Content",
      room_plan_desc: "No hype—just a straightforward sequence:",
      plan_1: "Prep the room corner and mount a heavy bag safely.",
      plan_2: "Film short, clear clips of heavy bag work and basic drills.",
      plan_3: "Share practical tips for people starting out and unsure where to begin.",
      footer_sub: "שליו ארזואן • Ashkelon",
      footer_rights: "All rights reserved."
    }
  };

  const heDefaults = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) heDefaults[key] = el.textContent || "";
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
  };

  langToggle?.addEventListener("click", () => {
    applyLanguage(currentLang === "he" ? "en" : "he");
  });

  // בודק מידת כפפות (oz) לפי גיל, משקל וגובה
  const gloveForm = document.getElementById("gloveForm");
  const gloveResult = document.getElementById("gloveResult");

  const getGloveRecommendation = (age, weightKg, heightCm) => {
    // חישוב משקל אפקטיבי משולב משקל וגובה (למקרה שמישהו גבוה או נמוך מאוד למשקלו)
    const heightFactor = (heightCm - 165) * 0.18;
    const effectiveWeight = weightKg + heightFactor;

    let oz = "12 oz";
    let noteHe = "מידה נפוצה ונוחה לעבודת שק ולמידה של טכניקה.";
    let noteEn = "A common, comfortable size for bag work and learning clean technique.";

    if (age < 12 || weightKg < 38) {
      oz = "8 oz – 10 oz";
      noteHe = "לילדים/צעירים או משקל קל — חשוב שהכפפה תיסגר היטב על פרק כף היד ולא תחליק.";
      noteEn = "For younger/lighter frames — make sure the wrist strap locks firmly without sliding.";
    } else if (effectiveWeight < 55) {
      oz = "10 oz – 12 oz";
      noteHe = "מתאים למשקל קל-בינוני על השק; מומלץ למדוד עם תחבושות כדי לוודא ריפוד מספק.";
      noteEn = "Fits lighter-medium weights on the bag; test with wraps for enough knuckle padding.";
    } else if (effectiveWeight < 78) {
      oz = "12 oz – 14 oz";
      noteHe = "טווח מצוין לשק: 12oz למהירות ותחושה, או 14oz ליותר ריפוד והגנה על המפרקים.";
      noteEn = "Great bag range: 12oz for speed/feel, or 14oz for extra padding and joint protection.";
    } else {
      oz = "14 oz – 16 oz";
      noteHe = "למשקל/גובה גבוהים מומלץ בדרך כלל 14oz–16oz לשמירה טובה יותר על כף היד והמפרקים על השק.";
      noteEn = "For heavier or taller builds, 14oz–16oz usually gives better wrist and knuckle protection on a heavy bag.";
    }

    if (age < 15 && oz !== "8 oz – 10 oz") {
      noteHe += " בגיל צעיר כדאי להעדיף כפפה שיושבת צמוד ויציב ולא כבדה מדי לעייפות.";
      noteEn += " For younger ages, prioritize a snug, stable fit that doesn't tire out the arms too fast.";
    }

    return { oz, noteHe, noteEn };
  };

  gloveForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!gloveResult) return;

    const ageVal = Number(document.getElementById("userAge")?.value);
    const weightVal = Number(document.getElementById("userWeight")?.value);
    const heightVal = Number(document.getElementById("userHeight")?.value);

    const isValid =
      Number.isFinite(ageVal) &&
      ageVal >= 6 &&
      ageVal <= 90 &&
      Number.isFinite(weightVal) &&
      weightVal >= 20 &&
      weightVal <= 180 &&
      Number.isFinite(heightVal) &&
      heightVal >= 100 &&
      heightVal <= 230;

    gloveResult.textContent = "";

    if (!isValid) {
      const errP = document.createElement("p");
      errP.className = "result-error";
      errP.textContent =
        currentLang === "en"
          ? "Please enter valid values: age (6–90), weight (20–180 kg), and height (100–230 cm)."
          : "נא להזין נתונים תקינים: גיל (6–90), משקל (20–180 ק״ג) וגובה (100–230 ס״מ).";
      gloveResult.appendChild(errP);
      return;
    }

    const { oz, noteHe, noteEn } = getGloveRecommendation(ageVal, weightVal, heightVal);

    const badge = document.createElement("span");
    badge.className = "result-badge";
    badge.textContent =
      currentLang === "en"
        ? `Age ${ageVal} • ${weightVal} kg • ${heightVal} cm`
        : `גיל ${ageVal} • ${weightVal} ק״ג • ${heightVal} ס״מ`;

    const ozEl = document.createElement("p");
    ozEl.className = "result-oz ltr";
    ozEl.textContent =
      currentLang === "en" ? `Suggested Bag Glove: ${oz}` : `המלצה משוערת לשק: ${oz}`;

    const noteEl = document.createElement("p");
    noteEl.className = "result-note";
    noteEl.textContent = currentLang === "en" ? noteEn : noteHe;

    gloveResult.append(badge, ozEl, noteEl);
  });
});
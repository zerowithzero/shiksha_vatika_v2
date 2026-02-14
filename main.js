/**
 * Shiksha Vatika Public School - Main Logic
 * Handles I18n, Animations, and Forms
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- Configuration ---
  const CONFIG = {
    defaultLang: "en",
    formEndpoint: "https://formspree.io/f/xqedqebe", // Change this to real endpoint
    useMockSubmit: false, // Set to false when you have a real backend
  };

  // --- Language System ---
  const langToggleBtn = document.getElementById("lang-toggle");
  const langLabel = document.getElementById("lang-label");
  let currentLang = localStorage.getItem("svps_lang") || CONFIG.defaultLang;

  async function loadTranslations(lang) {
    try {
      const response = await fetch(`locales/${lang}.json`);
      if (!response.ok) throw new Error(`Could not load ${lang}`);
      const translations = await response.json();
      applyTranslations(translations);
      updateLangUI(lang);
    } catch (error) {
      console.error("Translation error:", error);
      // Fallback for local file:// execution where fetch might fail due to CORS
      if (window.location.protocol === "file:") {
        alert(
          "Note: Translations via JSON files require a local server (CORS policy). Deploy to see languages working.",
        );
      }
    }
  }

  function applyTranslations(translations) {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (translations[key]) {
        if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
          element.placeholder = translations[key];
        } else {
          element.textContent = translations[key];
        }
      }
    });
    document.documentElement.lang = currentLang;
  }

  function updateLangUI(lang) {
    if (lang === "en") {
      langLabel.textContent = "हिंदी"; // Show option to switch TO
      langToggleBtn.setAttribute("aria-label", "Switch to Hindi");
    } else {
      langLabel.textContent = "English";
      langToggleBtn.setAttribute("aria-label", "Switch to English");
    }
  }

  function toggleLanguage() {
    currentLang = currentLang === "en" ? "hi" : "en";
    localStorage.setItem("svps_lang", currentLang);
    loadTranslations(currentLang);
  }

  // Initial Load
  loadTranslations(currentLang);
  langToggleBtn.addEventListener("click", toggleLanguage);

  // --- Scroll Animations (IntersectionObserver) ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));

  // --- Form Handling ---
  const form = document.getElementById("enrollForm");

  window.closeModal = function () {
    document.getElementById("modal").classList.add("hidden");
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    data.language = currentLang; // Send preferred language context

    try {
      if (CONFIG.useMockSubmit) {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
        console.log("Form Data:", data);
      } else {
        // Real POST request
        const response = await fetch(CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Submission failed");
      }

      // Success UI
      document.getElementById("modal").classList.remove("hidden");
      form.reset();
    } catch (error) {
      alert("Something went wrong. Please try contacting via WhatsApp.");
      console.error(error);
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });
});

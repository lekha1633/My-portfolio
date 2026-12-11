/* ==========================================================================
   Lekha N G — Portfolio Interactivity & Form Validation
   ========================================================================== */

/* ==========================================================================
   EDITABLE CERTIFICATE URLS
   Replace each placeholder below with your actual certificate URL when ready.
   ========================================================================== */
const CERTIFICATE_URLS = {
  CERTIFICATE_URL_1: "https://drive.google.com/file/d/11-JLr1WPpY45ltcmEGT0kN1wnwjBbtnS/view?usp=drive_link", // 1. Ignite for Entrepreneurs (SWAYAM Plus)
  CERTIFICATE_URL_2: "https://drive.google.com/file/d/1IqW4-f5Wp9ch0lkPSlY5Vh8UZOh_Ttqy/view?usp=drive_link", // 2. Employability Skills – Jobready (SWAYAM Plus)
  CERTIFICATE_URL_3: "https://drive.google.com/file/d/1zLKCUniBF3uMcJKK-lNUPco8EB_rW3yL/view?usp=drive_link", // 3. JavaScript (Infosys Springboard)
  CERTIFICATE_URL_4: "https://drive.google.com/file/d/1VFdOOJ3kntLaa2fu_UgCAHc8RKoEJE0W/view?usp=drive_link", // 4. CSS3 (Infosys Springboard)
  CERTIFICATE_URL_5: "https://drive.google.com/file/d/1SDPVhTxh_XcVmFE1XthIgYq-M6ymhkh-/view?usp=drive_link", // 5. HTML5 (Infosys Springboard)
  CERTIFICATE_URL_6: "https://drive.google.com/file/d/12rt8XEd5kvz2Io9DQkGEYfl-cbAV32fG/view?usp=drive_link", // 6. Oracle Java Foundations – Java Explorer (Oracle)
};

document.addEventListener("DOMContentLoaded", () => {
  initMobileNavigation();
  initScrollSpy();
  initScrollReveal();
  initProfileFallback();
  initResumeDownloadCheck();
  initPlaceholderLinkGuards();
  initCertificateLinks();
  initContactForm();
});

/**
 * 1. Responsive Mobile Hamburger Menu
 */
function initMobileNavigation() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!navToggle || !navMenu) return;

  const setMenuOpen = (isOpen) => {
    navToggle.classList.toggle("open", isOpen);
    navMenu.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  };

  navToggle.addEventListener("click", () => {
    const isCurrentlyOpen = navMenu.classList.contains("open");
    setMenuOpen(!isCurrentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });
}

/**
 * 2. Active Navigation Link Highlighting on Scroll
 */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!sections.length || !navLinks.length) return;

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 120;
    let currentId = sections[0].id;

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", targetId === currentId);
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();
}

/**
 * 3. Subtle Section Reveal Animations
 */
function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
}

/**
 * 4. Profile Photo Fallback (Shows neat placeholder if profile.jpg is missing)
 */
function initProfileFallback() {
  const profileImg = document.getElementById("profilePhoto");
  const placeholder = document.getElementById("profilePlaceholder");

  if (!profileImg || !placeholder) return;

  const showPlaceholder = () => {
    profileImg.hidden = true;
    placeholder.hidden = false;
  };

  profileImg.addEventListener("error", showPlaceholder);

  if (profileImg.complete && profileImg.naturalWidth === 0) {
    showPlaceholder();
  }
}

/**
 * 5. Resume Download Verification
 * Checks whether Lekha_Resume.pdf exists when running on a local/live HTTP server.
 */
function initResumeDownloadCheck() {
  const resumeBtn = document.getElementById("downloadResumeBtn");
  const resumeNotice = document.getElementById("resumeNotice");

  if (!resumeBtn || !resumeNotice) return;

  resumeBtn.addEventListener("click", async (event) => {
    if (window.location.protocol === "file:") {
      return;
    }

    event.preventDefault();
    resumeNotice.hidden = true;

    try {
      const response = await fetch("Lekha_Resume.pdf", { method: "HEAD" });
      if (response.ok) {
        const tempLink = document.createElement("a");
        tempLink.href = "Lekha_Resume.pdf";
        tempLink.download = "Lekha_Resume.pdf";
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
      } else {
        resumeNotice.textContent =
          "Resume PDF not found yet. Please place your file named Lekha_Resume.pdf in the antigravity project folder.";
        resumeNotice.hidden = false;
      }
    } catch {
      resumeNotice.textContent =
        "Unable to verify Lekha_Resume.pdf right now. Make sure Lekha_Resume.pdf is placed inside the project folder.";
      resumeNotice.hidden = false;
    }
  });
}

/**
 * 6. Placeholder Link Guards
 * Prevents broken 404 navigation while LINKEDIN_PROFILE_URL or GITHUB_PROFILE_URL
 * placeholders have not yet been replaced.
 */
function initPlaceholderLinkGuards() {
  const placeholderValues = new Set([
    "LINKEDIN_PROFILE_URL",
    "GITHUB_PROFILE_URL",
  ]);

  const guardedLinks = document.querySelectorAll("a[data-placeholder]");

  guardedLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = (link.getAttribute("href") || "").trim();
      if (!placeholderValues.has(href)) {
        return;
      }

      event.preventDefault();
      const label = link.dataset.placeholder || "Profile";
      const targetNotice =
        link.closest("#contact") || link.closest("footer")
          ? document.getElementById("contactSocialNotice")
          : document.getElementById("socialNotice");

      if (targetNotice) {
        targetNotice.textContent = `${label} link is not set yet. Replace "${href}" in index.html with your actual ${label} URL.`;
        targetNotice.hidden = false;
      }
    });
  });
}

/**
 * 6b. Certificate View Buttons (Separate URLs per certification)
 * Reads CERTIFICATE_URLS by data-certificate ("1"-"6") -> CERTIFICATE_URL_<n>.
 */
function initCertificateLinks() {
  const certButtons = document.querySelectorAll("a[data-certificate], a[data-cert-key]");

  const isPlaceholderCertificateUrl = (value, key) => {
    const trimmed = (value || "").trim();
    return (
      !trimmed ||
      trimmed === "#" ||
      trimmed === key ||
      /^CERTIFICATE_URL_\d+$/i.test(trimmed)
    );
  };

  certButtons.forEach((button) => {
    const certId = (button.dataset.certificate || "").trim();
    const key = certId
      ? `CERTIFICATE_URL_${certId}`
      : (button.dataset.certKey || "").trim();
    const hasConfiguredKey =
      key &&
      typeof CERTIFICATE_URLS === "object" &&
      CERTIFICATE_URLS !== null &&
      Object.prototype.hasOwnProperty.call(CERTIFICATE_URLS, key);
    const card = button.closest(".certificate-card");
    const notice = card ? card.querySelector(".cert-card-notice") : null;

    const resolveUrl = () => {
      const latestConfigured = hasConfiguredKey
        ? String(CERTIFICATE_URLS[key] || "").trim()
        : "";
      const candidate = hasConfiguredKey
        ? latestConfigured
        : (button.getAttribute("href") || "").trim();

      if (isPlaceholderCertificateUrl(candidate, key)) {
        return "";
      }

      return /^ttps:\/\//i.test(candidate) ? `h${candidate}` : candidate;
    };

    const initialUrl = resolveUrl();
    if (initialUrl) {
      button.setAttribute("href", initialUrl);
      button.setAttribute("target", "_blank");
      button.setAttribute("rel", "noopener noreferrer");
      if (notice) {
        notice.textContent = "";
        notice.hidden = true;
      }
    } else {
      button.setAttribute("href", "#");
    }

    button.addEventListener("click", (event) => {
      const activeUrl = resolveUrl();

      if (activeUrl) {
        button.setAttribute("href", activeUrl);
        button.setAttribute("target", "_blank");
        button.setAttribute("rel", "noopener noreferrer");
        if (notice) {
          notice.textContent = "";
          notice.hidden = true;
        }
        return;
      }

      event.preventDefault();
      if (notice) {
        notice.textContent = "Certificate link will be updated soon.";
        notice.hidden = false;
      }
    });
  });
}

/**
 * 7. Contact Form Validation & FormSubmit Integration
 */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const subjectInput = document.getElementById("contactSubject");
  const messageInput = document.getElementById("contactMessage");
  const hiddenSubject = document.getElementById("formSubmitSubject");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");

  const submitBtn = document.getElementById("submitBtn");
  const feedbackBox = document.getElementById("formFeedback");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldState = (input, errorEl, message) => {
    errorEl.textContent = message;
    input.classList.toggle("input-invalid", Boolean(message));
  };

  const validateAll = () => {
    let isValid = true;

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const subjectVal = subjectInput.value.trim();
    const messageVal = messageInput.value.trim();

    if (!nameVal) {
      setFieldState(nameInput, nameError, "Please enter your name.");
      isValid = false;
    } else {
      setFieldState(nameInput, nameError, "");
    }

    if (!emailVal) {
      setFieldState(emailInput, emailError, "Please enter your email address.");
      isValid = false;
    } else if (!emailRegex.test(emailVal)) {
      setFieldState(emailInput, emailError, "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldState(emailInput, emailError, "");
    }

    if (!subjectVal) {
      setFieldState(subjectInput, subjectError, "Please enter a subject.");
      isValid = false;
    } else {
      setFieldState(subjectInput, subjectError, "");
    }

    if (!messageVal) {
      setFieldState(messageInput, messageError, "Please write a message before sending.");
      isValid = false;
    } else {
      setFieldState(messageInput, messageError, "");
    }

    return isValid;
  };

  [
    [nameInput, nameError],
    [emailInput, emailError],
    [subjectInput, subjectError],
    [messageInput, messageError],
  ].forEach(([input, errorEl]) => {
    input.addEventListener("input", () => {
      if (input.classList.contains("input-invalid")) {
        setFieldState(input, errorEl, "");
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    feedbackBox.hidden = true;
    feedbackBox.className = "form-feedback";

    if (!validateAll()) {
      event.preventDefault();
      feedbackBox.textContent = "Please fill in all required fields with valid details.";
      feedbackBox.classList.add("error");
      feedbackBox.hidden = false;
      return;
    }

    // Keep FormSubmit email subject line clear and descriptive
    if (hiddenSubject) {
      hiddenSubject.value = `Portfolio Message: ${subjectInput.value.trim()}`;
    }

    // When opened directly via file://, allow native HTML POST submission
    if (window.location.protocol === "file:") {
      return;
    }

    event.preventDefault();

    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>Sending...</span>';

    try {
      const formData = new FormData(form);
      const response = await fetch("https://formsubmit.co/ajax/leks1681@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const result = await response.json();
      const succeeded =
        response.ok && (result.success === true || result.success === "true");

      if (succeeded) {
        feedbackBox.textContent =
          "Your message has been submitted to FormSubmit. If this is your first submission, check leks1681@gmail.com to complete the one-time FormSubmit verification.";
        feedbackBox.classList.add("success");
        feedbackBox.hidden = false;
        form.reset();
      } else {
        const serverMsg =
          result.message ||
          "FormSubmit could not deliver the message yet. Ensure the form is verified at leks1681@gmail.com.";
        feedbackBox.textContent = serverMsg;
        feedbackBox.classList.add("error");
        feedbackBox.hidden = false;
      }
    } catch {
      feedbackBox.innerHTML =
        'Unable to reach FormSubmit right now (check your internet connection or try again). You can also email directly at <a href="mailto:leks1681@gmail.com" style="text-decoration: underline;">leks1681@gmail.com</a>.';
      feedbackBox.classList.add("error");
      feedbackBox.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
    }
  });
}

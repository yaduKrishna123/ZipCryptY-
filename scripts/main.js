/**
 * ZipCryptY Website — Interactions, Section Tracking, Walkthrough & Downloads
 */
(function () {
  const SECTIONS = ["overview", "features", "how-it-works", "privacy", "security", "downloads"];

  const WALKTHROUGH_STEPS = [
    {
      tag: "STEP 01 / 06",
      name: "Select Files or Folders",
      html: `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span style="font-weight:600;font-size:0.95rem;">Choose from any location on your computer</span>
          <span style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent-teal);">Any Drive · Unicode Safe</span>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
          <span style="padding:8px 14px;border-radius:8px;background:#1d222d;border:1px solid #343c4f;font-size:0.82rem;">Browse Files</span>
          <span style="padding:8px 14px;border-radius:8px;background:#1d222d;border:1px solid #343c4f;font-size:0.82rem;">Browse Folder</span>
        </div>
        <p style="margin:0;color:var(--ink-silver);font-size:0.88rem;">
          Native OS dialogs let you pick single files, multiple files, or full folder trees from Desktop, Documents, external SSDs, or USB drives without copying them into temp folders first.
        </p>
      `,
    },
    {
      tag: "STEP 02 / 06",
      name: "Drag & Drop Directly",
      html: `
        <div style="border:1.5px dashed #2d6bff;background:rgba(45,107,255,0.08);border-radius:10px;padding:18px;text-align:center;margin-bottom:14px;">
          <div style="font-weight:600;font-size:0.9rem;">Dropped 3 items (19 files · 44.4 MB)</div>
          <div style="font-size:0.78rem;color:var(--ink-silver);margin-top:4px;">Duplicates skipped automatically · Nested hierarchy preserved</div>
        </div>
        <p style="margin:0;color:var(--ink-silver);font-size:0.88rem;">
          Add more files anytime, inspect per-folder file counts and sizes, or remove individual items before encrypting.
        </p>
      `,
    },
    {
      tag: "STEP 03 / 06",
      name: "Set & Confirm Password",
      html: `
        <div style="display:grid;gap:10px;margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;background:#12151c;border:1px solid #262c3a;padding:10px 12px;border-radius:8px;font-family:var(--font-mono);font-size:0.82rem;">
            <span>••••••••••••••••••••</span>
            <span style="color:#10b981;">Strong · 120+ bits</span>
          </div>
          <div style="display:flex;justify-content:space-between;background:#12151c;border:1px solid #262c3a;padding:10px 12px;border-radius:8px;font-family:var(--font-mono);font-size:0.82rem;">
            <span>••••••••••••••••••••</span>
            <span style="color:#10b981;">Passwords match</span>
          </div>
        </div>
        <p style="margin:0;color:var(--ink-silver);font-size:0.88rem;">
          Enter your own passphrase or generate a 20-character random password. Passwords are validated for WinZip AES-256 compatibility and passed strictly via stdin.
        </p>
      `,
    },
    {
      tag: "STEP 04 / 06",
      name: "Output & Conflict Guard",
      html: `
        <div style="background:#12151c;border:1px solid #262c3a;padding:12px;border-radius:8px;margin-bottom:12px;font-family:var(--font-mono);font-size:0.78rem;color:var(--ink-silver);">
          Destination: D:\\Archives\\Client-Vault.zip
        </div>
        <div style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.35);padding:10px 12px;border-radius:8px;font-size:0.8rem;color:#fbbf24;margin-bottom:12px;">
          Conflict guard: Existing files are never overwritten unless you explicitly choose Replace Existing or pick the suggested filename.
        </div>
        <p style="margin:0;color:var(--ink-silver);font-size:0.88rem;">
          Checks destination permissions and free disk space before creating your archive.
        </p>
      `,
    },
    {
      tag: "STEP 05 / 06",
      name: "Local Streaming Encryption",
      html: `
        <div style="margin-bottom:14px;">
          <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:8px;">
            <span>Encrypting Client-Assets/design-specs.pdf</span>
            <strong style="font-family:var(--font-mono);">74%</strong>
          </div>
          <div style="height:8px;background:#12151c;border:1px solid #262c3a;border-radius:99px;overflow:hidden;">
            <div style="width:74%;height:100%;background:#2d6bff;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:0.74rem;color:var(--ink-silver);margin-top:8px;">
            <span>14 / 19 files processed</span>
            <span>Cancel safely anytime</span>
          </div>
        </div>
        <p style="margin:0;color:var(--ink-silver);font-size:0.88rem;">
          Streams large files efficiently without locking up the window. Cancelling removes temporary files immediately.
        </p>
      `,
    },
    {
      tag: "STEP 06 / 06",
      name: "Verified AES-256 Archive",
      html: `
        <div style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);padding:14px;border-radius:8px;margin-bottom:12px;">
          <div style="font-weight:600;color:#34d399;font-size:0.9rem;">Secure ZIP Created &amp; Verified</div>
          <div style="font-family:var(--font-mono);font-size:0.76rem;color:var(--ink-silver);margin-top:6px;">
            Method: AES-256 (WinZip WzAES) · 19 / 19 files encrypted
          </div>
        </div>
        <p style="margin:0;color:var(--ink-silver);font-size:0.88rem;">
          Your password is cleared from memory, and you can jump straight to the containing folder or run an archive verification check anytime.
        </p>
      `,
    },
  ];

  // ---------- Helpers ----------

  function detectOS() {
    const uaDataPlatform = navigator.userAgentData?.platform || "";
    const platform = (uaDataPlatform || navigator.platform || navigator.userAgent || "").toLowerCase();
    if (platform.includes("mac")) return "mac";
    if (platform.includes("win")) return "windows";
    return null;
  }

  function isValidRealUrl(url, placeholder) {
    if (!url || typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed || trimmed === placeholder || /^ADD_.*_HERE$/i.test(trimmed)) return false;
    return /^(https?:\/\/|\/|\.\/)/i.test(trimmed);
  }

  // ---------- Init Sound & Mobile Drawer ----------

  const sound = window.ZipCryptSound;
  sound.init(document.getElementById("sound-toggle"));

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      sound.playClick();
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  document.querySelectorAll("[data-sound-click]").forEach((el) => {
    el.addEventListener("click", () => sound.playClick());
  });

  // ---------- Hero Day/Night Interactive Preview ----------

  const heroMockup = document.getElementById("hero-app-mockup");
  const heroToggleBtn = document.getElementById("hero-theme-preview-btn");
  const heroModeLabel = document.getElementById("hero-preview-mode-label");
  const heroKnobIcon = document.getElementById("hero-knob-icon");

  if (heroMockup && heroToggleBtn) {
    heroToggleBtn.addEventListener("click", () => {
      const next = heroMockup.dataset.previewTheme === "light" ? "dark" : "light";
      heroMockup.dataset.previewTheme = next;
      if (heroModeLabel) {
        heroModeLabel.textContent = next === "light" ? "Daylight Mode" : "Dark Mode";
      }
      if (heroKnobIcon) {
        heroKnobIcon.innerHTML =
          next === "light"
            ? '<circle cx="12" cy="12" r="5" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
            : '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />';
      }
      sound.playStepCue();
    });
  }

  // ---------- Section Tracking & Reveal Animations (IntersectionObserver) ----------

  let currentActiveSection = "overview";
  let userInitiatedNav = false;

  function setActiveSection(id, playCue = false) {
    if (!id || id === currentActiveSection) return;
    currentActiveSection = id;

    document.querySelectorAll("[data-nav-link]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.navLink === id);
    });
    document.querySelectorAll("[data-tracker]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.tracker === id);
    });

    if (playCue && !userInitiatedNav) {
      sound.playSectionCue();
    }
    userInitiatedNav = false;
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      userInitiatedNav = true;
      sound.playClick();
    });
  });

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        let best = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!best || entry.intersectionRatio > best.intersectionRatio) {
              best = entry;
            }
          }
        }
        if (best && best.target.dataset.section) {
          setActiveSection(best.target.dataset.section, true);
        }
      },
      {
        rootMargin: "-28% 0px -48% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
  }

  // ---------- Interactive 6-Step Walkthrough ----------

  let activeStepIndex = 0;
  const stepButtons = Array.from(document.querySelectorAll(".step-btn"));
  const stageScreen = document.getElementById("stage-screen");
  const stageTag = document.getElementById("stage-step-tag");
  const stageName = document.getElementById("stage-step-name");
  const prevBtn = document.getElementById("stage-prev");
  const nextBtn = document.getElementById("stage-next");

  function renderWalkthroughStep(index, withSound = false) {
    activeStepIndex = (index + WALKTHROUGH_STEPS.length) % WALKTHROUGH_STEPS.length;
    const step = WALKTHROUGH_STEPS[activeStepIndex];

    stepButtons.forEach((btn, idx) => {
      const isCurrent = idx === activeStepIndex;
      btn.classList.toggle("is-active", isCurrent);
      btn.setAttribute("aria-selected", String(isCurrent));
    });

    if (stageTag) stageTag.textContent = step.tag;
    if (stageName) stageName.textContent = step.name;

    if (stageScreen) {
      stageScreen.classList.add("is-switching");
      setTimeout(() => {
        stageScreen.innerHTML = step.html;
        stageScreen.classList.remove("is-switching");
      }, 110);
    }

    if (withSound) {
      sound.playStepCue();
    }
  }

  stepButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.step || "0", 10);
      renderWalkthroughStep(idx, true);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => renderWalkthroughStep(activeStepIndex - 1, true));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => renderWalkthroughStep(activeStepIndex + 1, true));
  }

  renderWalkthroughStep(0, false);

  // ---------- Platform Detection & Centralized Download Handling ----------

  const cfg = window.ZIPCRYPT_CONFIG || {};
  const detectedOs = detectOS();

  const heroDownloadCta = document.getElementById("hero-download-cta");
  const heroDownloadLabel = document.getElementById("hero-download-label");
  if (heroDownloadCta && detectedOs) {
    const platformConfig = cfg.PLATFORMS?.[detectedOs];
    const platformUrl =
      detectedOs === "mac" ? cfg.MAC_DOWNLOAD_URL : cfg.WINDOWS_DOWNLOAD_URL;
    const placeholder =
      platformConfig?.placeholder ||
      (detectedOs === "mac" ? "ADD_MAC_BUILD_URL_HERE" : "ADD_WINDOWS_BUILD_URL_HERE");

    if (isValidRealUrl(platformUrl, placeholder)) {
      heroDownloadCta.href = platformUrl;
      heroDownloadCta.rel = "noopener noreferrer";
    }
  }

  if (heroDownloadLabel && detectedOs) {
    heroDownloadLabel.textContent =
      detectedOs === "mac" ? "Download for macOS" : "Download for Windows";
  }

  if (detectedOs === "mac") {
    document.getElementById("download-card-mac")?.classList.add("is-detected");
    const badge = document.getElementById("detected-mac");
    if (badge) badge.hidden = false;
  } else if (detectedOs === "windows") {
    document.getElementById("download-card-windows")?.classList.add("is-detected");
    const badge = document.getElementById("detected-windows");
    if (badge) badge.hidden = false;
  }

  function setupPlatformDownload({
    url,
    placeholder,
    buttonId,
    labelId,
    noteId,
    defaultLabel,
    platformName,
  }) {
    const btn = document.getElementById(buttonId);
    const labelEl = document.getElementById(labelId);
    const noteEl = document.getElementById(noteId);
    if (!btn || !labelEl) return;

    const available = isValidRealUrl(url, placeholder);

    if (!available) {
      btn.classList.add("is-placeholder");
      btn.setAttribute("aria-disabled", "true");
      labelEl.textContent = `${platformName} Build — Coming Soon`;
      if (noteEl) {
        noteEl.textContent = "Installer link not yet published in scripts/config.js.";
      }
      btn.addEventListener("click", () => {
        sound.playClick();
        if (noteEl) {
          noteEl.textContent = `${platformName} installer is not available yet. Add the build URL in scripts/config.js to enable downloads.`;
        }
      });
      return;
    }

    labelEl.textContent = defaultLabel;
    btn.classList.remove("is-placeholder");
    btn.removeAttribute("aria-disabled");
    btn.addEventListener("click", () => {
      sound.playClick();
      const link = document.createElement("a");
      link.href = url;
      link.rel = "noopener noreferrer";
      link.setAttribute("download", "");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  setupPlatformDownload({
    url: cfg.MAC_DOWNLOAD_URL,
    placeholder: cfg.PLATFORMS?.mac?.placeholder || "ADD_MAC_BUILD_URL_HERE",
    buttonId: "btn-download-mac",
    labelId: "btn-download-mac-label",
    noteId: "mac-status-note",
    defaultLabel: "Download for macOS",
    platformName: "macOS",
  });

  setupPlatformDownload({
    url: cfg.WINDOWS_DOWNLOAD_URL,
    placeholder: cfg.PLATFORMS?.windows?.placeholder || "ADD_WINDOWS_BUILD_URL_HERE",
    buttonId: "btn-download-windows",
    labelId: "btn-download-windows-label",
    noteId: "win-status-note",
    defaultLabel: "Download for Windows",
    platformName: "Windows",
  });
})();

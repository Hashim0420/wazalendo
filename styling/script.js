// 1. Frosted-glass navbar on scroll (homepage)
const header = document.querySelector(".header--overlay");

if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 80);
  });
}

// 2. Mobile hamburger menu
const navToggle = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// 3. Helper to format numbers as UGX
const formatUGX = (num) => "UGX " + Math.round(num).toLocaleString("en-UG");

// 4. Calculator tab switching
const calcTabs = document.querySelectorAll("[data-calc-tab]");
const calcPanels = document.querySelectorAll(".calc__panel");

calcTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    calcTabs.forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    calcPanels.forEach((p) => p.classList.remove("is-active"));

    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    document.getElementById("calc-" + tab.dataset.calcTab).classList.add("is-active");
  });
});

// 5. Live Loan Calculator
const loanAmount = document.getElementById("loan-amount");
const loanTerm = document.getElementById("loan-term");
const loanRate = document.getElementById("loan-rate");
const loanMethod = document.getElementById("loan-method");

function updateLoan() {
  if (!loanAmount) return;

  const principal = Number(loanAmount.value);
  const months = Number(loanTerm.value);
  const annualRate = Number(loanRate.value) || 0;
  const monthlyRate = annualRate / 100 / 12;

  let monthlyPayment = 0;
  let totalPayable = 0;

  if (loanMethod.value === "flat") {
    const totalInterest = principal * (annualRate / 100) * (months / 12);
    totalPayable = principal + totalInterest;
    monthlyPayment = totalPayable / months;
  } else {
    // Reducing balance formula
    if (monthlyRate === 0) {
      monthlyPayment = principal / months;
    } else {
      monthlyPayment =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
    }
    totalPayable = monthlyPayment * months;
  }

  const totalInterest = totalPayable - principal;

  document.getElementById("loan-amount-display").textContent = formatUGX(principal);
  document.getElementById("loan-term-display").textContent = `${months} months`;
  document.getElementById("loan-monthly").textContent = formatUGX(monthlyPayment);
  document.getElementById("loan-principal").textContent = formatUGX(principal);
  document.getElementById("loan-interest").textContent = formatUGX(totalInterest);
  document.getElementById("loan-total").textContent = formatUGX(totalPayable);
}

[loanAmount, loanTerm, loanRate, loanMethod].forEach((el) => {
  if (el) el.addEventListener("input", updateLoan);
});
updateLoan();

// 6. Live Savings Projection Calculator
const saveMonthly = document.getElementById("save-monthly");
const saveYears = document.getElementById("save-years");
const saveRate = document.getElementById("save-rate");

function updateSavings() {
  if (!saveMonthly) return;

  const monthly = Number(saveMonthly.value);
  const years = Number(saveYears.value);
  const months = years * 12;
  const monthlyRate = (Number(saveRate.value) || 0) / 100 / 12;

  const deposited = monthly * months;
  let futureValue = deposited;

  if (monthlyRate > 0) {
    futureValue =
      monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  }

  const earned = futureValue - deposited;

  document.getElementById("save-monthly-display").textContent = formatUGX(monthly);
  document.getElementById("save-years-display").textContent =
    years === 1 ? "1 year" : `${years} years`;
  document.getElementById("save-deposited").textContent = formatUGX(deposited);
  document.getElementById("save-earned").textContent = formatUGX(earned);
  document.getElementById("save-total").textContent = formatUGX(futureValue);
}

[saveMonthly, saveYears, saveRate].forEach((el) => {
  if (el) el.addEventListener("input", updateSavings);
});
updateSavings();

// 7. Simple Form Confirmation (Membership & Contact)
["membership-form", "contact-form"].forEach((id) => {
  const form = document.getElementById(id);
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your submission has been received. Our team will reach out shortly.");
    form.reset();
  });
})


// 8. Smooth scroll-in reveal across ALL 8 pages
const revealTargets = document.querySelectorAll(
  ".section__head, .card, .quote-card, .step, .stat, .profile-card, " +
  ".deposit-card, .notice-banner, .timeline__item, .value-chip, " +
  ".license-box, .table-wrap, .checklist-card, .form-card, " +
  ".download-item, .faq-item, .map-box, .branch-item, .calc, .momo-strip"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
);

revealTargets.forEach((el) => observer.observe(el));

// 9. Social icons that rise up from the floating button
const social = document.getElementById("social");
const socialToggle = document.getElementById("social-toggle");

if (social && socialToggle) {
  const setSocialOpen = (isOpen) => {
    social.classList.toggle("is-open", isOpen);
    socialToggle.setAttribute("aria-expanded", String(isOpen));
  };

  // Click the button: open if closed, close if open
  socialToggle.addEventListener("click", () => {
    setSocialOpen(!social.classList.contains("is-open"));
  });

  // Click anywhere else on the page: close
  document.addEventListener("click", (e) => {
    if (!social.contains(e.target)) setSocialOpen(false);
  });

  // Press Escape: close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setSocialOpen(false);
  });
}

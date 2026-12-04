// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Automatically update footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form validation.
// After successful validation, the visitor's default email app opens with a pre-filled message.
// For direct website submissions, connect this form to a secure form service or backend.
const form = document.getElementById("contactForm");
const statusMessage = document.getElementById("formStatus");
const recipientEmail = "komalkhan.professional@gmail.com";

const fields = {
  name: {
    input: document.getElementById("name"),
    error: document.getElementById("nameError"),
    validate(value) {
      if (value.trim().length < 2) return "Please enter your name (at least 2 characters).";
      return "";
    }
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("emailError"),
    validate(value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailPattern.test(value.trim())) return "Please enter a valid email address.";
      return "";
    }
  },
  subject: {
    input: document.getElementById("subject"),
    error: document.getElementById("subjectError"),
    validate(value) {
      if (value.trim().length < 3) return "Please enter a subject (at least 3 characters).";
      return "";
    }
  },
  message: {
    input: document.getElementById("message"),
    error: document.getElementById("messageError"),
    validate(value) {
      if (value.trim().length < 10) return "Please write a message of at least 10 characters.";
      return "";
    }
  }
};

function validateField(field) {
  const errorText = field.validate(field.input.value);
  field.error.textContent = errorText;
  field.input.classList.toggle("invalid", Boolean(errorText));
  field.input.setAttribute("aria-invalid", String(Boolean(errorText)));
  return !errorText;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener("input", () => {
    validateField(field);
    statusMessage.textContent = "Please complete all fields correctly.";
    statusMessage.classList.remove("success");
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isValid = Object.values(fields).map(validateField).every(Boolean);

  if (!isValid) {
    statusMessage.textContent = "Please correct the highlighted fields before sending.";
    fields[Object.keys(fields).find((key) => fields[key].input.classList.contains("invalid"))].input.focus();
    return;
  }

  const name = fields.name.input.value.trim();
  const email = fields.email.input.value.trim();
  const subject = fields.subject.input.value.trim();
  const message = fields.message.input.value.trim();

  const emailSubject = encodeURIComponent(`Portfolio enquiry: ${subject}`);
  const emailBody = encodeURIComponent(
    `Hello Komal,\n\n${message}\n\nFrom: ${name}\nReply email: ${email}`
  );

  statusMessage.textContent = "Your details are valid. Opening your email app to send the message…";
  statusMessage.classList.add("success");

  window.location.href = `mailto:${recipientEmail}?subject=${emailSubject}&body=${emailBody}`;
});

const BUSINESS_EMAIL = "REPLACE_WITH_YOUR_BUSINESS_EMAIL@example.com";

function prepareForm(event) {
  const form = event.target;
  if (BUSINESS_EMAIL.includes("REPLACE_WITH")) {
    event.preventDefault();
    document.getElementById("formNote").innerHTML =
      "Add your real business email in <strong>script.js</strong> before publishing so the form can receive messages.";
    document.getElementById("formNote").scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }
  form.action = "https://formsubmit.co/" + BUSINESS_EMAIL;
  return true;
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".card,.step,.split>div,.business-info>div,.contact>div,.contact form").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(22px)";
  el.style.transition = "opacity .7s ease, transform .7s ease";
  observer.observe(el);
});

const style = document.createElement("style");
style.textContent = ".visible{opacity:1!important;transform:translateY(0)!important}";
document.head.appendChild(style);

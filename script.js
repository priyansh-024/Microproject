// External JavaScript: Experiment 7
function register() {
  document.getElementById("form-status").innerHTML = "Form details checked successfully.";
  alert("Thank you for your interest in Vayumitra!");
}
function externalGreet() {
  alert("Vayumitra - Clean Energy project");
}
function showTime() {
  document.getElementById("clock").innerHTML = new Date().toLocaleString();
}

// Show the selected section without loading another HTML file.
function showPage() {
  let target = location.hash.substring(1) || "home";
  let page = target.split("-")[0];
  let pages = document.getElementsByClassName("site-page");
  if (!document.getElementById(page) || !document.getElementById(page).classList.contains("site-page")) {
    page = "home";
    target = "home";
  }
  for (let i = 0; i < pages.length; i++) {
    pages[i].hidden = pages[i].id !== page;
  }
  let links = document.querySelectorAll("nav a");
  for (let i = 0; i < links.length; i++) {
    let active = links[i].getAttribute("href") === "#" + page;
    links[i].classList.toggle("active", active);
    if (active) {
      links[i].setAttribute("aria-current", "page");
      document.title = links[i].textContent + " | Vayumitra";
    } else {
      links[i].removeAttribute("aria-current");
    }
  }
  // Pause media when the visitor leaves the Media section.
  if (page !== "media") {
    let media = document.querySelectorAll("audio, video");
    for (let i = 0; i < media.length; i++) media[i].pause();
  }
  if (target !== page && document.getElementById(target)) {
    document.getElementById(target).scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}
window.addEventListener("hashchange", showPage);
showPage();

// Show main content after intro animation ends
setTimeout(() => {
  const intro = document.getElementById("intro");
  const mainContent = document.getElementById("mainContent");

  intro.style.display = "none";
  mainContent.classList.remove("bg-main");
//   mainContent.classList.add("show");
  document.body.style.overflow = "auto";
}, 4000); // 5 seconds
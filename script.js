const menuButton = document.querySelector(".menu");
menuButton?.addEventListener("click", () => {
  const nav = document.querySelector(".topbar nav");
  const open = nav.style.display === "flex";
  nav.style.display = open ? "none" : "flex";
  nav.style.flexDirection = "column";
  nav.style.position = "absolute";
  nav.style.top = "65px";
  nav.style.right = "0";
  nav.style.background = "#151515";
  nav.style.padding = "22px";
});

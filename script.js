console.log("Website Loaded!");
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});
// PART 1: slide things in from the right as you scroll

// Everything that should slide in
const items = document.querySelectorAll(
  "main > h1, main > p, main > section:not(#welcome):not(#services), #services > *"
);

// The watcher tells us when an item comes into view
const watcher = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry, index) {
    if (entry.isIntersecting) {
      // If several arrive together, each starts a little after the last
      entry.target.style.animationDelay = index * 150 + "ms";
      entry.target.classList.remove("waiting");
      entry.target.classList.add("arrive");
      watcher.unobserve(entry.target); // slide in only once
    }
  });
}, { threshold: 0.15 });

// Hide each item, then start watching it
items.forEach(function (item) {
  item.classList.add("waiting");
  watcher.observe(item);
});


// PART 2: make sure the Home page video plays

const video = document.querySelector(".welcome-video");

if (video) {
  video.muted = true; // browsers only auto-play silent videos
  video.play().catch(function () {
    // The browser said no, so start it on the first click or tap
    document.addEventListener("click", function () {
      video.play();
    }, { once: true });
  });
}


// PART 3: change the nav bar colour when you scroll down

const header = document.querySelector("header");

function colourNavBar() {
  // Past 10 pixels: add "scrolled". Back at the top: remove it
  header.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", colourNavBar);
colourNavBar(); // check once when the page opens

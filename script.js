// Selectors
let videocon = document.querySelector(".video-container");
let playbtn = document.querySelector(".play");

const cursor = document.querySelector(".cursor");
const childs = document.querySelectorAll(".child");

const links = document.querySelector(".links");

const images = document.querySelectorAll(".images img");
const text = document.querySelectorAll(".text p");

// Timeline GSAP

let tl = gsap.timeline();

// Functionality

function locomotiveScrollTrigger() {
  gsap.registerPlugin(ScrollTrigger);

  // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector(".main"),
    smooth: true,
  });
  // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
  locoScroll.on("scroll", ScrollTrigger.update);

  // tell ScrollTrigger to use these proxy methods for the ".main" element since Locomotive Scroll is hijacking things
  ScrollTrigger.scrollerProxy(".main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    }, // we don't have to define a scrollLeft because we're only scrolling vertically.
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
    pinType: document.querySelector(".main").style.transform
      ? "transform"
      : "fixed",
  });

  // each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll.
  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  // after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
  ScrollTrigger.refresh();
}

locomotiveScrollTrigger();

function videoConAnimation() {
  videocon.addEventListener("mouseenter", function () {
    tl.to(playbtn, {
      scale: 1,
      opacity: 1,
    });
  });

  videocon.addEventListener("mouseleave", function () {
    tl.to(playbtn, {
      scale: 0,
      opacity: 0,
    });
  });
  videocon.addEventListener("mousemove", function (e) {
    gsap.to(playbtn, {
      left: e.clientX,
      top: e.clientY,
      transform: "translate(-50%, -50%)",
    });
  });

  tl.from(".page1 h1", {
    y: -30,
    delay: 0.5,
    duration: 0.3,
    opacity: 0,
    stagger: 0.3,
  });

  tl.from(".page1 .video-container", {
    opacity: 0,
    scale: 0.9,
    duration: 0.3,
  });
}

videoConAnimation();

function cursorAnimation() {
  childs.forEach((elem) => {
    elem.addEventListener("mouseenter", () => {
      gsap.to(cursor, {
        scale: 1,
      });
    });

    elem.addEventListener("mousemove", (e) => {
      gsap.to(cursor, {
        left: e.clientX,
        top: e.clientY,
      });
    });

    elem.addEventListener("mouseleave", () => {
      gsap.to(cursor, {
        scale: 0,
      });
    });
  });
}

cursorAnimation();

function svgAnimations() {
  gsap.to(".ico svg", {
    transform: "translateY(-145%)",
    duration: 1,
    scrollTrigger: {
      scroller: ".main",
      trigger: ".page1",
      start: "top 0",
      end: "top -10%",
      scrub: true,
    },
  });
}

svgAnimations();

function linkAnimations() {
  gsap.to(links, {
    opacity: 0,
    transform: "translateY(-100%)",
    scrollTrigger: {
      scroller: ".main",
      trigger: ".page1",
      scrub: true,
      start: "top 0",
      end: "top -10%",
    },
  });
}
linkAnimations();

function iconsAnimations() {
  gsap.to(".icons", {
    borderRadius: "20px",
    backgroundColor: "#fff",
    color: "#000",
    scrollTrigger: {
      scroller: ".main",
      trigger: ".page1",
      scrub: true,
      // markers: true,
      start: "top 0",
      end: "top -5%",
    },
  });
}
iconsAnimations();

function imgAnimations() {
  gsap.to(images, {
    opacity: 1,
    scale: 1,
    // stagger: 0.3,
    scrollTrigger: {
      scroller: ".main",
      trigger: ".page4",
      start: "top 75%",
      end: "top 50%",
    },
  });
}

imgAnimations();

function textAnimations() {
  gsap.to(text, {
    delay: 0.5,
    duration: 0.3,
    y: -30,
    opacity: 1,
    stagger: 0.2,
    scrollTrigger: {
      scroller: ".main",
      trigger: ".page4",
      start: "top 75%",
      end: "top 50%",
    },
  });
}

textAnimations();

const btn = document.querySelector(".btn");
const menu = document.querySelector(".top-menu");
const nav = document.querySelectorAll(".links a");
const icons = document.querySelectorAll(".icons i");

btn.addEventListener("click", () => {
  menu.classList.toggle("active");
  gsap.from(".wrapper1 a", {
    opacity: 0,
    y: 10,
    stagger: 0.2,
    delay: 0.3,
    duration: 0.5,
  });
  gsap.from("wrapper .connection,.connection1,.connection2", {
    opacity: 0,
    y: 10,
    stagger: 0.5,
    delay: 0.3,
    duration: 0.5,
  });
  const isActive = menu.classList.contains("active");
  nav.forEach((navs) => {
    navs.style.color = isActive ? "#fff" : "#000";
  });

  icons.forEach((icons) => {
    icons.style.color = isActive ? "#fff" : "#000";
  });
  const tags = document.querySelectorAll(".wrapper a");
  tags.forEach((tagged) => {
    gsap.to(tagged, {});
  });
});

// gsap.to(".page5", {
//   opacity: 1
//   scrollTrigger: {
//     markers: true,
//     scrub:0.2,

//   },
// });

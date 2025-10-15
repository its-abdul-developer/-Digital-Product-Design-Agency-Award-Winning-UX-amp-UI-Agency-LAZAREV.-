function locoMotive() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true,

    // for tablet smooth
    tablet: { smooth: true },

    // for mobile
    smartphone: { smooth: true },
  });
  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  ScrollTrigger.refresh();
}

function loaderAnimation(){
let h1 = document.querySelectorAll('#page1 h1');

gsap.to(h1, {
  y:10,
  duration:0.2,
   stagger: {
        amount: 0.5,
      },
      duration: 0.4,
      ease: "all ease-out 0.2s",
  
})


let tl = gsap.timeline();
tl.from('#page1',{
  opacity:0,
  duration:0.3,
  delay:0.5,
})

tl.from('#page1',{
  transform: 'scaleX(0.7) scaleY(0.1) translateY(80%)',
  borderRadius: '100px',
  duration:1,
  ease: 'expo-out',

})

tl.from('nav', {
  opacity:0,
})

tl.from('#page1 .content',{
  opacity:0,
  duration:0.5,
  stagger:0.2,
})
}

function navAnimation() {
  let nav = document.querySelector("nav");

  nav.addEventListener("mouseenter", function () {
    let tl1 = gsap.timeline();

    tl1.to(".nav-bottom", {
      height: "18vh",
      duration: 0.3,
      ease: "all ease-out 0.2s",
    });

    tl1.set(".nav-part2 h5", {
      display: "block",
    });

    // Reset spans to initial position first
    tl1.set(".nav-part2 h5 span", {
      y: 25,
    });

    // Now animate from y:25 to y:0
    tl1.to(".nav-part2 h5 span", {
      y: 0,
      stagger: {
        amount: 0.5,
      },
      duration: 0.4,
      ease: "all ease-out 0.2s",
    });
  });

  nav.addEventListener("mouseleave", function () {
    let tl1 = gsap.timeline();

    tl1.to(".nav-part2 h5 span", {
      y: 25,
      stagger: {
        amount: 0.2,
      },
      duration: 0.3,
    });

    tl1.set(".nav-part2 h5", { display: "none" });

    tl1.to(".nav-bottom", {
      height: "0vh",
      duration: 0.3,
      ease: "all ease-in-out 0.2s",
    });
  });
}

function page2Animation() {
  let rightElem = document.querySelectorAll(".right-elem");

  rightElem.forEach((elem) => {
    const child = elem.childNodes[5]; // ensure this is correct element

    elem.addEventListener("mouseenter", () => {
      gsap.to(child, {
        opacity: 1,
        scale: 1,
      });
    });

    elem.addEventListener("mousemove", (dets) => {
      gsap.to(child, {
        x: dets.clientX - elem.getBoundingClientRect().x - 50,
        y: dets.clientY - elem.getBoundingClientRect().y - 135,
      });
    });

    elem.addEventListener("mouseleave", () => {
      gsap.to(child, {
        opacity: 0,
        scale: 0,
      });
    });
  });
}

function page3VideoAnimation() {
  let page3Center = document.querySelector("#page3-center");
  let video = document.querySelector("#page3 video");

  page3Center.addEventListener("click", () => {
    video.play();

    gsap.to(video, {
      scaleX: 1,
      scaleY: 1,
      opacity: 1,
      borderRadius: 0,
      duration: 0.2,
      ease: "all linear 1s",
    });
  });

  video.addEventListener("click", () => {
    video.pause();

    gsap.to(video, {
      scaleX: 0.7,
      scaleY: 0,
      opacity: 0,
      borderRadius: "3vw",
      duration: 0.2,
      ease: "all linear 1s",
    });
  });
}

function page6Animation() {
  // For Left

  let page6Left = document.querySelector(".page6-bottom-left-elem");
  gsap.to(page6Left, {
    y: "500%",
    duration: 1,
    stagger: 1,
    scrollTrigger: {
      trigger: ".page6-bottom-left-elem",
      scroller: "#main",
      start: "top 15%",
      end: "bottom -180%",
      scrub: true,
    },
  });

  // For Right

  let page6BottomRightElem = document.querySelectorAll(
    ".page6-bottom-right-elem"
  );
  let page6Img = document.querySelectorAll(".page6-img img");
  let page6video = document.querySelectorAll(".page6-img video");
  let page6 = document.querySelectorAll(".page6-img");

  page6BottomRightElem.forEach((elem, index) => {
    elem.addEventListener("mouseenter", () => {
      // Animate height upward
      gsap.to(page6[index], {
        height: "45vh",
        duration: 0.5,
        ease: "power2.out",
      });

      // Swap image to video
      page6Img[index].style.opacity = 0;
      page6video[index].style.opacity = 1;
      page6video[index].play();
    });

    elem.addEventListener("mouseleave", () => {
      // Shrink height back
      gsap.to(page6[index], {
        height: "28vh",
        duration: 0.5,
        ease: "power2.out",
      });

      // Swap video to image
      page6Img[index].style.opacity = 1;
      page6video[index].style.opacity = 0;
      page6video[index].load();
      // page6video[index].currentTime = 0;
    });
  });
}

function page7Animation() {
  let sectionRight = document.querySelectorAll(".section1-right");

  sectionRight.forEach((elem) => {
    elem.addEventListener("mouseenter", () => {
      // console.log(elem.childNodes);
      elem.childNodes[3].style.opacity = 1;
      elem.childNodes[3].play();
    });

    elem.addEventListener("mouseleave", () => {
      elem.childNodes[3].style.opacity = 0;
      elem.childNodes[3].load();
    });
  });
}

function page9Animation() {
  //  gsap.registerPlugin(ScrollTrigger);

  let btn = document.querySelector("#page9 button");

  gsap.to(btn, {
    y: () => {
      // Get the height of the right content to calculate how far to move
      const right = document.querySelector("#page9-right");
      return right.scrollHeight - btn.offsetHeight;
    },
    ease: "none",
    scrollTrigger: {
      trigger: "#page9-right", // sync with right content
      scroller: "#main",
      start: "top 15%",
      end: "bottom 100%",
      scrub: true,
      // markers: true
    },
  });

  let page9Elem = document.querySelectorAll(".page9-elem");
  var upDown = document.querySelectorAll(".up-down");
  let page9Container = document.querySelectorAll(".page9-container");
  let isVisible = true;
  // let over = document.querySelectorAll(".over");

  page9Elem.forEach((elem) => {
    let over = elem.querySelector(".over");
    elem.addEventListener("mouseenter", () => {
      gsap.to(over, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "all ease-out 1s",
      });
    });
    elem.addEventListener("mouseleave", () => {
      gsap.to(over, {
        opacity: 0,
        y: "-100%",
        duration: 0.5,
        ease: "all ease-in-out 1s",
      });
    });
  });

  upDown.forEach((btn, index) => {
    let container = page9Container[index];
    let isVisible = true;

    btn.addEventListener("click", () => {
      if (isVisible) {
        container.style.opacity = "0";
        container.style.transition = "all linear 1s";
        container.style.height = "0px";
        // container.style.overflow = "hidden";
      } else {
        container.style.opacity = "1";
        container.style.height = "auto";
        container.style.transition = "all linear 0.3s";
        // container.style.overflow = "visible";
      }
      isVisible = !isVisible;
    });
  });
}

function page11BottomAnimation() {
  gsap.to(".page11-bottom-parts h4", {
    x: 100,
    duration: 2,
    stagger: {
      amount: -0.5,
    },
    scrollTrigger: {
      trigger: ".page11-bottom-parts",
      scroller: "#main",
      start: "top 80%",
      end: "top -70%",
      scrub: true,
    },
  });
}

function page12Animation() {
  let page12Left = document.querySelector(".page12-left-content");

  gsap.to(page12Left, {
    y: 400,
    duration: 3,
    scrollTrigger: {
      trigger: ".page12-left-content",
      scroller: "#main",
      start: "top 8%",
      end: "bottom 15%",
      // markers: true,
      scrub: true,
    },
  });
}

function page13Animation() {
  let page13Top = document.querySelectorAll(".page13-top-elem");
  let page13Cursr = document.querySelectorAll(".page13-cursr");

  page13Top.forEach((elem4) => {
    elem4.addEventListener("mousemove", (dets) => {
      gsap.to(page13Cursr, {
        x: dets.clientX - elem4.getBoundingClientRect().x - 80,
        y: dets.clientY - elem4.getBoundingClientRect().y - 100,
        opacity: 1,
        scale: 1,
      });
    });

    elem4.addEventListener("mouseleave", () => {
      gsap.to(page13Cursr, {
        opacity: 0,
        scale: 0,
      });
    });
  });
}

function page14Animation() {
  let btn2 = document.querySelector("#page14-bottom button");

  gsap.to(btn2, {
    y: 300,
    duration: 0.3,
    scrollTrigger: {
      trigger: "#page14-bottom button",
      scroller: "#main",
      top: "top 100%",
      // end: 'bottom 10%',
      // markers: true,
      scrub: true,
    },
  });
}

function page15Animation() {
  let page15Elem1 = document.querySelectorAll(".page15-bottom-elem1");
  let page15Elem2 = document.querySelectorAll(".page15-bottom-elem2");
  let page15H3 = document.querySelectorAll(".page15-bottom-elem1 h3");

  page15Elem1.forEach((elem3, index) => {
    elem3.addEventListener("click", () => {
      let relatedElem2 = page15Elem2[index];
      let relatedH3 = page15H3[index];

      // Check current display status
      if (relatedElem2.style.display === "inline-block") {
        // Agar already visible hai to hide karo aur font weight normal karo
        relatedElem2.style.display = "none";
        relatedH3.style.fontWeight = "500";
        relatedH3.style.color = "#ffffff9e";
        elem1.style.borderTop = "1px solid #3c3c3c";
      } else {
        // Clicked wale ko show karo aur bold karo
        relatedElem2.style.display = "inline-block";
        relatedH3.style.fontWeight = "700";
        relatedH3.style.color = "white";
        elem1.style.borderTop = "2px solid #fff";
      }
    });
  });
}

function page16Animation() {
  let page16BottomSVG = document.querySelector("#page16-bottom svg");

  gsap.to(page16BottomSVG, {
    rotation: "360deg",
    duration: 2,
    scrollTrigger: {
      trigger: "#page16-bottom svg",
      scroller: "#main",
      start: "top 50%",
      end: "bottom -50%",
      // markers: true,
      scrub: true,
    },
  });
}

function headerAnimation() {
  let header1LeftTop = document.querySelector(".header1-left-top");
  let header1Cursor = document.querySelector(".header1-cursor");

  header1LeftTop.addEventListener("mousemove", (dets) => {
    gsap.to(header1Cursor, {
      x: dets.clientX - header1LeftTop.getBoundingClientRect().x - 80,
      y: dets.clientY - header1LeftTop.getBoundingClientRect().y - 100,
      opacity: 1,
      scale: 1,
    });
  });

  header1LeftTop.addEventListener("mouseleave", () => {
    gsap.to(header1Cursor, {
      opacity: 0,
      scale: 0,
    });
  });
}

locoMotive();
navAnimation();
page2Animation();
page3VideoAnimation();
page6Animation();
page7Animation();
page9Animation();
page11BottomAnimation();
page12Animation();
page13Animation();
page14Animation();
page15Animation();
page16Animation();
headerAnimation();

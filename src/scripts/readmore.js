import { gsap } from "gsap";
import { Elastic, Power4, Back } from "gsap/all";

gsap.registerPlugin(Elastic, Power4, Back);
const readMoreButtons = document.querySelectorAll(".card-body");

readMoreButtons.forEach((current, index, array) => {
  const tl = gsap.timeline({ paused: true });

  const button = current;
  const text = button.querySelector(".text");
  const arrow = button.querySelector(".arrow");

  // gsap.set(button, {
  //   width: "3em",
  // });
  gsap.set(text, {
    opacity: 0,
    scaleX: 1,
    transformOrigin: "0% 50%",
  });
  gsap.set(arrow, {
    right: "60%",
  });

  tl.to(button, {
    width: "261.119px",
    duration: 0.5,
    // ease: Elastic.easeOut.config(1, 0.3),
    ease: "linear",
  });
  tl.to(
    arrow,
    {
      x: "7em",
      duration: 0.5,
      // ease: Power4.easeIn,
      ease: "linear",
    },
    0
  );
  tl.to(
    text,
    {
      opacity: 1,
      scaleX: 1,
      duration: 0.5,
      // ease: Back.easeOut.config(4),
      ease: "linear",
    },
    0.5
  );

  button.addEventListener("mouseenter", () => {
    tl.play();
  });
  button.addEventListener("mouseleave", () => {
    tl.reverse();
  });
});

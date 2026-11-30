/* =========================================================
   BRYAN RAMOS-MORALES
   SOFT HANDMADE WORLD
========================================================= */

(() => {

  const home =
    document.getElementById(
      "soft-world-home"
    );

  if (!home) return;


  const reducedMotion =
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;


  const finePointer =
    window.matchMedia(
      "(pointer: fine)"
    ).matches;


  const desktop =
    window.matchMedia(
      "(min-width: 861px)"
    ).matches;


  const clamp =
    (value, min, max) =>
      Math.max(
        min,
        Math.min(max, value)
      );


  /* =======================================================
     HEADER
  ======================================================= */

  const updateHeader = () => {

    document.body.classList.toggle(
      "home-scrolled",
      window.scrollY > 34
    );

  };

  updateHeader();

  window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
  );


  /* =======================================================
     REVEALS
  ======================================================= */

  if (!reducedMotion) {

    home.classList.add(
      "soft-motion-ready"
    );


    const observer =
      new IntersectionObserver(

        entries => {

          entries.forEach(
            entry => {

              if (
                entry.isIntersecting
              ) {

                entry.target.classList.add(
                  "is-in"
                );

                observer.unobserve(
                  entry.target
                );

              }

            }
          );

        },

        {
          threshold: .12,
          rootMargin:
            "0px 0px -6% 0px"
        }

      );


    home
      .querySelectorAll(
        ".soft-reveal"
      )
      .forEach(
        item =>
          observer.observe(item)
      );

  }


  /* =======================================================
     HERO PARALLAX
  ======================================================= */

  const hero =
    home.querySelector(
      ".soft-hero"
    );


  let pointerX =
    window.innerWidth * .4;


  let pointerY =
    window.innerHeight * .45;


  if (
    hero &&
    !reducedMotion &&
    finePointer
  ) {

    hero.addEventListener(

      "pointermove",

      event => {

        if (
          event.pointerType === "touch"
        ) return;


        const rect =
          hero.getBoundingClientRect();


        const nx =
          (
            event.clientX -
            rect.left
          ) /
          rect.width -
          .5;


        const ny =
          (
            event.clientY -
            rect.top
          ) /
          rect.height -
          .5;


        hero.style.setProperty(
          "--hero-x",
          `${nx * -18}px`
        );


        hero.style.setProperty(
          "--hero-y",
          `${ny * -12}px`
        );

      },

      { passive: true }

    );

  }


  /* =======================================================
     SCROLL DEPTH
  ======================================================= */

  const workscape =
    home.querySelector(
      ".soft-workscape"
    );


  const paths =
    home.querySelector(
      ".soft-paths"
    );


  const seam =
    document.getElementById(
      "soft-seam"
    );


  let scrollTicking = false;


  function updateDepth() {

    scrollTicking = false;


    if (
      !reducedMotion &&
      workscape
    ) {

      const rect =
        workscape.getBoundingClientRect();


      const offset =
        clamp(
          (
            window.innerHeight -
            rect.top
          ) * -.035,
          -45,
          28
        );


      workscape.style.setProperty(
        "--work-scroll",
        `${offset}px`
      );

    }


    if (
      !reducedMotion &&
      paths
    ) {

      const rect =
        paths.getBoundingClientRect();


      const offset =
        clamp(
          (
            window.innerHeight -
            rect.top
          ) * -.025,
          -34,
          24
        );


      paths.style.setProperty(
        "--paths-scroll",
        `${offset}px`
      );

    }


    if (
      !reducedMotion &&
      seam
    ) {

      const rect =
        seam.getBoundingClientRect();


      const center =
        rect.top +
        rect.height / 2;


      const distance =
        Math.abs(
          center -
          window.innerHeight / 2
        );


      const proximity =
        clamp(
          1 -
          distance /
          (
            window.innerHeight *
            .85
          ),
          0,
          1
        );


      seam.style.setProperty(
        "--seam-y",
        `${(proximity - .5) * 10}px`
      );


      seam.style.setProperty(
        "--seam-stretch",
        String(
          .99 +
          proximity * .025
        )
      );


      seam.style.setProperty(
        "--beetle-x",
        `${20 + proximity * 48}%`
      );


      seam.style.setProperty(
        "--beetle-r",
        `${-10 + proximity * 17}deg`
      );

    }

  }


  function requestDepth() {

    if (
      scrollTicking
    ) return;


    scrollTicking = true;


    requestAnimationFrame(
      updateDepth
    );

  }


  updateDepth();


  window.addEventListener(
    "scroll",
    requestDepth,
    { passive: true }
  );


  window.addEventListener(
    "resize",
    requestDepth
  );


  /* =======================================================
     PHYSICAL PROJECT TILT
  ======================================================= */

  if (
    finePointer &&
    !reducedMotion
  ) {

    home
      .querySelectorAll(
        "[data-physical-project]"
      )
      .forEach(
        project => {

          project.addEventListener(

            "pointermove",

            event => {

              if (
                event.pointerType ===
                "touch"
              ) return;


              const rect =
                project
                  .getBoundingClientRect();


              const x =
                (
                  event.clientX -
                  rect.left
                ) /
                rect.width -
                .5;


              const y =
                (
                  event.clientY -
                  rect.top
                ) /
                rect.height -
                .5;


              project.style.setProperty(
                "--tilt-y",
                `${x * 4.5}deg`
              );


              project.style.setProperty(
                "--tilt-x",
                `${y * -3.5}deg`
              );


              project.style.setProperty(
                "--object-x",
                `${x * 5}px`
              );


              project.style.setProperty(
                "--object-y",
                `${y * 4}px`
              );

            }

          );


          project.addEventListener(

            "pointerleave",

            () => {

              project.style.setProperty(
                "--tilt-y",
                "0deg"
              );


              project.style.setProperty(
                "--tilt-x",
                "0deg"
              );


              project.style.setProperty(
                "--object-x",
                "0px"
              );


              project.style.setProperty(
                "--object-y",
                "0px"
              );

            }

          );

        }
      );

  }


  /* =======================================================
     GHOST RIVERS PHYSICAL PEEL
  ======================================================= */

  const ghostProject =
    home.querySelector(
      "[data-reveal-project]"
    );


  if (
    ghostProject &&
    finePointer &&
    !reducedMotion
  ) {

    ghostProject.addEventListener(

      "pointermove",

      event => {

        if (
          event.pointerType === "touch"
        ) return;


        const rect =
          ghostProject
            .getBoundingClientRect();


        const x =
          clamp(
            (
              event.clientX -
              rect.left
            ) /
            rect.width,
            0,
            1
          );


        const y =
          clamp(
            (
              event.clientY -
              rect.top
            ) /
            rect.height,
            0,
            1
          );


        const nearFlap =
          x > .47 &&
          y < .58;


        ghostProject.style.setProperty(
          "--flap-y",
          nearFlap
            ? `${-10 - (x - .47) * 26}deg`
            : "-2deg"
        );


        ghostProject.style.setProperty(
          "--flap-x",
          nearFlap
            ? `${5 + (.58 - y) * 18}deg`
            : "1deg"
        );


        ghostProject.style.setProperty(
          "--flap-tx",
          nearFlap
            ? `${(x - .67) * 18}px`
            : "0px"
        );


        ghostProject.style.setProperty(
          "--flap-ty",
          nearFlap
            ? "-11px"
            : "0px"
        );


        ghostProject.style.setProperty(
          "--poster-lift",
          nearFlap
            ? "-12px"
            : "0px"
        );


        ghostProject.style.setProperty(
          "--river-x",
          `${(x - .5) * 8}px`
        );


        ghostProject.style.setProperty(
          "--river-y",
          `${(y - .5) * 5}px`
        );


        ghostProject.style.setProperty(
          "--detail-x",
          `${(x - .5) * -6}px`
        );


        ghostProject.style.setProperty(
          "--detail-y",
          `${(y - .5) * -5}px`
        );

      }

    );


    ghostProject.addEventListener(

      "pointerleave",

      () => {

        [
          "--flap-y",
          "--flap-x"
        ].forEach(
          key =>
            ghostProject
              .style
              .setProperty(
                key,
                "0deg"
              )
        );


        [
          "--flap-tx",
          "--flap-ty",
          "--poster-lift",
          "--river-x",
          "--river-y",
          "--detail-x",
          "--detail-y"
        ].forEach(
          key =>
            ghostProject
              .style
              .setProperty(
                key,
                "0px"
              )
        );

      }

    );

  }


  /* =======================================================
     CUSTOM CURSOR
     SYSTEM POINTER STAYS UNTIL THIS IS VERIFIED LOADED
  ======================================================= */

  const probe =
    document.getElementById(
      "geo-probe"
    );


  const probeImage =
    document.getElementById(
      "geo-probe-image"
    );


  const thread =
    document.getElementById(
      "probe-thread"
    );


  const threadPath =
    document.getElementById(
      "probe-thread-path"
    );


  const cursorAssets = {

    neutral:
      "/assets/art/cursor-neutral.png",

    left:
      "/assets/art/cursor-left.png",

    right:
      "/assets/art/cursor-right.png"

  };


  let assetsLoaded = false;


  let customCursorActive = false;


  let visualX =
    pointerX;


  let visualY =
    pointerY;


  let previousX =
    pointerX;


  let previousY =
    pointerY;


  let currentState =
    "neutral";


  let idleTimer = null;


  const trail =
    Array.from(
      { length: 12 },
      () => ({
        x: pointerX,
        y: pointerY
      })
    );


  function preloadCursorAssets() {

    const promises =
      Object
        .values(
          cursorAssets
        )
        .map(
          src =>
            new Promise(
              resolve => {

                const image =
                  new Image();


                image.onload =
                  () =>
                    resolve(true);


                image.onerror =
                  () =>
                    resolve(false);


                image.src =
                  src;

              }
            )
        );


    Promise
      .all(promises)
      .then(
        results => {

          assetsLoaded =
            results.some(Boolean);

        }
      );

  }


  preloadCursorAssets();


  function activateCursor() {

    if (
      customCursorActive ||
      !assetsLoaded ||
      !probe
    ) return;


    customCursorActive = true;


    document.body.classList.add(
      "probe-ready"
    );


    probe.classList.add(
      "is-visible"
    );


    if (thread) {

      thread.classList.add(
        "is-visible"
      );

    }

  }


  function setCursorState(
    state
  ) {

    if (
      !probeImage ||
      state === currentState
    ) return;


    currentState =
      state;


    probeImage.src =
      cursorAssets[state];

  }


  function drawThread() {

    if (
      !threadPath
    ) return;


    let d = "";


    for (
      let i =
        trail.length - 1;

      i >= 0;

      i -= 1
    ) {

      const p =
        trail[i];


      if (
        i ===
        trail.length - 1
      ) {

        d +=
          `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} `;

      } else {

        const next =
          trail[i + 1];


        const midX =
          (p.x + next.x) / 2;


        const midY =
          (p.y + next.y) / 2;


        d +=
          `Q ${next.x.toFixed(1)} ${next.y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)} `;

      }

    }


    threadPath.setAttribute(
      "d",
      d.trim()
    );

  }


  function animateCursor() {

    if (
      !probe ||
      !finePointer ||
      !desktop ||
      reducedMotion
    ) return;


    visualX +=
      (
        pointerX -
        visualX
      ) * .34;


    visualY +=
      (
        pointerY -
        visualY
      ) * .34;


    const dx =
      pointerX -
      previousX;


    const dy =
      pointerY -
      previousY;


    previousX =
      pointerX;


    previousY =
      pointerY;


    const speed =
      Math.hypot(
        dx,
        dy
      );


    if (
      dx > 2.2
    ) {

      setCursorState(
        "right"
      );

    } else if (
      dx < -2.2
    ) {

      setCursorState(
        "left"
      );

    } else if (
      speed < 1.25
    ) {

      setCursorState(
        "neutral"
      );

    }


    probe.style.transform =
      `translate3d(${visualX}px, ${visualY}px, 0) translate(-43%, -48%)`;


    probe.style.setProperty(
      "--probe-tilt",
      `${clamp(dy * .55, -15, 15)}deg`
    );


    probe.style.setProperty(
      "--probe-scale",
      String(
        1 +
        clamp(
          speed / 260,
          0,
          .11
        )
      )
    );


    trail[0].x +=
      (
        visualX -
        trail[0].x
      ) * .42;


    trail[0].y +=
      (
        visualY -
        trail[0].y
      ) * .42;


    for (
      let i = 1;
      i < trail.length;
      i += 1
    ) {

      const leader =
        trail[i - 1];


      const point =
        trail[i];


      const drag =
        Math.max(
          .11,
          .25 -
          i * .009
        );


      point.x +=
        (
          leader.x -
          point.x
        ) * drag;


      point.y +=
        (
          leader.y -
          point.y
        ) * drag;

    }


    drawThread();


    requestAnimationFrame(
      animateCursor
    );

  }


  if (
    probe &&
    probeImage &&
    finePointer &&
    desktop &&
    !reducedMotion
  ) {

    window.addEventListener(

      "pointermove",

      event => {

        if (
          event.pointerType ===
          "touch"
        ) return;


        pointerX =
          event.clientX;


        pointerY =
          event.clientY;


        activateCursor();


        if (
          customCursorActive
        ) {

          probe.classList.add(
            "is-visible"
          );


          if (thread) {

            thread.classList.add(
              "is-visible"
            );

          }

        }


        window.clearTimeout(
          idleTimer
        );


        idleTimer =
          window.setTimeout(
            () =>
              setCursorState(
                "neutral"
              ),
            150
          );

      },

      { passive: true }

    );


    window.addEventListener(

      "pointerdown",

      () =>
        probe.classList.add(
          "is-pressed"
        )

    );


    window.addEventListener(

      "pointerup",

      () =>
        probe.classList.remove(
          "is-pressed"
        )

    );


    window.addEventListener(

      "blur",

      () => {

        probe.classList.remove(
          "is-visible"
        );


        if (thread) {

          thread.classList.remove(
            "is-visible"
          );

        }

      }

    );


    home
      .querySelectorAll(
        "a, button, [data-physical-project]"
      )
      .forEach(
        element => {

          element.addEventListener(

            "pointerenter",

            () =>
              probe.classList.add(
                "is-hot"
              )

          );


          element.addEventListener(

            "pointerleave",

            () =>
              probe.classList.remove(
                "is-hot"
              )

          );

        }
      );


    animateCursor();

  }


  /* =======================================================
     RESIZE
  ======================================================= */

  window.addEventListener(

    "resize",

    () => {

      updateDepth();

    }

  );

})();

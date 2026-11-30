(() => {

  const home =
    document.getElementById(
      "diorama-home"
    );


  if (!home) return;



  const reducedMotion =
    window
      .matchMedia(
        "(prefers-reduced-motion: reduce)"
      )
      .matches;


  const finePointer =
    window
      .matchMedia(
        "(pointer: fine)"
      )
      .matches;



  const clamp =
    (value, min, max) =>
      Math.max(
        min,
        Math.min(
          max,
          value
        )
      );



  /* =======================================================
     ROOM REVEALS
  ======================================================= */

  if (!reducedMotion) {

    home.classList.add(
      "motion-enabled"
    );


    const observer =
      new IntersectionObserver(

        entries => {

          entries.forEach(

            entry => {

              if (
                entry.isIntersecting
              ) {

                entry
                  .target
                  .classList
                  .add(
                    "is-visible"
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
            "0px 0px -5% 0px"
        }

      );


    home
      .querySelectorAll(
        ".room-reveal"
      )
      .forEach(

        element =>
          observer.observe(
            element
          )

      );

  }



  /* =======================================================
     ROOM DEPTH
  ======================================================= */

  if (
    finePointer &&
    !reducedMotion
  ) {

    home
      .querySelectorAll(
        "[data-room-stage]"
      )
      .forEach(

        stage => {

          stage.addEventListener(

            "pointermove",

            event => {

              const rect =
                stage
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


              stage
                .style
                .setProperty(
                  "--stage-x",
                  `${x * -5}px`
                );


              stage
                .style
                .setProperty(
                  "--stage-y",
                  `${y * -4}px`
                );

            }

          );


          stage.addEventListener(

            "pointerleave",

            () => {

              stage
                .style
                .setProperty(
                  "--stage-x",
                  "0px"
                );


              stage
                .style
                .setProperty(
                  "--stage-y",
                  "0px"
                );

            }

          );

        }

      );

  }



  /* =======================================================
     PHYSICAL BUTTON RESPONSE
  ======================================================= */

  home
    .querySelectorAll(
      "[data-physical-button]"
    )
    .forEach(

      button => {


        if (
          finePointer &&
          !reducedMotion
        ) {

          button.addEventListener(

            "pointermove",

            event => {

              const rect =
                button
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


              button
                .style
                .setProperty(
                  "--object-x",
                  `${x * 4}px`
                );


              button
                .style
                .setProperty(
                  "--object-y",
                  `${y * 3}px`
                );

            }

          );


          button.addEventListener(

            "pointerleave",

            () => {

              button
                .style
                .setProperty(
                  "--object-x",
                  "0px"
                );


              button
                .style
                .setProperty(
                  "--object-y",
                  "0px"
                );


              button
                .classList
                .remove(
                  "is-pressed"
                );

            }

          );

        }



        button.addEventListener(

          "pointerdown",

          () =>
            button
              .classList
              .add(
                "is-pressed"
              )

        );


        button.addEventListener(

          "pointerup",

          () =>
            button
              .classList
              .remove(
                "is-pressed"
              )

        );

      }

    );



  /* =======================================================
     PROJECT OBJECT DEPTH
  ======================================================= */

  if (
    finePointer &&
    !reducedMotion
  ) {

    home
      .querySelectorAll(
        "[data-project-object]"
      )
      .forEach(

        project => {

          project.addEventListener(

            "pointermove",

            event => {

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


              project
                .style
                .setProperty(
                  "--tilt-y",
                  `${x * 4}deg`
                );


              project
                .style
                .setProperty(
                  "--tilt-x",
                  `${y * -3}deg`
                );


              project
                .style
                .setProperty(
                  "--project-x",
                  `${x * 4}px`
                );


              project
                .style
                .setProperty(
                  "--project-y",
                  `${y * 3}px`
                );

            }

          );


          project.addEventListener(

            "pointerleave",

            () => {

              project
                .style
                .setProperty(
                  "--tilt-y",
                  "0deg"
                );


              project
                .style
                .setProperty(
                  "--tilt-x",
                  "0deg"
                );


              project
                .style
                .setProperty(
                  "--project-x",
                  "0px"
                );


              project
                .style
                .setProperty(
                  "--project-y",
                  "0px"
                );

            }

          );

        }

      );

  }



  /* =======================================================
     CURSOR COMPANION
     NORMAL CURSOR IS NEVER HIDDEN
  ======================================================= */

  const companion =
    document.getElementById(
      "geo-companion"
    );


  const companionImage =
    document.getElementById(
      "geo-companion-image"
    );


  const thread =
    document.getElementById(
      "companion-thread"
    );


  const threadPath =
    document.getElementById(
      "companion-thread-path"
    );


  if (
    companion &&
    companionImage &&
    thread &&
    threadPath &&
    finePointer &&
    !reducedMotion
  ) {


    const images = {

      neutral:
        "/assets/art/cursor-neutral.png",

      left:
        "/assets/art/cursor-left.png",

      right:
        "/assets/art/cursor-right.png"

    };


    let pointerX =
      window.innerWidth / 2;


    let pointerY =
      window.innerHeight / 2;


    let objectX =
      pointerX + 55;


    let objectY =
      pointerY + 50;


    let lastPointerX =
      pointerX;


    let currentImage =
      "neutral";


    let hasMoved =
      false;



    Object
      .values(images)
      .forEach(

        source => {

          const image =
            new Image();

          image.src =
            source;

        }

      );



    function setCompanionImage(
      direction
    ) {

      if (
        direction ===
        currentImage
      ) return;


      currentImage =
        direction;


      companionImage.src =
        images[direction];

    }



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


        if (!hasMoved) {

          hasMoved =
            true;


          companion
            .classList
            .add(
              "is-visible"
            );


          thread
            .classList
            .add(
              "is-visible"
            );

        }


        const dx =
          pointerX -
          lastPointerX;


        lastPointerX =
          pointerX;


        if (
          dx > 3
        ) {

          setCompanionImage(
            "right"
          );

        } else if (
          dx < -3
        ) {

          setCompanionImage(
            "left"
          );

        }

      },

      {
        passive: true
      }

    );



    let idleTimer =
      null;


    window.addEventListener(

      "pointermove",

      () => {

        window.clearTimeout(
          idleTimer
        );


        idleTimer =
          window.setTimeout(

            () =>
              setCompanionImage(
                "neutral"
              ),

            120

          );

      },

      {
        passive: true
      }

    );



    function drawThread() {

      const startX =
        pointerX + 3;


      const startY =
        pointerY + 3;


      const endX =
        objectX + 4;


      const endY =
        objectY + 4;


      const controlX =
        (
          startX +
          endX
        ) / 2 +
        (
          endY -
          startY
        ) * .08;


      const controlY =
        (
          startY +
          endY
        ) / 2 +
        11;


      const path =
        `M ${startX.toFixed(1)} ${startY.toFixed(1)}
         Q ${controlX.toFixed(1)} ${controlY.toFixed(1)}
         ${endX.toFixed(1)} ${endY.toFixed(1)}`;


      threadPath.setAttribute(
        "d",
        path
      );

    }



    function animateCompanion() {

      const targetX =
        pointerX +
        56;


      const targetY =
        pointerY +
        46;


      objectX +=
        (
          targetX -
          objectX
        ) * .16;


      objectY +=
        (
          targetY -
          objectY
        ) * .16;


      const dx =
        targetX -
        objectX;


      const dy =
        targetY -
        objectY;


      const speed =
        Math.hypot(
          dx,
          dy
        );


      companion
        .style
        .setProperty(
          "--companion-tilt",
          `${clamp(dy * .18, -11, 11)}deg`
        );


      companion
        .style
        .setProperty(
          "--companion-scale",
          String(
            1 +
            clamp(
              speed / 400,
              0,
              .075
            )
          )
        );


      companion.style.transform =
        `translate3d(
          ${objectX}px,
          ${objectY}px,
          0
        )
        translate(-50%, -50%)`;


      drawThread();


      requestAnimationFrame(
        animateCompanion
      );

    }



    animateCompanion();


    window.addEventListener(

      "blur",

      () => {

        companion
          .classList
          .remove(
            "is-visible"
          );


        thread
          .classList
          .remove(
            "is-visible"
          );

      }

    );

  }

})();

(() => {

  const home =
    document.getElementById(
      "set-home"
    );


  if (!home) return;



  const finePointer =
    window
      .matchMedia(
        "(pointer: fine)"
      )
      .matches;


  const reducedMotion =
    window
      .matchMedia(
        "(prefers-reduced-motion: reduce)"
      )
      .matches;


  if (
    !finePointer ||
    reducedMotion
  ) {
    return;
  }



  /* =======================================================
     VERY LIGHT BACKGROUND DEPTH
  ======================================================= */

  home
    .querySelectorAll(
      ".set-screen"
    )
    .forEach(screen => {

      screen.addEventListener(
        "pointermove",
        event => {

          const rect =
            screen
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


          screen.style.setProperty(
            "--scene-x",
            `${x * -1.6}px`
          );


          screen.style.setProperty(
            "--scene-y",
            `${y * -1.2}px`
          );

        }
      );


      screen.addEventListener(
        "pointerleave",
        () => {

          screen.style.setProperty(
            "--scene-x",
            "0px"
          );


          screen.style.setProperty(
            "--scene-y",
            "0px"
          );

        }
      );

    });



  /* =======================================================
     SOFT PHYSICAL NAVIGATION
  ======================================================= */

  home
    .querySelectorAll(
      "[data-soft-button]"
    )
    .forEach(button => {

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


          button.style.setProperty(
            "--move-x",
            `${x * 7}px`
          );


          button.style.setProperty(
            "--move-y",
            `${y * 6}px`
          );


          button.style.setProperty(
            "--tilt-y",
            `${x * 7}deg`
          );


          button.style.setProperty(
            "--tilt-x",
            `${y * -5}deg`
          );

        }
      );


      button.addEventListener(
        "pointerleave",
        () => {

          button.style.setProperty(
            "--move-x",
            "0px"
          );


          button.style.setProperty(
            "--move-y",
            "0px"
          );


          button.style.setProperty(
            "--tilt-y",
            "0deg"
          );


          button.style.setProperty(
            "--tilt-x",
            "0deg"
          );


          button.classList.remove(
            "is-pressed"
          );

        }
      );


      button.addEventListener(
        "pointerdown",
        () => {

          button.classList.add(
            "is-pressed"
          );

        }
      );


      button.addEventListener(
        "pointerup",
        () => {

          button.classList.remove(
            "is-pressed"
          );

        }
      );

    });



  /* =======================================================
     PROJECT PRINT DEPTH
  ======================================================= */

  home
    .querySelectorAll(
      "[data-artifact]"
    )
    .forEach(artifact => {

      artifact.addEventListener(
        "pointermove",
        event => {

          const rect =
            artifact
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


          artifact.style.setProperty(
            "--artifact-tilt-y",
            `${x * 3.4}deg`
          );


          artifact.style.setProperty(
            "--artifact-tilt-x",
            `${y * -2.8}deg`
          );


          artifact.style.setProperty(
            "--artifact-x",
            `${x * 3}px`
          );


          artifact.style.setProperty(
            "--artifact-y",
            `${y * 3}px`
          );

        }
      );


      artifact.addEventListener(
        "pointerleave",
        () => {

          artifact.style.setProperty(
            "--artifact-tilt-y",
            "0deg"
          );


          artifact.style.setProperty(
            "--artifact-tilt-x",
            "0deg"
          );


          artifact.style.setProperty(
            "--artifact-x",
            "0px"
          );


          artifact.style.setProperty(
            "--artifact-y",
            "0px"
          );

        }
      );

    });



  /* =======================================================
     DRAGONFLY

     REACTS TO POINTER LOCATION WITHOUT CHASING IT.
  ======================================================= */

  const hero =
    home.querySelector(
      ".hero-set"
    );


  const creature =
    document.getElementById(
      "hero-creature"
    );


  if (
    hero &&
    creature
  ) {

    hero.addEventListener(
      "pointermove",
      event => {

        const rect =
          hero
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


        creature.style.setProperty(
          "--fly-x",
          `${x * 28}px`
        );


        creature.style.setProperty(
          "--fly-y",
          `${y * 18}px`
        );


        creature.style.setProperty(
          "--fly-rotate",
          `${x * 10 - 3}deg`
        );

      }
    );


    hero.addEventListener(
      "pointerleave",
      () => {

        creature.style.setProperty(
          "--fly-x",
          "0px"
        );


        creature.style.setProperty(
          "--fly-y",
          "0px"
        );


        creature.style.setProperty(
          "--fly-rotate",
          "-3deg"
        );

      }
    );

  }

})();

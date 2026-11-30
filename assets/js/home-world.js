(() => {

  const home =
    document.getElementById("set-home");


  if (!home) return;


  const finePointer =
    window
      .matchMedia("(pointer: fine)")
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
     SCENE DEPTH
  ======================================================= */

  home
    .querySelectorAll(".set-screen")
    .forEach(screen => {

      screen.addEventListener(
        "pointermove",
        event => {

          const rect =
            screen.getBoundingClientRect();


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
            `${x * -7}px`
          );


          screen.style.setProperty(
            "--scene-y",
            `${y * -5}px`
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
     SOFT BUTTON PHYSICS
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
            button.getBoundingClientRect();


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
            `${x * 5}px`
          );


          button.style.setProperty(
            "--move-y",
            `${y * 4}px`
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
     PHYSICAL PROJECT PRINTS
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
            artifact.getBoundingClientRect();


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
            `${x * 3.5}deg`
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

})();

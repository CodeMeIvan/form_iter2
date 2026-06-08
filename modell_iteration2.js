// Iteration 2 des Gestaltungsmodell: 
// Anpassung der Animationen an die Erkenntnisse der ersten Animation
// Fokusgekoppelte Animation

function setupModelIteration2() {
  const form = document.getElementById("testForm");
  if (!form) return;

  const progressBar = document.getElementById("progressBar");
  const emailField = document.getElementById("email");
  const phoneField = document.getElementById("phone");
  const contactHint = document.getElementById("contactHint");

  const childrenField = document.getElementById("children");
  const childrenSection = document.getElementById("childrenSection");
  const childrenHint = document.getElementById("childrenHint");

  const fields = form.querySelectorAll("input, select, textarea");

  let lastProgress = 0;

  // Initialisierung der Teilbereiche
  setupFocusedFieldFeedback();
  setupFocusedProgressFeedback();
  setupFocusedContextHints();
  setupChildrenFeedback();

  // --------------------------------------------------
  // Hilfsfunktionen
  // --------------------------------------------------

  function getLabelForField(field) {
    if (!field.id) return null;
    return form.querySelector(`label[for="${field.id}"]`);
  }

  function markFocusOrigin(field) {
  const label = getLabelForField(field);
  if (!label) return;

  label.classList.remove("focus-origin-label-reset");
  label.classList.add("focus-origin-label");
}

function resetFocusOrigin(field) {
  const label = getLabelForField(field);
  if (!label) return;

  label.classList.remove("focus-origin-label");
  label.classList.add("focus-origin-label-reset");

  window.setTimeout(() => {
    label.classList.remove("focus-origin-label-reset");
  }, 500);
}

  function triggerFocusLinkedAnimation(field) {
    markFocusOrigin(field);
    triggerProgressAttention(field);
  }

  function isVisible(field) {
    return field && field.offsetParent !== null;
  }

  function isFieldValid(field) {
    return field &&
           field.value.trim() !== "" &&
           field.checkValidity();
  }

  // --------------------------------------------------
  // Zyklus 1 weitergeführt:
  // Lokales Feedback direkt am Eingabefeld
  // --------------------------------------------------

  function setupFocusedFieldFeedback() {

    fields.forEach((field) => {

      field.addEventListener("focus", () => {
        triggerFocusLinkedAnimation(field);
      });

      field.addEventListener("input", () => {
        clearFieldFeedback(field);
      });

      field.addEventListener("blur", () => {
        resetFocusOrigin(field);
        clearFieldFeedback(field);

        if (field.value.trim() === "") {
          clearFieldFeedback(field);
          updateProgress();
          return;
        }

        if (!field.checkValidity()) {
          showError(field);
        } else {
          showSuccess(field);
        }

        updateProgress();
      });

      field.addEventListener("change", () => {
        updateProgress();
      });

    });

    updateContactState();

    if (emailField && phoneField) {
      emailField.addEventListener("input", updateContactState);
      phoneField.addEventListener("input", updateContactState);
    }
  }

  function showError(field) {

    field.classList.remove("input-success");
    field.classList.add("input-error", "focus-error-shake");

    let msg = field.nextElementSibling;

    if (!msg || !msg.classList.contains("error-message")) {
      msg = document.createElement("div");
      msg.className = "error-message";
      field.insertAdjacentElement("afterend", msg);
    }

    msg.textContent = field.validationMessage;
    msg.classList.add("visible", "focus-origin-message");

    window.setTimeout(() => {
      field.classList.remove("focus-error-shake");
      msg.classList.remove("focus-origin-message");
    }, 450);
  }

  function showSuccess(field) {

    field.classList.remove("input-error");
    field.classList.add("input-success", "focus-success-pulse");

    const msg = field.nextElementSibling;

    if (msg && msg.classList.contains("error-message")) {
      msg.classList.remove("visible");
    }

    window.setTimeout(() => {
      field.classList.remove("focus-success-pulse");
    }, 450);
  }

  function clearFieldFeedback(field) {

    field.classList.remove(
      "input-error",
      "input-success",
      "focus-error-shake",
      "focus-success-pulse"
    );

    const msg = field.nextElementSibling;

    if (msg && msg.classList.contains("error-message")) {
      msg.classList.remove("visible", "focus-origin-message");
    }
  }

  function updateContactState() {

    if (!emailField || !phoneField) return;

    const emailFilled = emailField.value.trim() !== "";
    const phoneFilled = phoneField.value.trim() !== "";

    phoneField.classList.toggle("input-inactive", emailFilled);
    emailField.classList.toggle("input-inactive", phoneFilled);
  }

  // --------------------------------------------------
  // Zyklus 2 weitergeführt:
  // Fokusgekoppelte Progressbar
  // --------------------------------------------------

  function setupFocusedProgressFeedback() {
    updateProgress();
  }

  function triggerProgressAttention(field) {

    if (!progressBar || !field) return;

    progressBar.classList.add("progress-focus-aware");

    window.setTimeout(() => {
      progressBar.classList.remove("progress-focus-aware");
    }, 450);
  }

  function flashProgressBar() {

    if (!progressBar) return;

    progressBar.classList.add(
      "progress-flash",
      "progress-focus-linked"
    );

    window.setTimeout(() => {
      progressBar.classList.remove(
        "progress-flash",
        "progress-focus-linked"
      );
    }, 450);
  }

  function completeProgressBar() {

    if (!progressBar) return;

    progressBar.classList.add("progress-complete");
  }

  function updateProgress() {

    if (!progressBar) return;

    const fullNameField = document.getElementById("fullName");
    const destinationField = document.getElementById("destination");
    const travelStartField = document.getElementById("travelStart");
    const travelEndField = document.getElementById("travelEnd");
    const cateringField = document.getElementById("catering");
    const adultsField = document.getElementById("adults");

    const childAgeFields = [
      document.getElementById("childAge1"),
      document.getElementById("childAge2"),
      document.getElementById("childAge3"),
      document.getElementById("childAge4")
    ];

    let totalSteps = 0;
    let completedSteps = 0;

    totalSteps += 1;
    if (isFieldValid(fullNameField)) completedSteps += 1;

    totalSteps += 1;

    const emailValid =
      emailField &&
      emailField.value.trim() !== "" &&
      emailField.checkValidity();

    const phoneValid =
      phoneField &&
      phoneField.value.trim() !== "" &&
      phoneField.checkValidity();

    if (emailValid || phoneValid) {
      completedSteps += 1;
    }

    totalSteps += 1;
    if (isFieldValid(destinationField)) completedSteps += 1;

    totalSteps += 1;
    if (isFieldValid(travelStartField)) completedSteps += 1;

    totalSteps += 1;
    if (isFieldValid(travelEndField)) completedSteps += 1;

    totalSteps += 1;
    if (isFieldValid(cateringField)) completedSteps += 1;

    totalSteps += 1;
    if (isFieldValid(adultsField)) completedSteps += 1;

    totalSteps += 1;
    if (isFieldValid(childrenField)) completedSteps += 1;

    childAgeFields.forEach((field) => {

      if (isVisible(field)) {

        totalSteps += 1;

        if (isFieldValid(field)) {
          completedSteps += 1;
        }
      }
    });

    const percent =
      totalSteps > 0
        ? (completedSteps / totalSteps) * 100
        : 0;

    progressBar.style.width = `${percent}%`;

    if (percent < 100) {
      progressBar.classList.remove("progress-complete");
    }

    if (percent > lastProgress) {
      flashProgressBar();
    }

    if (percent === 100 && lastProgress < 100) {
      completeProgressBar();
    }

    lastProgress = percent;
  }

  // --------------------------------------------------
  // Zyklus 3 weitergeführt:
  // Fokusgekoppelte kontextsensitive Hinweise
  // --------------------------------------------------

  function setupFocusedContextHints() {

    if (!emailField || !phoneField || !contactHint) return;

    emailField.addEventListener("focus", () => {
      showHintFromField(contactHint, emailField);
    });

    phoneField.addEventListener("focus", () => {
      showHintFromField(contactHint, phoneField);
    });

    emailField.addEventListener("blur", handleContactBlur);
    phoneField.addEventListener("blur", handleContactBlur);
  }

  function showHintFromField(hint, field) {
  if (!hint || !field) return;

  field.classList.add("hint-origin-input");

  window.setTimeout(() => {
    hint.classList.add("visible", "focus-origin-hint");
  }, 120);

  window.setTimeout(() => {
    field.classList.remove("hint-origin-input");
    hint.classList.remove("focus-origin-hint");
  }, 600);
}

  function hideHint(hint) {

  if (!hint) return;

  hint.classList.add("focus-origin-hint-hide");  
  window.setTimeout(() => {
    hint.classList.remove(
      "visible",
      "focus-origin-hint",
      "focus-origin-hint-hide"
    );
  }, 400);
}

  function handleContactBlur() {

    window.setTimeout(() => {

      const active = document.activeElement;

      if (
        active !== emailField &&
        active !== phoneField
      ) {
        hideHint(contactHint);
      }

    }, 0);
  }

  // --------------------------------------------------
  // Kindersektion mit fokussierter Kopplung
  // --------------------------------------------------

  function setupChildrenFeedback() {

    if (
      !childrenField ||
      !childrenSection ||
      !childrenHint
    ) return;

    childrenField.addEventListener(
      "change",
      updateChildrenFeedback
    );

    updateChildrenFeedback();
  }

  function updateChildrenFeedback() {

    if (
      !childrenField ||
      !childrenSection ||
      !childrenHint
    ) return;

    const childrenCount = Number(childrenField.value);

    if (childrenCount > 0) {

      childrenSection.classList.add("children-visible");

      window.setTimeout(() => {
        showHintFromField(childrenHint, childrenField);
      }, 450);

    } else {

      hideHint(childrenHint);
      childrenSection.classList.remove("children-visible");
    }

    updateProgress();
  }
}
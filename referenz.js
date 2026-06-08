function setupReferenceForm() {
  const form = document.getElementById("testForm");
  if (!form) return; // Sicherheitsüberprüfung: Formular existiert?
  
  // Zugriff auf relevante Felder
  const emailField = document.getElementById("email");
  const phoneField = document.getElementById("phone");
  const travelStartField = document.getElementById("travelStart");
  const travelEndField = document.getElementById("travelEnd");
  const childrenField = document.getElementById("children");
  const childrenSection = document.getElementById("childrenSection");
  
  // Altersfelder der Kinder
  const childAgeFields = [
    document.getElementById("childAge1"),
    document.getElementById("childAge2"),
    document.getElementById("childAge3"),
    document.getElementById("childAge4")
  ];
  
  // Dynamische Anzeige Kinderfelder
  function updateChildrenSection() {
    const childrenCount = Number(childrenField.value);

    // Kinderbereich ein-/ausblenden
    if (childrenCount === 0) {
      childrenSection.style.display = "none";
    } else {
      childrenSection.style.display = "block";
    }

    // Nur so viele Altersfelder anzeigen wie benötigt
    childAgeFields.forEach((field, index) => {
      const shouldBeVisible = index < childrenCount;

      if (shouldBeVisible) {
        field.parentElement.style.display = "";
        field.required = true;
      } else {
        field.parentElement.style.display = "none";
        field.required = false;
        field.value = "";
      }
    });
  }
  
  // Validierung: Email ODER Telefon
  function validateContactFields() {
    const emailFilled = emailField.value.trim() !== "";
    const phoneFilled = phoneField.value.trim() !== "";

    // Mindestens eines muss ausgefüllt aus
    if (!emailFilled && !phoneFilled) {
      emailField.setCustomValidity("Bitte E-Mail oder Telefonnummer angeben.");
      phoneField.setCustomValidity("Bitte E-Mail oder Telefonnummer angeben.");
    } else {
      emailField.setCustomValidity("");
      phoneField.setCustomValidity("");
    }
  }

  // Validierung: Reisedaten
  function validateTravelDates() {
  const startValue = travelStartField.value;
  const endValue = travelEndField.value;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = startValue ? new Date(startValue) : null;
  const endDate = endValue ? new Date(endValue) : null;
  
  // Vorherige Fehler zurücksetzen 
  travelStartField.setCustomValidity("");
  travelEndField.setCustomValidity("");

  // Startdatum in Vergangenheit?
  if (startDate && startDate < today) {
    travelStartField.setCustomValidity("Der Reisebeginn darf nicht in der Vergangenheit liegen.");
  }

  // Enddatum in Vergangenheit?
  if (endDate && endDate < today) {
    travelEndField.setCustomValidity("Das Reiseende darf nicht in der Vergangenheit liegen.");
  }

  // Enddatum vor Startdatum?
  if (startDate && endDate && endDate < startDate) {
    travelEndField.setCustomValidity("Das Reiseende darf nicht vor dem Reisebeginn liegen.");
  }
}

// Auswahl "Bitte auswählen" ist invalid
  function validateSelectField(field) {
  if (field.tagName === "SELECT") {
    if (field.required && field.value === "") {
      field.setCustomValidity("Bitte wählen Sie eine Option.");
    } else {
      field.setCustomValidity("");
    }
  }
}
  //Event Listener
  emailField.addEventListener("input", validateContactFields);
  phoneField.addEventListener("input", validateContactFields);

  travelStartField.addEventListener("change", validateTravelDates);
  travelEndField.addEventListener("change", validateTravelDates);

  childrenField.addEventListener("change", updateChildrenSection);

  const selectedFields = form.querySelectorAll("select");

  selectedFields.forEach((field) => {
    field.addEventListener("change", () => {
        validateSelectField(field);
    });
  });
  
  // Validierung beim Absenden
  form.addEventListener("submit", () => {
    validateContactFields();
    validateTravelDates();
    updateChildrenSection();
    selectedFields.forEach((field) => {
        validateSelectField(field);
    });
  });
  
  // Initialer Zustand
  updateChildrenSection();

  // Falsche Eingabe -> Feld rot; statisch
  function showError(field) {
  field.classList.remove("input-success");
  field.classList.add("input-error"); 

  let msg = field.nextElementSibling;

  if (!msg || !msg.classList.contains("error-message")) {
    msg = document.createElement("div");
    msg.className = "error-message";
    field.insertAdjacentElement("afterend", msg);
  }

  msg.textContent = field.validationMessage;
  msg.classList.add("visible");
}

// Richtige Eingabe -> Feld grün; statisch
function showSuccess(field) {
  field.classList.remove("input-error");
  field.classList.add("input-success");

  const msg = field.nextElementSibling;
  if (msg && msg.classList.contains("error-message")) {
    msg.classList.remove("visible");
  }
}

// Feld leer, keine Einfärbung
function clearFieldState(field) {
  field.classList.remove("input-error", "input-success");

  const msg = field.nextElementSibling;
  if (msg && msg.classList.contains("error-message")) {
    msg.classList.remove("visible");
  }
}

// Funktion zur statischen Einfärbung
const fields = form.querySelectorAll("input, select, textarea");

fields.forEach((field) => {
  field.addEventListener("blur", () => {
    const isEmpty = field.value.trim() === "";

    if (isEmpty) {
      clearFieldState(field);
      return;
    }

    if (!field.checkValidity()) {
      showError(field);
    } else {
      showSuccess(field);
    }
  });

  field.addEventListener("input", () => {
    clearFieldState(field);
  });
});
}


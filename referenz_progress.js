// Statische Progressbar für das Referenzformular

function setupReferenceProgress() {
  const form = document.getElementById("testForm");
  if (!form) return;

  const progressBar = document.getElementById("progressBar");
  if (!progressBar) return;

  const emailField = document.getElementById("email");
  const phoneField = document.getElementById("phone");

  const fields = form.querySelectorAll("input, select, textarea");

  fields.forEach((field) => {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
    field.addEventListener("blur", updateProgress);
  });

  function isVisible(field) {
    return field.offsetParent !== null;
  }

  function isFieldValid(field) {
    return field.value.trim() !== "" && field.checkValidity();
  }

  function updateProgress() {
    const fullNameField = document.getElementById("fullName");
    const destinationField = document.getElementById("destination");
    const travelStartField = document.getElementById("travelStart");
    const travelEndField = document.getElementById("travelEnd");
    const cateringField = document.getElementById("catering");
    const adultsField = document.getElementById("adults");
    const childrenField = document.getElementById("children");

    const childAgeFields = [
      document.getElementById("childAge1"),
      document.getElementById("childAge2"),
      document.getElementById("childAge3"),
      document.getElementById("childAge4")
    ];

    let totalSteps = 0;
    let completedSteps = 0;

    totalSteps++;
    if (isFieldValid(fullNameField)) completedSteps++;

    totalSteps++;
    const emailValid = emailField.value.trim() !== "" && emailField.checkValidity();
    const phoneValid = phoneField.value.trim() !== "" && phoneField.checkValidity();
    if (emailValid || phoneValid) completedSteps++;

    totalSteps++;
    if (isFieldValid(destinationField)) completedSteps++;

    totalSteps++;
    if (isFieldValid(travelStartField)) completedSteps++;

    totalSteps++;
    if (isFieldValid(travelEndField)) completedSteps++;

    totalSteps++;
    if (isFieldValid(cateringField)) completedSteps++;

    totalSteps++;
    if (isFieldValid(adultsField)) completedSteps++;

    totalSteps++;
    if (isFieldValid(childrenField)) completedSteps++;

    childAgeFields.forEach((field) => {
      if (isVisible(field)) {
        totalSteps++;
        if (isFieldValid(field)) completedSteps++;
      }
    });

    const percent = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;
    progressBar.style.width = percent + "%";
  }

  updateProgress();
}
function isValidEmail(stringToTest) {
  const emailRegex =
    /^(?!\.)(?!.*\.\.)([a-z0-9_'+\-\.]*)[a-z0-9_'+\-]@([a-z0-9][a-z0-9\-]*\.)+[a-z]{2,}$/i;
  return emailRegex.test(stringToTest);
}

const EMAIL_ERROR_ID = "email-error";
const CHECKBOX_ERROR_ID = "checkbox-error";

function removeIfExists(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function clearEmailState(emailInput) {
  removeIfExists(EMAIL_ERROR_ID);
  if (!emailInput) return;
  emailInput.removeAttribute("aria-invalid");
  emailInput.removeAttribute("aria-describedby");
}

function clearCheckboxState(checkboxes) {
  removeIfExists(CHECKBOX_ERROR_ID);
  for (const cb of checkboxes) {
    cb.removeAttribute("aria-invalid");
    cb.removeAttribute("aria-describedby");
  }
}

function showEmailError(emailInput, message) {
  if (!emailInput) return;

  removeIfExists(EMAIL_ERROR_ID);

  const error = document.createElement("p");
  error.id = EMAIL_ERROR_ID;
  error.textContent = message;
  error.style.color = "red";

  emailInput.insertAdjacentElement("afterend", error);

  emailInput.setAttribute("aria-invalid", "true");
  emailInput.setAttribute("aria-describedby", EMAIL_ERROR_ID);
}

function showCheckboxError(fieldset, checkboxes, message) {
  removeIfExists(CHECKBOX_ERROR_ID);

  const error = document.createElement("p");
  error.id = CHECKBOX_ERROR_ID;
  error.textContent = message;
  error.style.color = "red";

  if (fieldset) {
    error.style.marginTop = "0.25rem";
    fieldset.insertAdjacentElement("afterend", error);
  } else if (checkboxes.length > 0) {

    checkboxes[checkboxes.length - 1].insertAdjacentElement("afterend", error);
  }

  for (const cb of checkboxes) {
    cb.setAttribute("aria-invalid", "true");
    cb.setAttribute("aria-describedby", CHECKBOX_ERROR_ID);
  }
}

const form = document.querySelector("#contact-form");
if (!form) {
  console.warn("contact.mjs: #contact-form not found.");
} else {
  form.addEventListener("submit", (event) => {
    const emailInput = form.querySelector("#email");
    const fieldset = form.querySelector("#role-fieldset") || form.querySelector("fieldset");
    const checkboxes = form.querySelectorAll('input[name="description"]');

    if (!emailInput) {
      console.warn("contact.mjs: #email input not found inside #contact-form.");
      return;
    }

    clearEmailState(emailInput);
    clearCheckboxState(checkboxes);

    const emailValue = emailInput.value.trim();
    const emailOk = isValidEmail(emailValue);

    let anyChecked = false;
    for (const cb of checkboxes) {
      if (cb.checked) {
        anyChecked = true;
        break;
      }
    }

    let focusTarget = null;

    if (!emailOk) {
      showEmailError(emailInput, "Please enter a valid email address.");
      focusTarget = emailInput;
    }

    if (!anyChecked) {
      showCheckboxError(fieldset, checkboxes, "Please select at least one option.");
      if (!focusTarget && checkboxes.length > 0) focusTarget = checkboxes[0];
    }

    const allValid = emailOk && anyChecked;

    console.log("Email valid?", emailOk);
    console.log("At least one checkbox selected?", anyChecked);
    console.log("All inputs valid?", allValid);

    if (!allValid) {
      event.preventDefault();
      if (focusTarget) focusTarget.focus();
    }
  });
}

// Review this code!!! 
// Screen navigation functionality
function showScreen1() {
  const screen1 = document.querySelector(".phone-mockup:first-of-type");
  const screen2 = document.getElementById("screen2");

  screen1.style.display = "block";
  screen2.style.display = "none";

  // Add animation classes
  screen1.classList.remove("hidden");
  screen1.classList.add("visible");
  screen2.classList.remove("visible");
  screen2.classList.add("hidden");
}

function showScreen2() {
  // Check if Next button is disabled
  const nextBtn = document.getElementById("header-next-btn");
  if (nextBtn && nextBtn.classList.contains("disabled")) {
    return; // Don't proceed if button is disabled
  }

  const screen1 = document.querySelector(".phone-mockup:first-of-type");
  const screen2 = document.getElementById("screen2");

  // Get form data
  const formData = getFormData();

  // Update the feedback screen with form data
  updateFeedbackScreen(formData);

  screen1.style.display = "none";
  screen2.style.display = "block";

  // Add animation classes
  screen1.classList.remove("visible");
  screen1.classList.add("hidden");
  screen2.classList.remove("hidden");
  screen2.classList.add("visible");
}

// Get form data from the first screen
function getFormData() {
  return {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    state: document.getElementById("state").value,
    city: document.getElementById("city").value,
  };
}

// Progressive form validation
function validateName(name) {
  return name.trim().length >= 4;
}

function validatePhone(phone) {
  const cleanPhone = phone.replace(/\D/g, "");
  return cleanPhone.length === 10 && /^[6-9]/.test(cleanPhone);
}

function validateState(state) {
  return state !== "";
}

function validateCity(city) {
  return city !== "";
}

// Show validation message
function showValidationMessage(elementId, message, type) {
  const messageElement = document.getElementById(elementId);
  if (messageElement) {
    messageElement.textContent = message;
    messageElement.className = `validation-message ${type}`;
  }
}

// Show next field
function showNextField(fieldId) {
  const field = document.getElementById(fieldId);
  if (field) {
    field.classList.remove("hidden");
    field.classList.add("visible");
  }
}

// Hide next field
function hideNextField(fieldId) {
  const field = document.getElementById(fieldId);
  if (field) {
    field.classList.remove("visible");
    field.classList.add("hidden");
  }
}

// Enable/disable header navigation buttons
function toggleHeaderButtons() {
  const backBtn = document.getElementById("header-back-btn");
  const nextBtn = document.getElementById("header-next-btn");

  // Check if all fields are valid
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const state = document.getElementById("state").value;
  const city = document.getElementById("city").value;

  const allValid =
    validateName(name) &&
    validatePhone(phone) &&
    validateState(state) &&
    validateCity(city);

  // Enable/disable Next button
  if (nextBtn) {
    if (allValid) {
      nextBtn.classList.remove("disabled");
    } else {
      nextBtn.classList.add("disabled");
    }
  }

  // Back button is always disabled on first screen (no previous screen)
  if (backBtn) {
    backBtn.classList.add("disabled");
  }
}

// Go back function (placeholder for future use)
function goBack() {
  // This would be used if we had multiple screens before the form
  // For now, it's just a placeholder
  console.log("Back button clicked");
}

// Clear and hide all subsequent fields
function clearSubsequentFields() {
  // Clear phone field
  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.value = "";
    phoneInput.classList.remove("valid", "invalid");
    showValidationMessage("phone-validation", "", "");
  }

  // Clear state field
  const stateSelect = document.getElementById("state");
  if (stateSelect) {
    stateSelect.value = "";
    stateSelect.classList.remove("valid", "invalid");
    showValidationMessage("state-validation", "", "");
  }

  // Clear city field
  const citySelect = document.getElementById("city");
  if (citySelect) {
    citySelect.value = "";
    citySelect.innerHTML = '<option value="">Select City</option>';
    citySelect.classList.remove("valid", "invalid");
    showValidationMessage("city-validation", "", "");
  }

  // Hide all subsequent fields
  hideNextField("phone-group");
  hideNextField("state-group");
  hideNextField("city-group");

  // Update header buttons
  toggleHeaderButtons();
}

// Update the feedback screen with collected data
function updateFeedbackScreen(data) {
  // Update the info summary
  const nameValue = document.querySelector(".info-item:nth-child(1) .value");
  const phoneValue = document.querySelector(".info-item:nth-child(2) .value");
  const stateValue = document.querySelector(".info-item:nth-child(3) .value");
  const cityValue = document.querySelector(".info-item:nth-child(4) .value");

  if (nameValue) nameValue.textContent = data.name || "Not provided";
  if (phoneValue) phoneValue.textContent = data.phone || "Not provided";
  if (stateValue)
    stateValue.textContent = getStateName(data.state) || "Not provided";
  if (cityValue) cityValue.textContent = data.city || "Not provided";
}

// Convert state code to full name
function getStateName(stateCode) {
  const states = {
    KA: "Karnataka",
    MH: "Maharashtra",
  };
  return states[stateCode] || stateCode;
}

// Get cities for a state
function getCitiesForState(stateCode) {
  const cities = {
    KA: [
      "Bangalore",
      "Mysore",
      "Hubli",
      "Mangalore",
      "Belgaum",
      "Gulbarga",
      "Davanagere",
      "Bellary",
      "Bijapur",
      "Shimoga",
    ],
    MH: [
      "Mumbai",
      "Pune",
      "Nagpur",
      "Nashik",
      "Aurangabad",
      "Solapur",
      "Amravati",
      "Kolhapur",
      "Sangli",
      "Malegaon",
    ],
  };
  return cities[stateCode] || [];
}

// Update city dropdown based on selected state
function updateCityDropdown(stateCode) {
  const citySelect = document.getElementById("city");
  if (citySelect) {
    // Clear existing options
    citySelect.innerHTML = '<option value="">Select City</option>';

    // Add cities for selected state
    const cities = getCitiesForState(stateCode);
    cities.forEach((city) => {
      const option = document.createElement("option");
      option.value = city;
      option.textContent = city;
      citySelect.appendChild(option);
    });
  }
}

// Form validation
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const state = document.getElementById("state").value;
  const city = document.getElementById("city").value.trim();

  let isValid = true;
  let errors = [];

  // Name validation
  if (!validateName(name)) {
    errors.push("Name must be at least 4 characters long");
    isValid = false;
  }

  // Phone validation
  if (!validatePhone(phone)) {
    errors.push(
      "Please enter a valid 10-digit Indian mobile number starting with 6-9"
    );
    isValid = false;
  }

  // State validation
  if (!validateState(state)) {
    errors.push("Please select a state");
    isValid = false;
  }

  // City validation
  if (!validateCity(city)) {
    errors.push("Please select a city");
    isValid = false;
  }

  return { isValid, errors };
}

// Enhanced form submission with validation
function submitForm() {
  const validation = validateForm();

  if (!validation.isValid) {
    alert("Please fix the following errors:\n" + validation.errors.join("\n"));
    return false;
  }

  // If validation passes, proceed to next screen
  showScreen2();
  return true;
}

// Add input event listeners for real-time validation
document.addEventListener("DOMContentLoaded", function () {
  // Name input validation
  const nameInput = document.getElementById("name");
  if (nameInput) {
    nameInput.addEventListener("input", function (e) {
      const value = e.target.value.trim();

      // Clear all subsequent fields when name changes
      clearSubsequentFields();

      if (value.length >= 4) {
        showValidationMessage("name-validation", "✓ Valid name", "success");
        e.target.classList.add("valid");
        e.target.classList.remove("invalid");
        showNextField("phone-group");
      } else if (value.length > 0) {
        showValidationMessage(
          "name-validation",
          `Enter ${4 - value.length} more characters`,
          "info"
        );
        e.target.classList.add("invalid");
        e.target.classList.remove("valid");
      } else {
        showValidationMessage("name-validation", "", "");
        e.target.classList.remove("valid", "invalid");
      }

      // Update header buttons
      toggleHeaderButtons();
    });
  }

  // Phone number formatting and validation
  const phoneInput = document.getElementById("phone");
  if (phoneInput) {
    phoneInput.addEventListener("input", function (e) {
      let value = e.target.value.replace(/\D/g, "");
      if (value.length > 10) {
        value = value.slice(0, 10);
      }
      e.target.value = value;

      // Clear state and city fields when phone changes
      const stateSelect = document.getElementById("state");
      if (stateSelect) {
        stateSelect.value = "";
        stateSelect.classList.remove("valid", "invalid");
        showValidationMessage("state-validation", "", "");
      }

      const citySelect = document.getElementById("city");
      if (citySelect) {
        citySelect.value = "";
        citySelect.innerHTML = '<option value="">Select City</option>';
        citySelect.classList.remove("valid", "invalid");
        showValidationMessage("city-validation", "", "");
      }

      hideNextField("state-group");
      hideNextField("city-group");

      if (validatePhone(value)) {
        showValidationMessage(
          "phone-validation",
          "✓ Valid phone number",
          "success"
        );
        e.target.classList.add("valid");
        e.target.classList.remove("invalid");
        showNextField("state-group");
      } else if (value.length > 0) {
        if (value.length < 10) {
          showValidationMessage(
            "phone-validation",
            `Enter ${10 - value.length} more digits`,
            "info"
          );
        } else if (!/^[6-9]/.test(value)) {
          showValidationMessage(
            "phone-validation",
            "Phone number should start with 6, 7, 8, or 9",
            "error"
          );
        }
        e.target.classList.add("invalid");
        e.target.classList.remove("valid");
      } else {
        showValidationMessage("phone-validation", "", "");
        e.target.classList.remove("valid", "invalid");
      }

      // Update header buttons
      toggleHeaderButtons();
    });
  }

  // State selection validation
  const stateSelect = document.getElementById("state");
  if (stateSelect) {
    stateSelect.addEventListener("change", function (e) {
      const value = e.target.value;

      // Clear city field when state changes
      const citySelect = document.getElementById("city");
      if (citySelect) {
        citySelect.value = "";
        citySelect.classList.remove("valid", "invalid");
        showValidationMessage("city-validation", "", "");
      }
      hideNextField("city-group");

      if (validateState(value)) {
        showValidationMessage(
          "state-validation",
          "✓ State selected",
          "success"
        );
        e.target.classList.add("valid");
        e.target.classList.remove("invalid");

        // Update city dropdown and show it
        updateCityDropdown(value);
        showNextField("city-group");
      } else {
        showValidationMessage(
          "state-validation",
          "Please select a state",
          "error"
        );
        e.target.classList.add("invalid");
        e.target.classList.remove("valid");
      }

      // Update header buttons
      toggleHeaderButtons();
    });
  }

  // City selection validation
  const citySelect = document.getElementById("city");
  if (citySelect) {
    citySelect.addEventListener("change", function (e) {
      const value = e.target.value;
      if (validateCity(value)) {
        showValidationMessage("city-validation", "✓ City selected", "success");
        e.target.classList.add("valid");
        e.target.classList.remove("invalid");
      } else {
        showValidationMessage(
          "city-validation",
          "Please select a city",
          "error"
        );
        e.target.classList.add("invalid");
        e.target.classList.remove("valid");
      }

      // Update header buttons
      toggleHeaderButtons();
    });
  }

  // Initialize the first screen as visible
  const screen1 = document.querySelector(".phone-mockup:first-of-type");
  if (screen1) {
    screen1.classList.add("visible");
  }

  // Initialize header buttons
  toggleHeaderButtons();

  // Initialize star rating
  initializeStarRating();

  // Initialize feedback submit button state
  toggleFeedbackSubmitButton();
});

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add some interactive elements
function addInteractiveElements() {
  // Add hover effects to requirement cards
  const cards = document.querySelectorAll(
    ".requirement-card, .tech-card, .criteria-item"
  );
  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-2px)";
      this.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
      this.style.boxShadow = "none";
    });
  });
}

// Initialize interactive elements when DOM is loaded
document.addEventListener("DOMContentLoaded", addInteractiveElements);

// Star Rating Functionality
function initializeStarRating() {
  const stars = document.querySelectorAll(".star");
  const ratingText = document.getElementById("rating-text");

  const ratingMessages = {
    1: "Poor",
    2: "Fair",
    3: "Good",
    4: "Very Good",
    5: "Excellent",
  };

  stars.forEach((star, index) => {
    star.addEventListener("click", function () {
      const rating = parseInt(this.getAttribute("data-rating"));
      setRating(rating);
    });

    star.addEventListener("mouseenter", function () {
      const rating = parseInt(this.getAttribute("data-rating"));
      highlightStars(rating);
    });
  });

  // Reset stars when mouse leaves the rating container
  const starRating = document.getElementById("star-rating");
  if (starRating) {
    starRating.addEventListener("mouseleave", function () {
      const currentRating = getCurrentRating();
      if (currentRating > 0) {
        highlightStars(currentRating);
      } else {
        resetStars();
      }
    });
  }

  function setRating(rating) {
    // Store the rating
    window.currentRating = rating;

    // Update visual state
    highlightStars(rating);

    // Update text
    if (ratingText) {
      ratingText.textContent = ratingMessages[rating] || "Tap to rate";
    }

    // Enable/disable submit button
    toggleFeedbackSubmitButton();
  }

  function highlightStars(rating) {
    stars.forEach((star, index) => {
      if (index + 1 <= rating) {
        star.classList.add("active");
      } else {
        star.classList.remove("active");
      }
    });
  }

  function resetStars() {
    stars.forEach((star) => {
      star.classList.remove("active");
    });
    if (ratingText) {
      ratingText.textContent = "Tap to rate";
    }
    // Disable submit button when no rating
    toggleFeedbackSubmitButton();
  }

  function getCurrentRating() {
    return window.currentRating || 0;
  }
}

// Toggle feedback submit button
function toggleFeedbackSubmitButton() {
  const submitBtn = document.getElementById("feedback-submit-btn");
  const currentRating = window.currentRating || 0;

  if (submitBtn) {
    if (currentRating > 0) {
      submitBtn.classList.remove("disabled");
    } else {
      submitBtn.classList.add("disabled");
    }
  }
}

// Modal Functions
function showThankYouModal() {
  // Check if submit button is disabled
  const submitBtn = document.getElementById("feedback-submit-btn");
  if (submitBtn && submitBtn.classList.contains("disabled")) {
    return; // Don't show modal if button is disabled
  }

  const modal = document.getElementById("thank-you-modal");
  if (modal) {
    modal.classList.add("show");
    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";
  }
}

function closeThankYouModal() {
  const modal = document.getElementById("thank-you-modal");
  if (modal) {
    modal.classList.remove("show");
    // Restore body scroll
    document.body.style.overflow = "auto";
  }
}

// Close modal when clicking outside of it
document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("thank-you-modal");
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeThankYouModal();
      }
    });
  }
});

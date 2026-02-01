function validateForm() {
  // get values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // error elements
  document.getElementById("nameError").innerText = "";
  document.getElementById("emailError").innerText = "";
  document.getElementById("msgError").innerText = "";

  let isValid = true;

  // Name validation
  if (name === "") {
    document.getElementById("nameError").innerText = "Name is required";
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\\.[a-z]{2,3}$/;
  if (email === "") {
    document.getElementById("emailError").innerText = "Email is required";
    isValid = false;
  } else if (!email.match(emailPattern)) {
    document.getElementById("emailError").innerText = "Enter a valid email";
    isValid = false;
  }

  // Message validation
  if (message === "") {
    document.getElementById("msgError").innerText = "Message cannot be empty";
    isValid = false;
  }

  // If valid
  if (isValid) {
    alert("✅ Form submitted successfully!");
  }

  return isValid; // true = submit, false = stop
}

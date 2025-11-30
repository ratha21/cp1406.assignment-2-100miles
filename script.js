// Booking form validation (based on prac pattern validateForm)

function validateBookingForm() {
  var fullName       = document.getElementById("fullName").value;
  var email          = document.getElementById("email").value;
  var phone          = document.getElementById("phone").value;
  var appointmentType = document.getElementById("appointmentType").value;
  var preferredDate  = document.getElementById("preferredDate").value;
  var preferredTime  = document.getElementById("preferredTime").value;

  if (fullName === "") {
    alert("Full Name must be filled out");
    return false;
  }

  if (email === "") {
    alert("Email must be filled out");
    return false;
  }

  if (phone === "") {
    alert("Phone number must be filled out");
    return false;
  }

  if (appointmentType === "") {
    alert("Please select an appointment type");
    return false;
  }

  if (preferredDate === "") {
    alert("Please select a preferred date");
    return false;
  }

  if (preferredTime === "") {
    alert("Please select a preferred time");
    return false;
  }

  // if everything is OK, allow the form to submit
  return true;
}

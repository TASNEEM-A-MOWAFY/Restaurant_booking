function bookNow() {
  var name = document.getElementById("name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var date = document.getElementById("date").value;
  var time = document.getElementById("time").value;
  var people = document.getElementById("people").value;
  var message = document.getElementById("message");

  if (name.length < 2) {
    message.style.color = "red";
    message.textContent = "Please enter a valid name.";
    return;
  }

  if (!/^\d{11}$/.test(phone)) {
    message.style.color = "red";
    message.textContent = "Please enter a valid 11-digit phone number.";
    return;
  }

  if (date === "") {
    message.style.color = "red";
    message.textContent = "Please choose a date.";
    return;
  }

  var selectedDate = new Date(date);
  var today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    message.style.color = "red";
    message.textContent = "Please choose a future date.";
    return;
  }

  message.style.color = "green";
  message.textContent =
    "Thanks " +
    name +
    "! Table for " +
    people +
    " on " +
    date +
    " at " +
    time +
    ".";
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    fetch("http://localhost:3000/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: fname.value,
        last_name: lname.value,
        email: email.value,
        phone: phone.value,
        dob: dob.value
      })
    })
      .then(res => res.json())
      .then(data => {
        localStorage.setItem("customer_id", data.customer_id);
        window.location.href = "booking.html";
      });
  });
}

const amountSpan = document.getElementById("amount");

if (amountSpan) {
  amountSpan.innerText = localStorage.getItem("price");
}

function confirmBooking() {
  fetch("http://localhost:3000/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customer_id: localStorage.getItem("customer_id"),
      total_amount: localStorage.getItem("price")
    })
  })
    .then(res => res.json())
    .then(data => {
      localStorage.setItem("booking_id", data.booking_id);
      window.location.href = "payment.html";
    });
}
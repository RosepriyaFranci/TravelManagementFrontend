const payAmount = document.getElementById("payAmount");

if (payAmount) {
  payAmount.innerText = localStorage.getItem("price");
}

function pay() {
  fetch("http://localhost:3000/payments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      booking_id: localStorage.getItem("booking_id"),
      amount: localStorage.getItem("price"),
      mode: document.getElementById("mode").value
    })
  })
  .then(res => res.json())
  .then(() => {
    alert("Payment Successful 🎉");

    // optional cleanup
    localStorage.removeItem("booking_id");
    localStorage.removeItem("price");
  });
}
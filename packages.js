// NOTE: Using mock data for frontend testing
// Replace with backend API fetch when integrating
console.log("packages.js loaded");

// dummy data
const packages = [
  { package_id: 1, package_name: "Goa Trip", destination: "Goa", price: 12000 },
  { package_id: 2, package_name: "Manali Tour", destination: "Manali", price: 15000 },
  { package_id: 3, package_name: "Kerala Package", destination: "Kerala", price: 18000 }
];

const container = document.getElementById("packages");

packages.forEach(pkg => {
  container.innerHTML += `
    <div class="col-md-4">
      <div class="card mb-3">
        <div class="card-body">
          <h5>${pkg.package_name}</h5>
          <p>${pkg.destination}</p>
          <p class="price">₹${pkg.price}</p>
          <button class="btn btn-primary"
            onclick="bookPackage(${pkg.package_id}, ${pkg.price})">
            Book Now
          </button>
        </div>
      </div>
    </div>
  `;
});

function bookPackage(id, price) {
  localStorage.setItem("package_id", id);
  localStorage.setItem("price", price);
  window.location.href = "register.html";
}

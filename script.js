/* Form Submit Handling */
const form = document.getElementById('contactForm');
const resp = document.getElementById('responseMsg');

form.addEventListener('submit', function(e){
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    resp.textContent = "⚠ Please fill all fields.";
    resp.style.color = "crimson";
    return;
  }

  resp.textContent = "✅ Message Sent Successfully!";
  resp.style.color = "limegreen";
  form.reset();
});

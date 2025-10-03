// Newsletter form handler
document.getElementById("newsletterForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let email = document.getElementById("emailInput").value;
  if (email === "") {
    alert("Please enter your email!");
  } else {
    alert("Thanks for subscribing, " + email + "!");
    document.getElementById("emailInput").value = "";
  }
});

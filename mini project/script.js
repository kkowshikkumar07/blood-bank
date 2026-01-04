function scrollToForm() {
  document.getElementById("form")
    .scrollIntoView({ behavior: "smooth" });
}

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  alert(`Thank you ${name}! You are now a blood donor ❤️`);

  this.reset();
});

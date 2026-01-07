const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const nume = document.getElementById("nume").value;
    alert(`Mulțumim pentru mesaj, ${nume}!`);
    form.reset();
});

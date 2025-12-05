const form = document.getElementById("formContato");

form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Obrigado por entrar em contato conosco! Em breve entraremos em contato com você por e-mail");
    window.location.reload();
});
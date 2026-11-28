
$(function () {
    $("#formCadastro").on("submit", function (event) {
        event.preventDefault();

        var formularioValido = true;
        var email = $("#email").val().trim();

        $(".form-control").removeClass("is-invalid is-valid");
        $("#mensagem")
            .removeClass("text-danger text-success")
            .text("");

        $("#formCadastro .form-control[required]").each(function () {
            if ($(this).val().trim() === "") {
                $(this).addClass("is-invalid");
                formularioValido = false;
            } else {
                $(this).addClass("is-valid");
            }
        });

        var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email !== "" && !regexEmail.test(email)) {
            $("#email").removeClass("is-valid").addClass("is-invalid");
            formularioValido = false;
        }

        if (formularioValido) {
            $("#mensagem")
                .addClass("text-success")
                .text("Formulário validado com sucesso!");
        } else {
            $("#mensagem")
                .addClass("text-danger")
                .text("Preencha todos os campos corretamente.");
        }
    });
});

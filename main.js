
$(document).ready(function () {

    $("#cep").on("blur", function () {

        var cep = $(this).val().replace(/\D/g, "");

        if (cep.length !== 8) {
            return;
        }

        $.getJSON("https://viacep.com.br/ws/" + cep + "/json/")
            .done(function (dados) {

                if (dados.erro) {
                    alert("CEP não encontrado.");
                    $("#rua, #bairro, #cidade, #estado").val("");
                    return;
                }

                $("#rua").val(dados.logradouro || "");
                $("#bairro").val(dados.bairro || "");
                $("#cidade").val(dados.localidade || "");
                $("#estado").val(dados.uf || "");

            })
            .fail(function () {
                alert("Não foi possível consultar o CEP. Tente novamente.");
            });

    });

});

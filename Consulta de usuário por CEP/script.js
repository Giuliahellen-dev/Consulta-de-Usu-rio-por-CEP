const botao = document.getElementById("btn");

botao.addEventListener("click", buscar);

async function buscar() {

    const cep = document.getElementById("cep").value;

    const url = `https://viacep.com.br/ws/${cep}/json/`;

    try {

        const resposta = await fetch(url);

        const dados = await resposta.json();

        if (dados.erro) {

            limpar();
            document.getElementById("msg").innerText = "CEP não encontrado";

            return;
        }

        document.getElementById("rua").innerText = dados.logradouro;
        document.getElementById("cidade").innerText = dados.localidade;
        document.getElementById("estado").innerText = dados.uf;

        document.getElementById("msg").innerText = "";

    } catch (err) {

        limpar();
        document.getElementById("msg").innerText = "Erro na conexão";

        console.log(err);
    }
}

function limpar() {

    document.getElementById("rua").innerText = "";
    document.getElementById("cidade").innerText = "";
    document.getElementById("estado").innerText = "";

}
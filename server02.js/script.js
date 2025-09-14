function buscarCEP() {
  // Pega o que a pessoa digitou
  const cep = document.getElementById("cep").value;

  // Monta o endereço da API do ViaCEP
  const url = `https://viacep.com.br/ws/${cep}/json/`;

  // Pede os dados para a API
  fetch(url)
    .then(response => response.json()) // transforma em JSON
    .then(data => {
      // Mostra as informações
      document.getElementById("resultado").innerHTML = `
        <p><strong>CEP:</strong> ${data.cep}</p>
        <p><strong>Rua:</strong> ${data.logradouro}</p>
        <p><strong>Bairro:</strong> ${data.bairro}</p>
        <p><strong>Cidade:</strong> ${data.localidade}</p>
        <p><strong>Estado:</strong> ${data.uf}</p>
      `;
    })
    .catch(error => {
      document.getElementById("resultado").innerHTML = "<p>Deu erro! 😢</p>";
      console.error("Erro:", error);
    });
}

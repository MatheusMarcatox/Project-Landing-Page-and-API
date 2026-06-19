document.getElementById('consultaForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const tipoVeiculo = e.target.tipo.value
  const marca = e.target.marca.value
  const modelo = e.target.modelo.value
  const ano = e.target.ano.value
  const valuebox = document.getElementById('resultValue')
  const marcaSelect = document.getElementById('marca')

  console.log(e.target.tipo.value)
  console.log(e.target.marca.value)
  console.log(e.target.modelo.value)
  console.log(e.target.ano.value)

  fetch(`https://brasilapi.com.br/api/fipe/preco/v1/{codigoFipeVeiculo}`).then(response => response.json()).then(data => {
    console.log(data.valor)
    valuebox.innerHTML = data[0].valor
  }).catch(error => {
    console.error(error)
  })

});

document.getElementById('tipo').addEventListener('change', function(e) {

  console.log(e.target.value)

  const marcaSelect = document.getElementById('marca')

  fetch(`https://brasilapi.com.br/api/fipe/marcas/v1/${e.target.value}`).then(response => response.json()).then(data => {
    console.log(data)
    marcaSelect.removeAttribute('disabled')
  }).catch(error => {
    console.error(error)
  })

});

document.getElementById('marca').addEventListener('change', function(e) {

  console.log(e.target.value)

  const tipoVeiculo = document.getElementById('tipo').value

  fetch(`https://brasilapi.com.br/api/fipe/veiculos/v1/${tipoVeiculo}/${e.target.value}`).then(response => response.json()).then(data => {
    console.log(data)
  }).catch(error => {
    console.error(error)
  })

});


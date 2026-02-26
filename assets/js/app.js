let valorTotalProduto = Number(window.prompt("Digite o valor total do produto"));
let valorEntrada = Number(window.prompt("Digite o valor da entrada"));
let numeroParcelas = Number(window.prompt("Digite o numero de parcelas"));
let percentualJuros = Number(window.prompt("Digite o percentual de juros"));


let valorRestanteEntrada = (Number(valorTotalProduto) - Number(valorEntrada));

let conta = (valorRestanteEntrada * Number(percentualJuros) / 100);

let valorTotalVendido = valorRestanteEntrada + conta;

let valorParcelas = (Number(valorTotalVendido) / Number(numeroParcelas));

let valorTotalJuros = valorParcelas * Number(numeroParcelas);

window.document.writeln(`valor total do produto: ${valorTotalProduto}<br/>`);
window.document.writeln(`valor da entrada: ${valorEntrada}<br/>`);
window.document.writeln(`numero de parcelas: ${numeroParcelas}<br/>`);
window.document.writeln(`percentual de juros: ${percentualJuros}<br/>`);
window.document.writeln(`Valor das Parcelas: ${valorParcelas}<br/>`);
window.document.writeln(`Valor Total das parcelas: ${valorTotalJuros}<br/>`);

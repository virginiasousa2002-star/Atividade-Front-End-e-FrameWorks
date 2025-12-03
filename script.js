function parseNumero(valor){
 if (valor === null || valor === undefined) return 0;
 const s = String(valor).trim().replace(/\./g,'').replace(/,/g,'.');
 const n = parseFloat(s);
 return isNaN(n) ? 0 : n;
}

function formatMoney(n){
 return 'R$ ' + n.toFixed(2);
}

function adicionar() {
const nome = document.getElementById('nome').value || '';
const salario = parseNumero(document.getElementById('salario').value);
const beneficios = parseNumero(document.getElementById('beneficios').value);
const horasExtras = parseNumero(document.getElementById('horasExtras').value);
const descontoInss = parseNumero(document.getElementById('descontoInss').value);
const descontoPlanoSaude = parseNumero(document.getElementById('descontoPlanoSaude').value);
const liquido = salario + beneficios + horasExtras - descontoInss - descontoPlanoSaude;
const tabela = document.getElementById('lista');
 const linha = document.createElement('tr');
 linha.innerHTML = `
 <td>${nome}</td>
 <td>${formatMoney(salario)}</td>
 <td>${formatMoney(beneficios)}</td>
 <td>${formatMoney(horasExtras)}</td>
 <td>${formatMoney(descontoInss)}</td>
 <td>${formatMoney(descontoPlanoSaude)}</td>
 <td>${formatMoney(liquido)}</td>
 `;
 tabela.appendChild(linha);
 // limpa campos
document.getElementById('nome').value = '';
document.getElementById('salario').value = '';
document.getElementById('beneficios').value = '0';
document.getElementById('horasExtras').value = '0';
document.getElementById('descontoInss').value = '0';
document.getElementById('descontoPlanoSaude').value = '0';
 
}


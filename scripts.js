function calculaImc(){
    let altura =  parseFloat(document.getElementById('altura').value);
    let peso =    parseFloat(document.getElementById('peso').value);
    let valor_imc =   peso/(altura * altura) ;
    document.getElementById('valor-imc').value = valor_imc.toFixed(1);
    let resultado = '';
    if (valor_imc <= 18.5) { 
    resultado = 'Magreza'; 
    } else if (valor_imc <= 24.9) { 
    resultado = 'Peso normal '; 
    } else if (valor_imc <= 29.9) { 
    resultado = 'Sobrepeso'; 
    } else if (valor_imc <= 39.9) { 
    resultado = 'Obesidade (graus I e II)'; 
    } else if (valor_imc >= 40.0) { 
    resultado = 'Obesidade grave (grau III)'; 
}
 
    document.getElementById('resultado').value=resultado;
    
}

function calculoArea(){
	let base = parseFloat(document.getElementById('entrada-lado-a').value);
	let altura = parseFloat(document.getElementById('entrada-lado-b').value);
	let result_area = document.getElementById('result-area');
	let result_perim = document.getElementById('result-perim');
	result_area.value = base *  altura;
	result_perim.value =    2 * (base + altura);
}

function conversor(){
	let celsius = parseFloat(document.getElementById('entrada-tempc').value);
	document.getElementById('result-tempf').value = (celsius * 9/5) + 32;
}
function AnoBissexto(){
	 function calularAno(){
            let ano = document.getElementById('entrada-bis').value;
             document.getElementById('result-bis').value = ano % 4 == 0 ? 'SIM': 'NÃO';
        }
}
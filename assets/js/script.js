

function calcularIMC() {
    const weight = 60
    const height = 183 / 100
    /*const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value) / 100;*/

    if (isNaN(weight) || isNaN(height) || height <= 0) {
        alert('Por favor, insira valores válidos para peso e altura.');
        return;
    }
    const imc = weight / (height * height);
    let classification = '';
    if (imc < 18.5) {
        classification = 'Abaixo do peso';
    } else if (imc < 25) {
        classification = 'Peso normal';
    } else if (imc < 30) {
        classification = 'Sobrepeso';
    } else {
        classification = 'Obesidade';
    }
    imcFormatted = imc.toFixed(2);

    document.getElementById('result').innerText = `Seu IMC é ${imcFormatted} - ${classification}`;
}

calcularIMC();




let valorAleatorio = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;

document.getElementById('formAdd').addEventListener('submit', function(event) {
    event.preventDefault();
    let chute = parseInt(document.getElementById('itemInput').value);
    tentativas++;
    if (chute > valorAleatorio) {
        alert('O chute foi maior do que o valor');
    } else if (chute < valorAleatorio) {
        alert('O chute foi menor do que o valor');
    } else {
        alert(`Você acertou! O valor é ${valorAleatorio}. Você precisou de ${tentativas} tentativas.`);
        valorAleatorio = Math.floor(Math.random() * 100) + 1;
        tentativas = 0;
    }
    document.getElementById('itemInput').value = '';
});
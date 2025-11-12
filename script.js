document.getElementById('resetButton').addEventListener('click', iniciarTestes);

// Número base para o cálculo do fatorial. 300.000! é extremamente pesado.
const NUMERO_BASE = 300000n; 
const NUMERO_TESTES = 5;

// Função principal de cálculo do fatorial, CPU-Bound.
function calcularFatorial(n) {
    let resultado = 1n; // 1n é o BigInt 1
    for (let i = 2n; i <= n; i++) {
        resultado *= i; // Multiplicação pesada de BigInts
    }
    return resultado;
}

// Função que executa todos os testes em sequência
async function iniciarTestes() {
    const outputDiv = document.getElementById('resultado');
    outputDiv.innerHTML = `<p class="stress-info loading">Iniciando Testes (${NUMERO_TESTES}x)... A CPU será **altamente** utilizada!</p>`;
    
    const tempos = [];
    
    for (let i = 1; i <= NUMERO_TESTES; i++) {
        outputDiv.innerHTML += `<p class="stress-info loading">Teste ${i}/${NUMERO_TESTES}: Calculando ${NUMERO_BASE}!...</p>`;
        
        // Usa um pequeno atraso para garantir que a UI se atualize (Embora o loop vá bloquear)
        await new Promise(resolve => setTimeout(resolve, 50)); 

        const tempoInicial = performance.now();
        
        // O CÁLCULO INTENSIVO
        const resultadoFatorial = calcularFatorial(NUMERO_BASE);
        
        const tempoFinal = performance.now();
        const tempoTotal = (tempoFinal - tempoInicial) / 1000;
        tempos.push(tempoTotal);

        // Exibir apenas o número de dígitos para evitar travar o log com o número gigante.
        const numDigitos = resultadoFatorial.toString().length;

        outputDiv.innerHTML += `<p>✅ Teste ${i} Concluído: Tempo: <strong>${tempoTotal.toFixed(3)}s</strong>. Dígitos do resultado: ${numDigitos}</p>`;
        
        // Limpar a variável do resultado para liberar a memória do BigInt (temporariamente)
        delete resultadoFatorial; 
    }

    const mediaTempo = tempos.reduce((a, b) => a + b) / NUMERO_TESTES;

    outputDiv.innerHTML += `
        ---
        <p class="stress-info">🎉 **TESTE DE ESTRESSE FINALIZADO**</p>
        <p>Total de Testes: ${NUMERO_TESTES}</p>
        <p>Tempo Médio por Teste (${NUMERO_BASE}!): <strong>${mediaTempo.toFixed(3)} segundos</strong></p>
        <p>Você pode usar esses tempos para a sua análise de estresse da CPU.</p>
    `;
}
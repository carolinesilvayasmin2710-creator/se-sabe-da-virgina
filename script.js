// Função para a Página 1 (Quiz)
function testarConhecimento() {
    const idade = parseInt(document.getElementById("idade").value);
    const frequencia = document.getElementById("frequencia").value;
    const marca = document.getElementById("marca").value;
    const res = document.getElementById("resultadoQuiz");

    res.style.display = "block";

    // Validando campos vazios com || (OU)
    if (isNaN(idade) || frequencia === "" || marca === "") {
        res.style.background = "rgba(255, 0, 0, 0.2)";
        res.style.border = "1px solid red";
        res.style.color = "#ff8080";
        res.innerHTML = "⚠️ Preencha todos os campos para ver seu resultado!";
    }
    // Verificação de Super Fã usando && (E) e || (OU)
    else if ((frequencia === "sempre" || marca === "sim") && idade >= 12) {
        res.style.background = "rgba(255, 66, 157, 0.2)";
        res.style.border = "1px solid #ff429d";
        res.style.color = "#ffb5db";
        res.innerHTML = "💖 <strong>Inimigo do Fim dos Stories!</strong> Você acompanha tudo, ama as novidades da Virginia e não perde um lançamento!";
    }
    // Acompanha moderadamente
    else if (frequencia === "asvezes" || marca === "sim") {
        res.style.background = "rgba(226, 176, 65, 0.2)";
        res.style.border = "1px solid #e2b041";
        res.style.color = "#f2cf79";
        res.innerHTML = "✨ <strong>Fã Causal:</strong> Você gosta dos conteúdos e fica de olho nas principais novidades da família!";
    }
    // Caso contrário (ELSE)
    else {
        res.style.background = "rgba(255, 255, 255, 0.1)";
        res.style.border = "1px solid #777";
        res.style.color = "#ccc";
        res.innerHTML = "👀 <strong>Visitante:</strong> Você assiste de vez em quando só para passar o tempo.";
    }
}

// Função para a Página 2 (Validador de Cupons)
function validarCupom() {
    const cupom = document.getElementById("cupom").value.toUpperCase();
    const valor = parseFloat(document.getElementById("valorGasto").value);
    const res = document.getElementById("resultadoCupom");

    res.style.display = "block";

    // Validação de entrada vazia usando ||
    if (cupom === "" || isNaN(valor)) {
        res.style.background = "rgba(255, 0, 0, 0.2)";
        res.style.border = "1px solid red";
        res.style.color = "#ff8080";
        res.innerHTML = "⚠️ Por favor, digite o cupom e o valor da compra.";
    }
    // Cupom VIP usando && e ||
    else if ((cupom === "VIRGINIA10" || cupom === "WEPINK") && valor >= 100) {
        res.style.background = "rgba(72, 187, 120, 0.2)";
        res.style.border = "1px solid #48bb78";
        res.style.color = "#9ae6b4";
        res.innerHTML = "🎉 <strong>Cupom Validado!</strong> Você ganhou 20% de desconto + Frete Grátis na sua compra!";
    }
    // Cupom válido mas valor baixo usando &&
    else if ((cupom === "VIRGINIA10" || cupom === "WEPINK") && valor < 100) {
        res.style.background = "rgba(236, 201, 75, 0.2)";
        res.style.border = "1px solid #ecc94b";
        res.style.color = "#faf089";
        res.innerHTML = "📦 <strong>Cupom Aceito:</strong> Ganhou 10% de desconto! Adicione mais itens para liberar frete grátis.";
    }
    // Cupom Inválido (ELSE)
    else {
        res.style.background = "rgba(245, 101, 101, 0.2)";
        res.style.border = "1px solid #f56565";
        res.style.color = "#feb2b2";
        res.innerHTML = "❌ <strong>Cupom Inválido:</strong> Tente usar os cupons VIRGINIA10 ou WEPINK.";
    }
}
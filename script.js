document.addEventListener("DOMContentLoaded", function () {

    /* ================= LOGIN ================= */

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const usuario = document.getElementById("usuario").value.trim();
            const senha = document.getElementById("senha").value.trim();
            const erro = document.getElementById("loginErro");

            if (erro) erro.innerText = "";

            if (!usuario.endsWith("@gmail.com")) {
                if (erro) erro.innerText = "❌ O usuário precisa terminar com @gmail.com";
                return;
            }

            if (senha.length < 8) {
                if (erro) erro.innerText = "❌ A senha precisa ter pelo menos 8 caracteres";
                return;
            }

            window.location.href = "questionario.html";
        });
    }

    /* ============== QUESTIONÁRIO ============== */

    const form = document.getElementById("formQuestionario");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            localStorage.setItem("objetivo", document.getElementById("objetivo").value);
            localStorage.setItem("nivel", document.getElementById("nivel").value);

            window.location.href = "planilha.html";
        });
    }

    /* ================= ESTADO DO JOGADOR ================= */

    let xp = parseInt(localStorage.getItem("xp")) || 0;
    let level = parseInt(localStorage.getItem("level")) || 1;

    function salvarDados() {
        localStorage.setItem("xp", xp);
        localStorage.setItem("level", level);
    }

    function atualizarPerfil() {
        const xpEl = document.getElementById("xp");

        if (xpEl) {
            xpEl.innerText = `XP: ${xp} | Level: ${level}`;
        }
    }

    atualizarPerfil();

    /* ============== MISSÕES ============== */
    // (igual ao teu — não mexi aqui)

    /* ================= PERFIL POPUP ================= */

    const perfilBtn = document.getElementById("perfilBtn");
    const perfilPopup = document.getElementById("perfilPopup");

    if (perfilBtn && perfilPopup) {

        perfilBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            perfilPopup.classList.toggle("ativo");
        });

        document.addEventListener("click", function (e) {
            if (!perfilPopup.contains(e.target) && !perfilBtn.contains(e.target)) {
                perfilPopup.classList.remove("ativo");
            }
        });
    }

    /* ================= PLANILHA DINÂMICA (NOVO) ================= */

  function gerarPlanilha() {

    const nivel = localStorage.getItem("nivel") || "novato";
    const container = document.querySelector(".planilha-grid");

    if (!container) return;

    let plano = [];

    if (nivel === "novato") {
        plano = [
            {
                dia: "💪 Segunda-feira (Leve - Peito)",
                treino: [
                    "Supino leve 3x10",
                    "Crucifixo leve 3x12",
                    "Tríceps corda",
                    "Abdominal básico"
                ]
            },
            {
                dia: "🏋️ Terça-feira (Leve - Costas)",
                treino: [
                    "Puxada frontal leve",
                    "Remada leve",
                    "Rosca direta",
                    "Alongamento"
                ]
            },
            {
                dia: "🦵 Quarta-feira (Leve - Pernas)",
                treino: [
                    "Agachamento leve",
                    "Leg press leve",
                    "Cadeira extensora",
                    "Panturrilha"
                ]
            },
            {
                dia: "🔥 Quinta-feira (Leve - Ombro)",
                treino: [
                    "Elevação lateral leve",
                    "Desenvolvimento leve",
                    "Encolhimento",
                    "Abdominal"
                ]
            },
            {
                dia: "⚡ Sexta-feira (Leve - Full body)",
                treino: [
                    "Circuito leve corpo inteiro",
                    "Caminhada 20 min",
                    "Alongamento",
                    "Core básico"
                ]
            }
        ];
    }

    else if (nivel === "intermediario") {
        plano = [
            {
                dia: "💪 Segunda-feira (Peito)",
                treino: [
                    "Supino 4x10",
                    "Supino inclinado",
                    "Crucifixo",
                    "Tríceps pulley"
                ]
            },
            {
                dia: "🏋️ Terça-feira (Costas)",
                treino: [
                    "Puxada alta",
                    "Remada curvada",
                    "Rosca direta",
                    "Rosca martelo"
                ]
            },
            {
                dia: "🦵 Quarta-feira (Pernas)",
                treino: [
                    "Agachamento",
                    "Leg press",
                    "Extensora",
                    "Flexora"
                ]
            },
            {
                dia: "🔥 Quinta-feira (Ombro + Core)",
                treino: [
                    "Desenvolvimento",
                    "Elevação lateral",
                    "Abdominal",
                    "Prancha"
                ]
            },
            {
                dia: "⚡ Sexta-feira (Cardio + Full body)",
                treino: [
                    "Corrida 25 min",
                    "Circuito funcional",
                    "HIIT leve",
                    "Alongamento"
                ]
            }
        ];
    }

    else {
        plano = [
            {
                dia: "💀 Segunda-feira (Peito pesado)",
                treino: [
                    "Supino pesado 5x8",
                    "Supino inclinado pesado",
                    "Paralelas",
                    "Tríceps intenso"
                ]
            },
            {
                dia: "💀 Terça-feira (Costas pesado)",
                treino: [
                    "Barra fixa",
                    "Remada pesada",
                    "Puxada alta pesada",
                    "Bíceps intenso"
                ]
            },
            {
                dia: "💀 Quarta-feira (Pernas pesado)",
                treino: [
                    "Agachamento pesado",
                    "Leg press pesado",
                    "Stiff",
                    "Panturrilha alta carga"
                ]
            },
            {
                dia: "💀 Quinta-feira (Ombro pesado)",
                treino: [
                    "Desenvolvimento pesado",
                    "Elevação lateral",
                    "Encolhimento",
                    "Core intenso"
                ]
            },
            {
                dia: "🔥 Sexta-feira (HIIT + Full body)",
                treino: [
                    "HIIT 30 min",
                    "Corrida intensa",
                    "Circuito full body",
                    "Finalização abdominal"
                ]
            }
        ];
    }

    container.innerHTML = "";

    plano.forEach(dia => {

        const card = document.createElement("div");
        card.classList.add("treino-card");

        card.innerHTML = `
            <h2>${dia.dia}</h2>
            <ul>
                ${dia.treino.map(t => `<li><span>${t}</span></li>`).join("")}
            </ul>
            <button class="btn-treino" onclick="concluirTreino(this)">
                ✔ Concluir Treino
            </button>
        `;

        container.appendChild(card);
    });
}

    if (document.querySelector(".planilha-grid")) {
        gerarPlanilha();
    }

});

/* ================= PLANILHA ================= */

window.concluirTreino = function (botao) {

    const card = botao.closest(".treino-card");

    botao.disabled = true;

    card.classList.add("concluido");

    botao.innerHTML = "✔ Treino Concluído";

    setTimeout(function () {

        card.classList.add("sumir");

        setTimeout(function () {
            card.remove();
        }, 600);

    }, 3000);
};
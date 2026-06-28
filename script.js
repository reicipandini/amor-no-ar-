// =====================
// CRIAÇÃO DO CÉU
// =====================

const sky = document.getElementById("sky");

for(let i=0;i<350;i++){

    const star=document.createElement("div");

    star.className="star";

    const size=Math.random()*3+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=Math.random()*5+"s";

    sky.appendChild(star);

}

// =====================
// ESTRELAS CADENTES
// =====================

setInterval(()=>{

    const meteor=document.createElement("div");

    meteor.className="shooting";

    meteor.style.left=Math.random()*100+"vw";
    meteor.style.top=Math.random()*35+"vh";

    document.body.appendChild(meteor);

    setTimeout(()=>{

        meteor.remove();

    },2000);

},4500);

// =====================
// FRASES
// =====================

const frases=[

{
titulo:"✨ Uma estrela...",
texto:"Desde que você apareceu na minha vida... meus dias ficaram muito mais bonitos."
},

{
titulo:"🌙 Seu sorriso",
texto:"Seu sorriso consegue iluminar muito mais do que qualquer estrela desse céu."
},

{
titulo:"💖 Nossas conversas",
texto:"Cada conversa com você sempre consegue melhorar o meu dia."
},

{
titulo:"⭐ Você",
texto:"Entre bilhões de estrelas... meus olhos sempre escolhem procurar você."
},

{
titulo:"❤️ Quase lá...",
texto:"Então pensei... se consegui criar esse céu inteiro para você... talvez eu consiga criar coragem para dizer o que sinto."
},

{
titulo:"💍 A última estrela",
texto:"Agora só falta uma última coisa..."
}

];

// =====================
// ELEMENTOS
// =====================

const card=document.getElementById("card");
const title=document.getElementById("title");
const text=document.getElementById("text");
const next=document.getElementById("next");

let atual=0;

// =====================
// ESTRELAS
// =====================

const estrelas=[

document.getElementById("star1"),
document.getElementById("star2"),
document.getElementById("star3"),
document.getElementById("star4"),
document.getElementById("star5"),
document.getElementById("star6")

];

// somente primeira aparece

for(let i=1;i<estrelas.length;i++){
    estrelas[i].classList.add("hidden");
}

// =====================
// DIGITAÇÃO
// =====================

let escrevendo = false;

function escrever(frase){

    if(escrevendo) return;
    escrevendo = true;

    text.innerHTML = "";

    let i = 0;

    const timer = setInterval(() => {

        text.innerHTML += frase.charAt(i);
        i++;

        if(i >= frase.length){
            clearInterval(timer);
            escrevendo = false;
        }

    }, 30);
}

// =====================
// ABRIR CARTA
// =====================

function abrirCarta(numero){

    card.style.display="block";

    title.innerHTML=frases[numero].titulo;

    escrever(frases[numero].texto);
}

// =====================
// CLIQUES
// =====================

estrelas.forEach((estrela,index)=>{

    estrela.onclick=()=>{

        if(index!==atual){
            return;
        }

        abrirCarta(index);
    };

});

// =====================
// CONTINUAR
// =====================

next.onclick=()=>{

    card.style.display="none";

    estrelas[atual].style.boxShadow=
    "0 0 10px gold,0 0 30px gold,0 0 60px gold";

    estrelas[atual].style.background="gold";

    atual++;

    if(atual<estrelas.length){

        estrelas[atual].classList.remove("hidden");

    }else{

        document.getElementById("pedido").style.display="flex";
    }
};

// =====================
// BOTÕES SIM / NÃO
// =====================

const sim = document.getElementById("sim");
const nao = document.getElementById("nao");
const pedido = document.getElementById("pedido");

let jaClicouSim = false;

// SIM
sim.onclick = () => {

    if(jaClicouSim) return;
    jaClicouSim = true;

    pedido.innerHTML = `
        <div style="text-align:center; color:white; padding:20px;">
            <h1 style="font-size:50px;">❤️</h1>
            <h2>Você tem certeza?</h2>
            <p style="margin-top:15px; line-height:1.6;">
                Agora não tem mais volta...<br><br>
                Aperta mais uma vez pra confirmar 💫
            </p>

            <button id="confirmarSim"
                style="
                    margin-top:20px;
                    padding:12px 25px;
                    border:none;
                    border-radius:30px;
                    background:#2ecc71;
                    color:white;
                    cursor:pointer;
                    font-size:16px;
                ">
                Confirmar SIM ❤️
            </button>
        </div>
    `;

    document.getElementById("confirmarSim").onclick = () => {

        pedido.innerHTML = `
            <div style="text-align:center; color:white; padding:20px;">
                <h1 style="font-size:55px;">❤️</h1>
                <h2>Agora é oficial!</h2>
                <p style="margin-top:15px; line-height:1.6;">
                    Obrigado por me fazer o cara mais feliz do mundo ✨
                </p>
            </div>
        `;

        setTimeout(() => {
            pedido.style.display = "none";
            document.getElementById("final").style.display = "block";
        }, 3000);
    };
};

// =====================
// BOTÃO NÃO (MOVIMENTO)
// =====================


const frasesNao = [
    "clica no SIM 😅",
    "tem certeza? 🥺",
    "pensa melhor...",
    "o SIM é melhor 💖",
    "última chance..."
];

let movimentosNao = 0;
const maxMovimentosNao = 5;
let bloqueadoNao = false;

// evita repetição de frases
let frasesDisponiveis = [...frasesNao];

function pegarFraseUnica() {

    if(frasesDisponiveis.length === 0) {
        frasesDisponiveis = [...frasesNao];
    }

    const index = Math.floor(Math.random() * frasesDisponiveis.length);
    const frase = frasesDisponiveis[index];

    frasesDisponiveis.splice(index, 1);

    return frase;
}

function moverNao() {

    if(bloqueadoNao) return;

    const rect = pedido.getBoundingClientRect();

    const maxX = rect.width - nao.offsetWidth;
    const maxY = rect.height - nao.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    nao.style.position = "absolute";
    nao.style.left = x + "px";
    nao.style.top = y + "px";

    nao.innerText = pegarFraseUnica();
}

// movimento só visual (não conta)
nao.addEventListener("mouseover", moverNao);
nao.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moverNao();
});

// 👇 CLIQUE REAL CONTA
nao.addEventListener("click", (e) => {

    e.preventDefault();

    movimentosNao++;

    moverNao();

    if(movimentosNao >= maxMovimentosNao){

        bloqueadoNao = true;

        nao.innerText = "ok... você venceu 😔";

        setTimeout(() => {
            nao.style.transition = "0.6s";
            nao.style.opacity = "0";
            nao.style.transform = "scale(0.5)";
        }, 600);

        setTimeout(() => {
            nao.style.display = "none";
        }, 1200);
    }
});
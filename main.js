const galeria = document.getElementById("galeria");
const search = document.getElementById("pesquisa");
const msg_erro = document.getElementById("0pintura");
const zoom = document.getElementById("zoompic");
const botao = document.getElementById("filtros");
var botao_filtro = null

var arrayjson = new Array();

fetch('./pinturas.json')
    .then(response => { return response.json(); })
    .then(jsondata => {
        let extract_array = jsondata.pinturas;

        for(i = 0; i<extract_array.length; i++)
            arrayjson[i] = extract_array[i];

        imprime_obras(arrayjson);
    });


//FUNÇÃO DE IMPRIMIR JSON DE PINTURAS NA GALERIA
function imprime_obras(array_obras){
    galeria.innerHTML = '';

    if(array_obras.length == 0){
        msg_erro.classList.remove("hidden");
        msg_erro.classList.add("flex");

        galeria.classList.add("hidden");
    }
    else{
        msg_erro.classList.add("hidden"); //PARA QUE, SE ALGUM MOMENTO NÃO TIVER ACHADO NENHUMA OBRA, VOLTAR A MENSAGEM COM UMA OUTRA PESQUISA
        msg_erro.classList.remove("flex");

        galeria.classList.remove("hidden");

        array_obras.forEach(function(pintura){
            const card_pintura = 
            `
            <div class="clickpic block bg-[#FFFFFF] rounded-2xl transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer">
                <img src="${pintura.imagem}" class="rounded-t-2xl w-full h-64 object-cover object-center aspect-square">
                <div class="py-7 pl-5">
                    <h2 class="text-3xl">${pintura.titulo}</h2>
                    <h3 class="text-lg pt-2">${pintura.autor}</h3>
                </div>
            </div>
            `
            galeria.innerHTML += card_pintura;
        })
    }
}

//FUNÇÃO DE FILTRAR NA PESQUISA
search.addEventListener('input', function(){
    let insensitive = event.target.value.toLowerCase();
    var botoes = document.querySelectorAll('.buttonclick');
    var match_pesquisa = new Array();

    match_pesquisa = arrayjson.filter(pintura =>{
        return pintura.titulo.toLowerCase().includes(insensitive) || pintura.autor.toLowerCase().includes(insensitive);
    })

    botoes.forEach(function(botao){
        botao.classList.remove('bg-[#BC5645]', 'text-white', 'ring-2', 'ring-red-300');
        botao.classList.add('bg-[#D4AC0D]')
    })

    imprime_obras(match_pesquisa);  
})

//FUNÇÃO DOS FILTROS DE BUSCA
botao.addEventListener('click', function(){
    var procurar_button = event.target.closest('.buttonclick');
    var array_filtrado = new Array();
    var i2 = 0;

    if(procurar_button != null) {
        let periodo = procurar_button.innerHTML;

        if(botao_filtro === periodo){
            botao_filtro = null;
            imprime_obras(arrayjson);
            procurar_button.classList.remove('bg-[#BC5645]', 'text-white', 'ring-2', 'ring-red-300');
            procurar_button.classList.add('bg-[#D4AC0D]');
        }

        else{
            botao_filtro = periodo;

            for (i = 0; i < arrayjson.length; i++) {
                if (arrayjson[i].período === periodo) {
                    array_filtrado[i2] = arrayjson[i];
                    i2++;
                }
            }

            imprime_obras(array_filtrado);

            var botoes = document.querySelectorAll('.buttonclick')
            botoes.forEach(function(b){
                b.classList.remove('bg-[#BC5645]', 'text-white', 'ring-2', 'ring-red-300');
                b.classList.add('bg-[#D4AC0D]');
            })

            procurar_button.classList.remove('bg-[#D4AC0D]');
            procurar_button.classList.add('bg-[#BC5645]', 'text-white', 'ring-2', 'ring-red-300');
        }
    }
})

//FUNÇÃO DE CLICAR EM UMA PINTURA
galeria.addEventListener("click", function(){
    var procurar_card = event.target.closest('.clickpic');

    if(procurar_card != null){
        var pegar_h2 = procurar_card.querySelector('h2').innerText;
        var pegar_array_obra = new Array();

        pegar_array_obra = arrayjson.find(function(obra){
            return obra.titulo === pegar_h2
        })

        zoom_pintura(pegar_array_obra)
    }
})

function zoom_pintura(pintura_clicada){
    zoom.innerHTML = "";
    zoom.classList.remove('hidden');
    zoom.className = "animar-entrada-zoom w-full flex flex-col items-center py-10 px-4 bg-[#F4F1EA] flex-grow"


    const explanation =
    `
    <div class="w-full max-w-4xl border-4 border-black bg-white p-6 flex flex-col items-center relative shadow-2xl">
         <img src="${pintura_clicada.imagem}" class="w-full h-[720px] object-contain mb-6">
         <div class="text-center w-full px-4 max-w-2xl">
            <h1 class="text-4xl font-bold text-gray-900 mb-2 font-serif uppercase tracking-wide">${pintura_clicada.titulo}</h1>
            <h2 class="text-xl italic mb-6 font-serif">${pintura_clicada.autor}</h2>
            <p class="text-justify leading-relaxed pb-6 text-xl">${pintura_clicada.explicacao}</p>
        </div>
    </div>
    <button id="retornar" class="mt-8 mb-10 px-8 py-3 bg-[#D4AC0D] font-bold rounded transform transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 active:bg-[#BC5645] cursor-pointer">Voltar para a Galeria</button>
    `

    zoom.innerHTML += explanation;
    let sumir = document.getElementsByClassName("zoomsumir");

    for(i = 0; i<sumir.length; i++){
        if(sumir[i].id === "filtros"){
            sumir[i].classList.remove('inline-flex');
            sumir[i].classList.add('hidden');
            sumir[i].classList.remove('animar-volta-galeria');
        }
        else{
            sumir[i].classList.add('hidden');
            sumir[i].classList.remove('animar-volta-galeria');
        }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });

    const voltar = document.getElementById("retornar");

    voltar.addEventListener('click', function(){
        zoom.innerHTML = "";
        zoom.classList.add('hidden');
        zoom.className = ""

        let sumir = document.getElementsByClassName("zoomsumir")
        for(i = 0; i<sumir.length; i++){
            if(sumir[i].id === "filtros"){
                sumir[i].classList.remove('hidden');
                sumir[i].classList.add('inline-flex');
                sumir[i].classList.add('animar-volta-galeria');
            }
            else{
                sumir[i].classList.remove('hidden');
                sumir[i].classList.add('animar-volta-galeria');
            }
        }

        window.scrollTo({ top: 0, behavior: 'auto' });
    })    
}
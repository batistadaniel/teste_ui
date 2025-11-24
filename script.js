// // Simula o clique no primeiro menu-item
// window.addEventListener("DOMContentLoaded", () => {
//     document.querySelector(".menu-item").click();
// }); // retirar depois. usar apenas em desenvolvimento

let itemAberto = null; // guarda quem abriu

document.querySelectorAll(".menu-item").forEach(item => { // pega os itens 
    item.addEventListener("click", () => { // evento de clique
        const page = item.dataset.page; // pega o valor atribuido ao atributo data 
        const main = document.getElementById('main-content') // pega a area onde sera exibido 

        // TOGGLE: SE O MESMO ITEM FOR CLICADO DE NOVO
        if (itemAberto === item) {
            main.innerHTML = ''; // fecha o conteudo 
            itemAberto = null;
            return;
        }

        // marca qual item foi clicado
        itemAberto = item;

        fetch(page) // requisicao para carregar a pagina
        .then(r => r.text()) // converte a resposta da requisicao em texto
        .then(html => { // quando o html estiver carregado
            main.innerHTML = html; // insere o html carregado dentro

            // REGRAS DE FECHAMENTO
            
            // 1) BOTAO
            const btnClose = main.querySelector("#btn-fechar");
            if (btnClose) {
                btnClose.addEventListener("click", () => {
                    fecharConteudo();
                });
            }

            // 2) DENTRO DA AREA
            // main.addEventListener("click", function fecharAoClicarFora(e) {
            //     if (e.target.id === "btn-close") return;

            //     fecharConteudo();
            //     main.removeEventListener("click", fecharAoClicarFora);
            // });

            // 3) SIDEBAR
            document.getElementById("sidebar").addEventListener("click", () => {
                fecharConteudo()
            });

            // 4) ESC
            function fecharComEsc(e) {
                if (e.key === "Escape") {
                    fecharConteudo();
                    document.removeEventListener("keydown", fecharComEsc);
                }
            }
            document.addEventListener("keydown", fecharComEsc);


            // funcao fechar geral
            function fecharConteudo() {
                main.innerHTML = "";
                itemAberto = null; // libera o toggle
            }

            
        });
    });
});

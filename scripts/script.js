/* O <script> é carregado no <head>, antes do HTML existir. Por isso tudo aqui
   espera o DOMContentLoaded — sem isso o arquivo quebrava na primeira linha e
   nem o menu do celular nem os botões de SWOT respondiam. */

document.addEventListener('DOMContentLoaded', function () {

    // Menu do celular
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.addEventListener('click', () => {
            const aberto = navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(aberto));
        });

        // Fechar o menu ao clicar em um link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Análise SWOT: mostra e esconde o bloco de cada integrante
    document.querySelectorAll('.btn-swot').forEach(botao => {
        const conteudo = botao.nextElementSibling;
        if (!conteudo) return;

        botao.setAttribute('aria-expanded', 'false');

        botao.addEventListener('click', function () {
            const aberto = conteudo.classList.toggle('ativo');
            botao.setAttribute('aria-expanded', String(aberto));
            botao.textContent = aberto ? 'Ocultar SWOT' : 'Ver Análise SWOT';
        });
    });

    // Rolagem suave dos links internos
    document.querySelectorAll('a[href^="#"]').forEach(ancora => {
        ancora.addEventListener('click', function (e) {
            const alvo = document.querySelector(this.getAttribute('href'));
            if (alvo) {
                e.preventDefault();
                alvo.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});

/* O HTML chama handleFormSubmit no onsubmit do formulário, então a função
   precisa continuar existindo no escopo global. */
function handleFormSubmit(event) {
    event.preventDefault();
    const campoNome = document.getElementById('name');
    const nome = campoNome ? campoNome.value : '';
    alert('Obrigado, ' + nome + '! Recebemos sua mensagem e entraremos em contato em breve.');
    event.target.reset();
}

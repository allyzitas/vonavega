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

    // Abre o <details> (tópico de PDF) quando o link aponta para ele
    function abrirTopico(alvo) {
        if (!alvo) return;
        const d = alvo.tagName === 'DETAILS' ? alvo : alvo.closest('details');
        if (d) d.open = true;
    }

    // Rolagem suave dos links internos
    document.querySelectorAll('a[href^="#"]').forEach(ancora => {
        ancora.addEventListener('click', function (e) {
            const id = this.getAttribute('href');
            if (id.length < 2) return;
            const alvo = document.querySelector(id);
            if (alvo) {
                e.preventDefault();
                abrirTopico(alvo);
                alvo.scrollIntoView({ behavior: 'smooth' });
                history.replaceState(null, '', id);
            }
        });
    });
    abrirTopico(location.hash.length > 1 ? document.querySelector(location.hash) : null);
    window.addEventListener('hashchange', () => {
        const alvo = location.hash.length > 1 ? document.querySelector(location.hash) : null;
        abrirTopico(alvo);
        if (alvo) alvo.scrollIntoView({ behavior: 'smooth' });
    });

    // Destaca no menu a seção que está na tela (cada menu/atalhos separado)
    const linksMenu = Array.from(document.querySelectorAll('nav a[href^="#"]'));
    if ('IntersectionObserver' in window && linksMenu.length) {
        const mapa = new Map();
        linksMenu.forEach(a => {
            const sec = document.querySelector(a.getAttribute('href'));
            if (!sec) return;
            if (!mapa.has(sec)) mapa.set(sec, []);
            mapa.get(sec).push(a);
        });
        const obs = new IntersectionObserver(entradas => {
            entradas.forEach(en => {
                if (!en.isIntersecting) return;
                mapa.get(en.target).forEach(link => {
                    const nav = link.closest('nav');
                    nav.querySelectorAll('a[aria-current]').forEach(x => x.removeAttribute('aria-current'));
                    link.setAttribute('aria-current', 'true');
                });
            });
        }, { rootMargin: '-35% 0px -60% 0px' });
        mapa.forEach((_, sec) => obs.observe(sec));
    }

    // Botão "voltar ao topo"
    const topo = document.createElement('button');
    topo.type = 'button';
    topo.className = 'voltar-topo';
    topo.setAttribute('aria-label', 'Voltar ao topo da página');
    topo.innerHTML = '&uarr;';
    topo.hidden = true;
    topo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(topo);
    window.addEventListener('scroll', () => { topo.hidden = window.scrollY < 700; }, { passive: true });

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

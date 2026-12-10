/* YouTube IFrame Player API — vídeo/entrevista com o demandante.
   https://developers.google.com/youtube/iframe_api_reference

   Erro 153 ("Erro de configuração do player"): o YouTube exige saber de que
   site o vídeo está sendo incorporado (cabeçalho Referer). Quando a página é
   aberta direto do computador (endereço file:///...), o navegador não envia
   isso e o YouTube bloqueia. Por isso o player só é montado em http/https
   (site publicado ou Live Server). Fora disso, mostramos um atalho para o
   vídeo no YouTube. */
var VIDEO_ID = 'EbgUQIP6bwU'; // https://youtube.com/shorts/EbgUQIP6bwU
var VIDEO_URL = 'https://www.youtube.com/shorts/' + VIDEO_ID;
var player = null;

function mostrarAlternativa(motivo) {
    var area = document.getElementById('playerArea');
    var ctrl = document.getElementById('controles');
    if (!area) return;
    if (ctrl) ctrl.hidden = true;
    if (player && player.destroy) { try { player.destroy(); } catch (e) {} player = null; }
    area.innerHTML =
        '<a class="video-alt" href="' + VIDEO_URL + '" target="_blank" rel="noopener">' +
        '<img src="https://i.ytimg.com/vi/' + VIDEO_ID + '/hqdefault.jpg" alt="" loading="lazy">' +
        '<span class="video-alt-play" aria-hidden="true">&#9654;</span>' +
        '<span class="video-alt-texto">Assistir no YouTube</span></a>';
    var velho = document.getElementById('videoAviso');
    if (velho) velho.remove();
    if (motivo) area.insertAdjacentHTML('afterend', '<p class="video-alt-aviso" id="videoAviso">' + motivo + '</p>');
}

// A API chama esta função global quando termina de carregar.
function onYouTubeIframeAPIReady() {
    var vars = { rel: 0, playsinline: 1, modestbranding: 1, hl: 'pt-BR', cc_lang_pref: 'pt', cc_load_policy: 1 };
    // "origin" identifica o site que incorpora o vídeo (evita o erro 153)
    if (location.protocol === 'http:' || location.protocol === 'https:') vars.origin = location.origin;

    player = new YT.Player('player', {
        videoId: VIDEO_ID,
        width: '100%',
        height: '100%',
        playerVars: vars,
        events: {
            onReady: function () {
                var c = document.getElementById('controles');
                if (c) c.hidden = false;
            },
            onStateChange: function (e) {
                var b = document.getElementById('btnPlay');
                if (b) b.textContent = e.data === YT.PlayerState.PLAYING ? 'Pausar' : 'Reproduzir';
            },
            onError: function () {
                mostrarAlternativa('O YouTube não liberou este vídeo para ser exibido aqui. Use o botão acima para assistir.');
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    if (!document.getElementById('player')) return;

    var btn = document.getElementById('btnPlay');
    var reiniciar = document.getElementById('btnReiniciar');
    var mudo = document.getElementById('btnMudo');

    if (btn) btn.addEventListener('click', function () {
        if (!player || !player.getPlayerState) return;
        player.getPlayerState() === YT.PlayerState.PLAYING ? player.pauseVideo() : player.playVideo();
    });
    if (reiniciar) reiniciar.addEventListener('click', function () {
        if (player && player.seekTo) { player.seekTo(0, true); player.playVideo(); }
    });
    if (mudo) mudo.addEventListener('click', function () {
        if (!player || !player.isMuted) return;
        if (player.isMuted()) { player.unMute(); mudo.textContent = 'Silenciar'; }
        else { player.mute(); mudo.textContent = 'Ativar som'; }
    });

    if (location.protocol === 'file:') {
        mostrarAlternativa('Você abriu o site direto do computador (file://), e o YouTube bloqueia vídeos incorporados assim. Com o site publicado ou aberto pelo Live Server, o player aparece normalmente.');
        return;
    }

    var tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.onerror = function () { mostrarAlternativa('Não foi possível carregar o player do YouTube. Verifique a conexão ou use o botão acima.'); };
    document.head.appendChild(tag);
});

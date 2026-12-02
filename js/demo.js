// Vídeo da demonstração: só carrega e toca quando aparece na tela (economiza internet no celular).
// Quem prefere menos movimento vê a capa e toca no botão para assistir.
(function () {
  var video = document.querySelector('.phone-video');
  var botao = document.querySelector('.phone-play');
  if (!video || !botao) return;
  var calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pausadoPelaPessoa = calmo;

  function atualizar() {
    var tocando = !video.paused;
    botao.classList.toggle('is-paused', !tocando);
    botao.setAttribute('aria-label', tocando ? 'Pausar vídeo' : 'Assistir vídeo');
  }
  function tocar() {
    var p = video.play();
    if (p && p.catch) p.catch(atualizar);
  }

  video.addEventListener('play', atualizar);
  video.addEventListener('pause', atualizar);
  botao.addEventListener('click', function () {
    if (video.paused) { pausadoPelaPessoa = false; tocar(); }
    else { pausadoPelaPessoa = true; video.pause(); }
  });
  atualizar();

  if (!('IntersectionObserver' in window)) { if (!calmo) tocar(); return; }
  new IntersectionObserver(function (itens) {
    itens.forEach(function (item) {
      if (item.isIntersecting) { if (!pausadoPelaPessoa) tocar(); }
      else if (!video.paused) video.pause();
    });
  }, { threshold: 0.35 }).observe(video);
})();

# Florescer 2.1

Abra index.html com dois cliques no Edge ou Chrome, com WebGL 2 e aceleração gráfica. Não precisa de instalação, servidor, MP4 ou internet.

A rosa nasce uma vez. Ao final da formação a dedicatória se apaga e a flor permanece viva. O relógio da cena continua ativo enquanto você usa a câmera.

## Explorar

- Arraste para girar. Após a abertura, um giro rápido solta temporariamente uma pequena parte das sementes e palavras.
- Use a roda do mouse ou as teclas + e − para ajustar o zoom.
- Quando a cena estiver ampliada, arraste para deslocar a câmera. Use Shift e arraste para girar.
- 0 restaura a câmera sem reiniciar a formação.
- R reinicia com uma transição suave e restaura a câmera. O modo escolhido é mantido.
- H esconde ou mostra os controles. F alterna a tela cheia. C alterna Live Coding.
- O menu de três pontos oferece exportação, Live Coding e reinício. Clique fora ou use Esc para fechá-lo.

## Exportar e distribuir

Selecione o modo desejado e escolha Exportar Reel. A exportação usa a câmera original, sem o menu ou os gestos manuais. Ela mantém o modo selecionado no início da gravação mesmo se você alternar a visualização. Deixe a aba ativa até o download. O processamento pode reduzir temporariamente a fluidez da cena.

A exportação requer WebCodecs e codificação H.264. Os vídeos exportados são independentes do HTML. Cada MP4 contém 18 segundos, 540 quadros em 1080 × 1920 e 30 fps, sem áudio.

Compartilhe index.html sozinho para entregar a experiência. Para hospedar posteriormente, coloque esse arquivo na raiz do diretório publicado pelo GitHub Pages ou Netlify. A pasta src e os MP4 são opcionais.

## Fontes

O HTML é autocontido. A pasta src inclui os arquivos separados. Se editar os módulos, execute `node src/montar.cjs` na raiz do projeto para substituir index.html pela nova versão. Esse passo é exclusivo do desenvolvimento.

- pagina.html e estilo.css definem os controles discretos.
- idiomas.js contém as 100 expressões, com variantes regionais e de gênero. Fontes instaladas no sistema podem afetar alguns alfabetos.
- motor.js e botanica.js definem o contexto gráfico e as sementes da rosa.
- gpu.js descreve formação, iluminação, repouso e dispersão. As palavras permanecem na estrutura após a formação, salvo o deslocamento breve gerado pelo gesto.
- cinema.js cuida da composição e dos trechos do shader digitados na tela.
- controles.js mantém o relógio contínuo, os atalhos e a câmera.
- mp4.js produz a sequência vertical independente em um contexto gráfico separado.



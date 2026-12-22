# Florescer — Presente personalizado

Abra index.html no Edge ou Chrome atualizado com WebGL 2. Se recebeu um ZIP, extraia-o antes. O HTML contém a experiência inteira e funciona offline. Os fontes são opcionais.

## Prepare um presente

1. Escreva os nomes e a dedicatória. Os três campos são opcionais. Deixe tudo em branco para compartilhar a animação sem identificação.
2. Clique em **Ver presente** para assistir do início. A dedicatória aparece quando a rosa se abre. Use **Editar dedicatória** para voltar.
3. Escolha o formato de envio.

- **Gerar link** em uma página hospedada oferece cópia, WhatsApp e compartilhamento do sistema quando disponível. Confira o destinatário antes de enviar.
- **Gerar link** em um arquivo local permite baixar **Florescer.html** com a dedicatória. Envie esse arquivo como documento se o aplicativo aceitar. Quem receber deve baixar o arquivo e abri-lo no navegador. Alguns aplicativos bloqueiam HTML ou mostram uma prévia sem executar a animação.
- **Baixar vídeo** grava um MP4 vertical de 18 segundos, 30 fps, 1080 × 1920, sem som. Deixe a aba aberta até terminar. Requer WebCodecs e codificador H.264 no dispositivo. Se a gravação falhar, use um navegador compatível ou a imagem.
- **Baixar imagem** gera o quadro final em PNG, 1080 × 1920. Para Instagram, escolha o vídeo ou a imagem na galeria do aplicativo. Não há postagem automática.
- **Baixar código-fonte** gera o projeto limpo, sem os dados digitados. Para enviar uma dedicatória use o presente em HTML, o link, a imagem ou o vídeo.

## Durante a animação

Arraste para girar, use a roda ou + e − para ampliar. Com zoom, arraste para deslocar a câmera e use Shift ao arrastar para girar. A tecla 0 restaura a câmera. R reinicia, H oculta os controles, F alterna tela cheia e C alterna Live Coding. Em um presente com texto, o código cede espaço à dedicatória no final. A rosa continua em movimento. No menu de três pontos, escolha **Criar um presente** para preparar outra mensagem.

## Dados do presente

Os campos aceitam até 28 unidades UTF-16 por nome e 140 na mensagem. Alguns emojis ocupam mais de uma unidade. Espaços e quebras de linha são normalizados. O suporte gráfico aos alfabetos depende das fontes do sistema.

Um exemplo fictício de fragmento é `#para=Ana&mensagem=Meu+amor&de=Jo%C3%A3o`. Use URLSearchParams para codificar os valores. Omita os campos vazios ou use `#flor` quando todos estiverem vazios. A interface não oferece parâmetros para trocar o texto principal, a rosa ou os idiomas. O limite do endereço completo é de 2.000 caracteres na geração. Use o HTML offline para um endereço muito longo.

A mensagem pode ser lida e alterada por quem tiver o link ou o arquivo. Não há senha, expiração nem verificação de autoria. Evite informações sensíveis. A página não envia automaticamente a dedicatória para um servidor. Serviços de compartilhamento recebem o endereço quando você decide compartilhá-lo.

## Desenvolvimento opcional

Apenas index.html precisa ser hospedado em HTTPS, por exemplo na pasta florescer de uma hospedagem estática. Use o arquivo limpo do projeto, nunca um presente já preenchido. Não há configuração de domínio no código.

Para editar os módulos, mantenha README.md ao lado de index.html e execute `node src/montar.cjs` na raiz do pacote. A montagem usa somente módulos nativos do Node e substitui index.html, recalculando o hash de segurança do script. Evite editar o script diretamente no HTML final.

- presente.js valida os dados e desenha a dedicatória. entrega.js interpreta o fragmento, controla o envio e monta os downloads.
- pagina.html, estilo.css e presente.css compõem a interface. Os limites nos campos acompanham os de presente.js.
- idiomas.js, motor.js, botanica.js e gpu.js preservam o conteúdo e o sistema gráfico da obra. cinema.js posiciona a rosa e o texto.
- controles.js cuida da câmera e dos atalhos. mp4.js codifica o vídeo. O Canvas independente sempre usa o enquadramento original de exportação.
- A montagem incorpora os fontes limpos para que o ZIP funcione offline. A cópia personalizada transporta apenas os dados extras em um metadado codificado e validado na abertura.

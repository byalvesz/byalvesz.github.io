# Florescer

*Eu te amo em 100 idiomas* · I love you in 100 languages

A stem rises, leaves unfold and fragments of language gather into a rose. Each petal opens at its own pace. After the bloom, the flower keeps moving, and a quick turn scatters particles that drift back into place.

## Choose an edition

| Edition | What to expect | Guide in Portuguese |
| --- | --- | --- |
| [Original](original/) | Watch the rose grow, explore the petals and reveal the shader code behind the animation. | [Controles e exportação](original/README.md) |
| [Personalized gift](presente/) | Add a recipient, a short dedication and a signature. All fields are optional. The flower and its 100 languages are fixed. | [Personalizar e compartilhar](presente/README.md) |

## Open and explore

Download the repository ZIP and extract it. Inside `projects/florescer/`, open `original/index.html` or `presente/index.html` in a browser with WebGL 2. Each HTML file also works on its own. The interface is in Brazilian Portuguese.

Drag to rotate, scroll to zoom and press **0** to reset the camera. **R** restarts the bloom, **F** toggles fullscreen and **H** hides the controls. Press **C** to see excerpts from the active shader typed in sync with the flower.

## Send a gift

Select **Ver presente** to preview. When running offline, choose **Gerar link → Baixar presente em HTML** to save a self-contained gift. You can also download a vertical MP4 or a PNG card.

When hosted, the gift edition can encode a message in the URL fragment. Anyone with that link or downloaded file can read or change the message. Avoid sensitive information and keep personalized files out of the repository.

## How it works

JavaScript generates the particles and word positions. WebGL 2 and GLSL animate them, and Canvas draws the text and lighting. MP4 export requires a compatible H.264 encoder through WebCodecs.

Each edition includes its own source files. After editing, run `node src/montar.cjs` from that edition's directory to rebuild the standalone HTML. Node.js is optional for development only.

Both directories are ready for static hosting. With GitHub Pages serving the repository root, the entry points are `projects/florescer/original/` and `projects/florescer/presente/` under the site's base URL.

[Back to the collection](../../README.md)

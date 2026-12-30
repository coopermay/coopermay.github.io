// Loads one file per project named in content/board.js: content/projects/<id>.js.
// This is why adding a project never means editing index.html.
// The ?v= changes every minute so a browser never shows a project file it saved before the last update.
document.write(SITE.board.order.map((id) => `<script src="content/projects/${id}.js?v=${Math.floor(Date.now() / 60000)}"><\/script>`).join(''));

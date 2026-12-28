// Loads one file per project named in content/board.js: content/projects/<id>.js.
// This is why adding a project never means editing index.html.
document.write(SITE.board.order.map((id) => `<script src="content/projects/${id}.js"><\/script>`).join(''));

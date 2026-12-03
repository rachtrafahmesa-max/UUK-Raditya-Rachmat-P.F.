function pageShell({title, script, withStyle = true}) {
  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <title>${title}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  ${withStyle ? '<link rel="stylesheet" href="/style.css">' : ''}
</head>
<body class="bg-slate-100 min-h-screen">
  <div id="app"></div>
  <script src="${script}"></script>
</body>
</html>`;
}
module.exports = { pageShell };

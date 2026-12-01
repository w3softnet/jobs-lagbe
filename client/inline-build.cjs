const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const publicAssets = path.join(__dirname, 'public', 'assets');
const out = process.argv[2] || path.join(__dirname, '..', 'preview', 'jobs-lagbe-homepage.html');

const dataUri = (file) =>
  'data:image/jpeg;base64,' + fs.readFileSync(path.join(publicAssets, file)).toString('base64');

const built = fs.readdirSync(path.join(dist, 'assets'));
const cssFile = built.find((f) => f.endsWith('.css'));
const jsFile = built.find((f) => f.endsWith('.js'));

let css = fs.readFileSync(path.join(dist, 'assets', cssFile), 'utf8');
let js = fs.readFileSync(path.join(dist, 'assets', jsFile), 'utf8');

for (const file of fs.readdirSync(publicAssets)) {
  const uri = dataUri(file);
  const publicPath = '/assets/' + file;
  css = css.split(publicPath).join(uri);
  js = js.split(publicPath).join(uri);
}

js = js.replace(/<\/script>/g, '<\\/script>');

const wordmark = dataUri('jobs-lagbe-wordmark.jpeg');
const mark = dataUri('jobs-lagbe-mark.jpeg');

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#4B2568" />
    <meta name="description" content="Discover skilled people and share your professional CV with JobsLagbe." />
    <link rel="icon" type="image/jpeg" href="${mark}" />
    <link rel="apple-touch-icon" href="${mark}" />
    <title>JobsLagbe | Find your next opportunity</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <style>${css}</style>
  </head>
  <body>
    <div id="root"></div>
    <script type="module">${js}</script>
  </body>
</html>
`;

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);

const check = fs.readFileSync(out, 'utf8');
console.log('Wrote', out, check.length, 'bytes');
console.log('style blocks:', (check.match(/<style>/g) || []).length);
console.log('module scripts:', (check.match(/<script type="module">/g) || []).length);

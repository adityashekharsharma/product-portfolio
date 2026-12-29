'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const headerPath = path.join(root, 'header.html');
const footerPath = path.join(root, 'footer.html');
const outPath = path.join(root, 'assets', 'js', 'sfa-layout.js');

const headerHtml = fs.readFileSync(headerPath, 'utf8').replace(/\r\n/g, '\n').trim();
const footerHtml = fs.readFileSync(footerPath, 'utf8').replace(/\r\n/g, '\n').trim();

const bundle = `/* =========================================================
   SFA TECHNOLOGIES — SHARED HEADER & FOOTER RUNTIME
   AUTO-GENERATED from header.html & footer.html via:
     node scripts/sync-layout.js
   Do not duplicate header/footer markup across HTML pages.
   ========================================================= */
(function () {
  'use strict';

  var HEADER_HTML = ${JSON.stringify(headerHtml)};
  var FOOTER_HTML = ${JSON.stringify(footerHtml)};

  function mountSharedLayout() {
    var headerHost = document.querySelector('[data-sfa-header]');
    if (headerHost) {
      headerHost.outerHTML = HEADER_HTML;
    }

    var footerHost = document.querySelector('[data-sfa-footer]');
    if (footerHost) {
      footerHost.outerHTML = FOOTER_HTML;
    }
  }

  if (document.body) {
    mountSharedLayout();
  } else {
    document.addEventListener('DOMContentLoaded', mountSharedLayout);
  }
})();
`;

fs.writeFileSync(outPath, bundle, 'utf8');
console.log('Generated assets/js/sfa-layout.js from header.html and footer.html');

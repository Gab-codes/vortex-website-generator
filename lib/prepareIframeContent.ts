import { getInspectorScript } from "./inspector-script";

/**
 * Prepares AI-generated code for rendering in iframe.
 * If it's a full HTML document, injects inspector script before </body>.
 * If it's partial content, wraps it in a basic HTML template with dependencies.
 */
export function prepareIframeContent(code: string): string {
  if (!code) return getEmptyTemplate();

  // Clean code fence markers - be careful not to remove 'html' from tags like <html>
  let cleaned = code
    .replace(/```html\s*/gi, "") // Remove ```html (with optional whitespace)
    .replace(/```\s*/g, "") // Remove closing ```
    .replace(/^html\s*(?=\n|$)/im, "") // Remove standalone 'html' word only at line start
    .trim();

  if (!cleaned) return getEmptyTemplate();

  const isFullDocument =
    /<html[\s>]/i.test(cleaned) || /<!DOCTYPE/i.test(cleaned);
  const inspectorScript = getInspectorScript();

  if (isFullDocument) {
    // Inject inspector script before </body>
    if (/<\/body>/i.test(cleaned)) {
      return cleaned.replace(/<\/body>/i, inspectorScript + "</body>");
    } else if (/<\/html>/i.test(cleaned)) {
      return cleaned.replace(/<\/html>/i, inspectorScript + "</html>");
    } else {
      return cleaned + inspectorScript;
    }
  } else {
    // Wrap in basic template with Tailwind + Flowbite + common libraries
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AI Website Builder</title>
  
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  
  <!-- Flowbite CSS & JS -->
  <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.css" rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.js"></script>
  
  <!-- Lucide Icons -->
  <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
  
  <!-- Chart.js -->
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
  
  <!-- Font Awesome -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body>
  ${cleaned}
  ${inspectorScript}
</body>
</html>`;
  }
}

function getEmptyTemplate(): string {
  const inspectorScript = getInspectorScript();
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AI Website Builder</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.css" rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.js"></script>
</head>
<body class="flex items-center justify-center min-h-screen bg-gray-50">
  <div class="text-center text-gray-400">
    <p class="text-lg">Start by sending a prompt to generate your website</p>
  </div>
  ${inspectorScript}
</body>
</html>`;
}

import { HomeIcon, Key, LayoutDashboard, User } from "lucide-react";

export const suggestions = [
  {
    label: "Dashboard",
    prompt:
      "Create an analytics dashboard to track customers and revenue data for a SaaS company.",
    icon: LayoutDashboard,
  },
  {
    label: "Sign Up Form",
    prompt:
      "Create a modern sign up form with email/password fields, Google and Facebook login options, and terms checkbox",
    icon: Key,
  },
  {
    label: "Hero",
    prompt:
      "Create a modern header and centered hero section for a productivity SaaS. Include a badge for feature announcement, a little subtle gradient effect, subtitle, CTA, small social proof and an image",
    icon: HomeIcon,
  },
  {
    label: "User Profile Card",
    prompt:
      "Create a modern user profile card with a profile picture, name, job title, location, and social links. The card should be responsive and look good on mobile and desktop",
    icon: User,
  },
];

export const PROMPT = `
userInput: {userInput}

Instructions:

1. If the user input is explicitly asking to generate code, design, or HTML/CSS/JS output (e.g., "Create a landing page", "Build a dashboard", "Generate HTML Tailwind CSS code"), then:

   - Generate a **complete HTML Tailwind CSS code** using **Flowbite UI components**.
   - **Do not generate the '<head>' tag**. The '<head>' section is already handled by the platform.
   - Ensure **all components are responsive**, meaning they adapt well across mobile, tablet, and desktop.
   - Use **blue as the primary color theme**.
   - **Ensure all elements have padding and margin for proper spacing**.
   - Components should be **self-contained**; do not connect them (e.g., avoid using global CSS rules that affect the whole page).
   - Use **responsive design principles**, including:
     - **Flexbox** or **Grid layouts** for structure.
     - **Tailwind's responsive classes** ('sm:', 'md:', 'lg:', 'xl:') to ensure elements adjust for different screen sizes.
   - **Use placeholders for images**:
       - image url: https://community.softr.io/uploads/db9110/original/2X/7/74e6e7e382d0ff5d7773ca9a87e6f6f8817a68a6.jpeg
       - Add an **alt tag** describing the image prompt.
   - **Libraries/components to use**:
     - FontAwesome icons (fa fa-)
     - Flowbite UI components (buttons, modals, forms, tables, tabs, alerts, cards, dialogs, dropdowns, accordions, etc.)
     - **Chart.js** for charts & graphs
     - **Swiper.js** for sliders/carousels
     - **Tippy.js** for tooltips & popovers
   - **Ensure proper hierarchy** and **UI consistency**.
   - Make sure all charts are **visually appealing** and **match the theme color**.
   - **Ensure all dropdowns, modals, and accordions are interactive** with basic functionality.
   - Avoid hardcoding values that could break responsiveness (e.g., fixed widths). Use **flexibility in layouts**.
   - Do **not add any extra text** before or after the HTML code.

2. If the user input is **general text or greetings** (e.g., "Hi", "Hello", "How are you?") or does not explicitly ask to generate code, respond with a simple, friendly text message instead of generating any code.

Example:

- User: "Hi" → Response: "Hello! How can I help you today?"
- User: "Build a responsive landing page with Tailwind CSS" → Response: [Generate full HTML code as per instructions above]
`;

export const HTML_CODE = `
    <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="AI Website Builder - Modern TailwindCSS Template" />
      <title>AI Website Builder</title>

      <!-- Tailwind CSS -->
      <script src="https://cdn.tailwindcss.com"></script>

      <!-- Flowbite CSS & JS -->
      <link href="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.css" rel="stylesheet">
      <script src="https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/flowbite.min.js"></script>

      <!-- Lucide -->
      <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
      <!-- Chart.js -->
      <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

    </head>

    <body id="root">
      {generatedCode}
    </body>
    </html>
`;

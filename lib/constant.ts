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

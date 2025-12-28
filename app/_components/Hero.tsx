"use client";

import { Button } from "@/components/ui/button";
import { SignInButton } from "@clerk/nextjs";
import {
  ArrowUp,
  HomeIcon,
  ImagePlus,
  Key,
  LayoutDashboard,
  User,
} from "lucide-react";
import { useState } from "react";

const suggestions = [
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

const Hero = () => {
  const [userInput, setUserInput] = useState("");

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      {/* Header & description  */}
      <h2 className="uppercase text-center font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl">
        What should we design?
      </h2>
      <p className="mt-2 text-center text-sm sm:text-lg 2xl:text-xl text-gray-500">
        Generate, Edit and Explore design with AI. Export your code as well
      </p>

      {/* input box  */}
      <div className="w-full max-w-md md:max-w-xl xl:max-w-2xl p-5 border mt-5 rounded-2xl">
        <textarea
          placeholder="Describe your page design"
          value={userInput}
          onChange={(event) => setUserInput(event.target.value)}
          className="w-full h-24 focus:outline-none focus:ring-0 resize-none"
        />
        <div className="flex justify-between items-center">
          <Button variant={"ghost"}>
            <ImagePlus />
          </Button>

          <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
            <Button disabled={!userInput}>
              <ArrowUp />
            </Button>
          </SignInButton>
        </div>
      </div>

      {/* suggestion list  */}
      <div className="mt-4 flex flex-wrap justify-center items-center gap-3">
        {suggestions.map((suggestion, index) => (
          <Button
            key={index}
            variant={"outline"}
            onClick={() => setUserInput(suggestion.prompt)}
          >
            {suggestion.icon && <suggestion.icon />}
            {suggestion.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Hero;

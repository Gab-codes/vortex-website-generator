import { Button } from "@/components/ui/button";
import { SignInButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const menuOptions = [
  { name: "Pricing", path: "/pricing" },
  { name: "Contact Us", path: "/contact-us" },
];

const Header = async () => {
  const user = await currentUser();
  return (
    <div className="flex items-center justify-between p-4 shadow">
      {/* logo */}
      <div className="flex gap-2 items-center">
        <Image src={"./logo.svg"} alt="logo" width={50} height={50} />
        <h2 className="font-bold text-2xl">AI Website Generator</h2>
      </div>

      {/* menu options */}
      <div className="flex items-center gap-3">
        {menuOptions.map((item) => (
          <Link key={item.name} href={item.path}>
            <Button variant={"ghost"}>{item.name}</Button>
          </Link>
        ))}
      </div>

      {/* Get started */}
      <div>
        {!user ? (
          <SignInButton mode="modal" forceRedirectUrl={"/workspace"}>
            <Button>
              Get Started <ArrowRight />
            </Button>
          </SignInButton>
        ) : (
          <Link href="/workspace">
            <Button>
              Go To Workspace <ArrowRight />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Header;

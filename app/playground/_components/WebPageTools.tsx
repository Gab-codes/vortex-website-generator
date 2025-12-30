"use client";

import { Button } from "@/components/ui/button";
import { HTML_CODE } from "@/lib/constant";
import { cn } from "@/lib/utils";
import {
  Download,
  Monitor,
  SquareArrowOutUpRightIcon,
  TabletSmartphone,
} from "lucide-react";
import ViewCodeBlock from "./ViewCodeBlock";
import { useEffect, useState } from "react";

type Props = {
  selectedScreenSize: string;
  setSelectedScreenSize: (screenSize: string) => void;
  generatedCode: string;
};

const WebPageTools = ({
  selectedScreenSize,
  setSelectedScreenSize,
  generatedCode,
}: Props) => {
  const [finalCode, setFinalCode] = useState("");

  useEffect(() => {
    const cleanCode = (
      HTML_CODE.replace("{generatedCode}", generatedCode) || ""
    )
      .replaceAll("```html", "")
      .replace("```", "")
      .replaceAll("html", "");

    setFinalCode(cleanCode);
  }, [generatedCode]);
  const viewInNewTab = () => {
    if (!finalCode) return;

    const blob = new Blob([finalCode], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  };

  const downloadCode = () => {
    const blob = new Blob([finalCode], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "index.html";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-2 shadow rounded-xl flex justify-between items-center w-full">
      <div className="flex gap-2">
        <Button
          className={cn(
            selectedScreenSize === "web" && "border border-primary"
          )}
          variant={"ghost"}
          onClick={() => setSelectedScreenSize("web")}
        >
          <Monitor />
        </Button>
        <Button
          className={cn(
            selectedScreenSize === "mobile" && "border border-primary"
          )}
          variant={"ghost"}
          onClick={() => setSelectedScreenSize("mobile")}
        >
          <TabletSmartphone />
        </Button>
      </div>
      <div className="flex gap-2">
        <Button variant={"outline"} onClick={() => viewInNewTab()}>
          View <SquareArrowOutUpRightIcon />
        </Button>
        <ViewCodeBlock code={finalCode} />
        <Button onClick={downloadCode}>
          Download <Download />
        </Button>
      </div>
    </div>
  );
};

export default WebPageTools;

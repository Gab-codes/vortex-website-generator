import { useEffect, useRef, useState } from "react";
import WebPageTools from "./WebPageTools";
import { cn } from "@/lib/utils";
import { HTML_CODE } from "@/lib/constant";
type Props = {
  generatedCode: string;
};

function WebsiteDesign({ generatedCode }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [selectedScreenSize, setSelectedScreenSize] = useState("web");

  // Initialize iframe shell once
  useEffect(() => {
    if (!iframeRef.current) return;

    iframeRef.current.srcdoc = HTML_CODE;
  }, []);

  // Update only the body content when AI code changes
  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const doc = iframe.contentDocument;
    if (!doc) return;

    const root = doc.getElementById("root");
    if (!root) return;

    root.innerHTML =
      generatedCode
        ?.replaceAll("```html", "")
        .replaceAll("```", "")
        .replace("html", "") ?? "";
  }, [generatedCode]);

  return (
    <div className="p-4 w-full flex items-center flex-col">
      <iframe
        ref={iframeRef}
        className={cn(
          selectedScreenSize === "web" ? "w-full" : "w-[400px]",
          "h-[500px] 2xl:h-[600px] border-2 rounded-xl"
        )}
        sandbox="allow-scripts allow-same-origin"
      />

      <WebPageTools
        {...{ selectedScreenSize, setSelectedScreenSize, generatedCode }}
      />
    </div>
  );
}

export default WebsiteDesign;

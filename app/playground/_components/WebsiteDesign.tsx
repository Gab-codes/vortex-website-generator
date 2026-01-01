import { useEffect, useRef, useState } from "react";
import WebPageTools from "./WebPageTools";
import { cn } from "@/lib/utils";
import { HTML_CODE } from "@/lib/constant";
import ElementSettings from "./ElementSettings";
import ImageSettings from "./ImageSettings";
type Props = {
  generatedCode: string;
};

function WebsiteDesign({ generatedCode }: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [selectedScreenSize, setSelectedScreenSize] = useState("web");
  const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(
    null
  );

  // Initialize iframe shell once

  useEffect(() => {
    if (!iframeRef.current) return;
    const doc = iframeRef.current.contentDocument;
    if (!doc) return;

    doc.open();
    doc.write(HTML_CODE);
    // iframeRef.current.srcdoc = HTML_CODE;
    doc.close();

    let hoverEl: HTMLElement | null = null;
    let selectedEl: HTMLElement | null = null;

    const handleMouseOver = (e: MouseEvent) => {
      if (selectedEl) return;
      const target = e.target as HTMLElement;
      if (hoverEl && hoverEl !== target) {
        hoverEl.style.outline = "";
      }
      hoverEl = target;
      hoverEl.style.outline = "2px dotted blue";
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (selectedEl) return;
      if (hoverEl) {
        hoverEl.style.outline = "";
        hoverEl = null;
      }
    };

    const handleClick = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const target = e.target as HTMLElement;

      if (selectedEl && selectedEl !== target) {
        selectedEl.style.outline = "";
        selectedEl.removeAttribute("contenteditable");
      }

      selectedEl = target;
      selectedEl.style.outline = "2px solid red";
      selectedEl.setAttribute("contenteditable", "true");
      selectedEl.focus();
      console.log("Selected element:", selectedEl);
      setSelectedElement(selectedEl);
    };

    const handleBlur = () => {
      if (selectedEl) {
        console.log("Final edited element:", selectedEl.outerHTML);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && selectedEl) {
        selectedEl.style.outline = "";
        selectedEl.removeAttribute("contenteditable");
        selectedEl.removeEventListener("blur", handleBlur);
        selectedEl = null;
      }
    };

    doc.body?.addEventListener("mouseover", handleMouseOver);
    doc.body?.addEventListener("mouseout", handleMouseOut);
    doc.body?.addEventListener("click", handleClick);
    doc?.addEventListener("keydown", handleKeyDown);

    // Cleanup on unmount
    return () => {
      doc.body?.removeEventListener("mouseover", handleMouseOver);
      doc.body?.removeEventListener("mouseout", handleMouseOut);
      doc.body?.removeEventListener("click", handleClick);
      doc?.removeEventListener("keydown", handleKeyDown);
    };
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
    <div className="flex gap-2 w-full">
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

      {/* settings section  */}
      {selectedElement?.tagName === "IMG" ? (
        //@ts-ignore
        <ImageSettings selectedEl={selectedElement} />
      ) : selectedElement ? (
        <ElementSettings
          {...{
            selectedElement,
            clearSelection: () => setSelectedElement(null),
          }}
        />
      ) : null}
    </div>
  );
}

export default WebsiteDesign;

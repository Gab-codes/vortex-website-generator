"use client";

import React from "react";
import PlaygroundHeader from "../_components/PlaygroundHeader";
import ChatSection from "../_components/ChatSection";
import WebsiteDesign from "../_components/WebsiteDesign";
import ElementSettings from "../_components/ElementSettings";
import { useParams, useSearchParams } from "next/navigation";

const PlayGround = async () => {
  const { projectId } = useParams();
  const params = useSearchParams();
  const frameId = params.get("frameId");

  return (
    <div>
      <PlaygroundHeader />

      <div className="flex">
        {/* chat section  */}
        <ChatSection />

        {/* website desgin  */}
        <WebsiteDesign />

        {/* settings section  */}
        {/* <ElementSettings /> */}
      </div>
    </div>
  );
};

export default PlayGround;

"use client";

import React, { useEffect, useState } from "react";
import PlaygroundHeader from "../_components/PlaygroundHeader";
import ChatSection from "../_components/ChatSection";
import WebsiteDesign from "../_components/WebsiteDesign";
import ElementSettings from "../_components/ElementSettings";
import { useParams, useSearchParams } from "next/navigation";
import axios from "axios";

const PlayGround = () => {
  const { projectId } = useParams();
  const params = useSearchParams();
  const frameId = params.get("frameId");
  const [frameDetail, setFrameDetail] = useState<Frame>();

  useEffect(() => {
    frameId && getFrameDetails();
  }, [frameId]);

  const getFrameDetails = async () => {
    const result = await axios.get(
      `/api/frames?frameId=${frameId}&projectId=${projectId}`
    );
    setFrameDetail(result.data);
  };

  const sendMessage = (userInput: string) => {};

  return (
    <div>
      <PlaygroundHeader />

      <div className="flex">
        {/* chat section  */}
        <ChatSection
          messages={frameDetail?.chatMessages ?? []}
          onSend={(input: string) => sendMessage(input)}
        />

        {/* website desgin  */}
        <WebsiteDesign />

        {/* settings section  */}
        {/* <ElementSettings /> */}
      </div>
    </div>
  );
};

export default PlayGround;

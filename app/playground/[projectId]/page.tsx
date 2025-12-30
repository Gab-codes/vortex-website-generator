"use client";

import React, { useEffect, useState } from "react";
import PlaygroundHeader from "../_components/PlaygroundHeader";
import ChatSection from "../_components/ChatSection";
import WebsiteDesign from "../_components/WebsiteDesign";
import ElementSettings from "../_components/ElementSettings";
import { useParams, useSearchParams } from "next/navigation";
import axios from "axios";
import { PROMPT } from "@/lib/constant";
import { toast } from "sonner";

const PlayGround = () => {
  const { projectId } = useParams();
  const params = useSearchParams();
  const [frameDetail, setFrameDetail] = useState<Frame>();
  const frameId = params.get("frameId");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Messages[]>([]);
  const [generatedCode, setGeneratedCode] = useState<any>();

  useEffect(() => {
    frameId && getFrameDetails();
  }, [frameId]);

  const saveGeneratedCode = async (code: string) => {
    await axios.put("/api/frames", {
      designCode: code,
      frameId,
      projectId,
    });
    toast.success("Website is Ready!");
  };

  const getFrameDetails = async () => {
    const result = await axios.get(
      `/api/frames?frameId=${frameId}&projectId=${projectId}`
    );
    setFrameDetail(result.data);

    const designCode = result.data?.designCode;
    const index = designCode.indexOf("```html") + 7;
    const formattedCode = designCode.slice(index);
    setGeneratedCode(formattedCode);

    if (result.data?.chatMessages?.length === 1) {
      const userMsg = result.data?.chatMessages[0]?.content;
      sendMessage(userMsg);
    } else {
      setMessages(result.data?.chatMessages);
    }
  };

  const sendMessage = async (userInput: string) => {
    setLoading(true);
    // add user message to chat
    setMessages((prev) => [...prev, { role: "user", content: userInput }]);

    const result = await fetch("/api/ai-model", {
      method: "POST",
      body: JSON.stringify({
        messages: [
          { role: "user", content: PROMPT.replace("{userInput}", userInput) },
        ],
      }),
    });

    const reader = result.body?.getReader();
    const decoder = new TextDecoder("utf-8");

    let aiResponse = "";
    let isCode = false;

    while (true) {
      //@ts-ignore
      const { value, done } = await reader?.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      aiResponse += chunk;

      //check if response is sending code
      if (!isCode && aiResponse.includes("```html")) {
        isCode = true;
        const index = aiResponse.indexOf("```html") + 7;
        const initialCodeChunk = aiResponse.slice(index);

        setGeneratedCode((prev: any) => prev + initialCodeChunk);
      } else if (isCode) {
        setGeneratedCode((prev: any) => prev + chunk);
      }
    }

    await saveGeneratedCode(aiResponse);
    // after streaming ends
    if (!isCode) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: aiResponse },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Your code is ready" },
      ]);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (messages?.length > 0 && !loading) {
      saveMessages();
    }
  }, [messages]);

  const saveMessages = async () => {
    const result = await axios.put("/api/chats", { messages, frameId });
  };

  return (
    <div>
      <PlaygroundHeader />

      <div className="flex">
        {/* chat section  */}
        <ChatSection
          messages={messages ?? []}
          loading={loading}
          onSend={(input: string) => sendMessage(input)}
        />

        {/* website desgin  */}
        <WebsiteDesign generatedCode={generatedCode?.replace("```html", "")} />

        {/* settings section  */}
        {/* <ElementSettings /> */}
      </div>
    </div>
  );
};

export default PlayGround;

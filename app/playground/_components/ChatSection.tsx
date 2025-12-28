"use client";

import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";
import React, { useState } from "react";

type Props = {
  onSend: (input: string) => void;
  messages: Messages[];
};

const ChatSection = ({ messages, onSend }: Props) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim() === "") return;
    // send message
    onSend(input);
    setInput("");
  };

  return (
    <div className="w-96 shadow h-[90vh] p-4 flex flex-col">
      {/* message section  */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col">
        {messages?.length === 0 ? (
          <p className="text-center text-gray-400">No messages found</p>
        ) : (
          messages?.map((message) => (
            <div
              key={message?.content}
              className={`flex ${
                message?.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-2 rounded-lg max-w-[80%] ${
                  message.role === "user"
                    ? "bg-gray-200 text-foreground"
                    : "bg-blue-100 text-foreground"
                }`}
              >
                {message?.content}
              </div>
            </div>
          ))
        )}
      </div>

      {/* footer input  */}
      <div className="p-3 border-t flex items-center gap-2">
        <textarea
          placeholder="Describe your website design idea"
          className="flex-1 resize-none border rounded-lg px-3 py-2 focus:outline-none focus:ring-2"
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
        <Button>
          <ArrowUp />
        </Button>
      </div>
    </div>
  );
};

export default ChatSection;

import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "google/gemini-2.0-flash-exp:free",
        stream: true,
        messages,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL,
          "X-Title": "My App",
        },
        responseType: "stream",
      }
    );

    if (response.status !== 200) {
      return NextResponse.json(
        { error: "Upstream error", details: response.data },
        { status: response.status }
      );
    }

    const stream = response.data;
    const encoder = new TextEncoder();

    let closed = false;

    const readable = new ReadableStream({
      async start(controller) {
        stream.on("data", (chunk: any) => {
          const payloads = chunk.toString().split("\n\n");

          for (const payload of payloads) {
            if (payload.includes("[DONE]")) {
              if (!closed) {
                closed = true;
                controller.close();
              }
              return;
            }

            if (payload.startsWith("data: ")) {
              try {
                const data = JSON.parse(payload.replace("data: ", ""));
                const text = data.choices?.[0]?.delta?.content;

                if (text) controller.enqueue(encoder.encode(text));
              } catch (error) {
                console.error(error);
              }
            }
          }
        });

        stream.on("end", () => {
          if (!closed) {
            closed = true;
            controller.close();
          }
        });

        stream.on("error", (error: any) => {
          console.error("stream error:", error);
          if (!closed) controller.error(error);
        });
      },
    });

    return new NextResponse(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error: any) {
    console.error("API error:", error?.response?.data);

    return NextResponse.json(
      {
        error: error?.response?.data?.error?.message || "API request failed",
      },
      { status: error?.response?.status || 500 }
    );
  }
}

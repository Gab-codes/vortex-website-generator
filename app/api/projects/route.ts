import { db } from "@/config/db";
import { chatTable, frameTable, projectTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { projectId, frameId, messages } = await req.json();
    const user = await currentUser();

    // create project
    const projectResult = await db
      .insert(projectTable)
      .values({ projectId, createdBy: user?.primaryEmailAddress?.emailAddress })
      .returning();

    // create frame
    const frameResult = await db
      .insert(frameTable)
      .values({ projectId, frameId })
      .returning();

    // save user message
    const chatResult = await db
      .insert(chatTable)
      .values({
        chatMessage: messages,
        createdBy: user?.primaryEmailAddress?.emailAddress,
        frameId,
      })
      .returning();

    return NextResponse.json({ projectResult, frameResult, chatResult });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error });
  }
}

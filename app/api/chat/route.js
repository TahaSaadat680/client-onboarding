import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req) {
  try {
    const { message, sessionId } = await req.json();
    
    if (!process.env.N8N_CHAT_WEBHOOK_URL) {
      return NextResponse.json({ response: "Virtual assistant is currently unavailable." }, { status: 500 });
    }

    // Call n8n webhook with the chat message
    const res = await axios.post(process.env.N8N_CHAT_WEBHOOK_URL, { message, sessionId });
    
    // Handle generic n8n response structures
    const replyText = res.data?.response || res.data?.output || res.data?.text || res.data || "I'm sorry, I couldn't process that.";
    
    return NextResponse.json({ success: true, response: typeof replyText === 'string' ? replyText : JSON.stringify(replyText) }, { status: 200 });
  } catch (error) {
    const errorDetails = error.response?.data || error.message;
    console.error("Chat Webhook Error:", errorDetails);
    return NextResponse.json({ success: false, response: `n8n Error Details: ${JSON.stringify(errorDetails)}` }, { status: 500 });
  }
}

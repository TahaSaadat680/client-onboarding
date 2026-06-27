import { NextResponse } from 'next/server';
import connectMongo from '../../../lib/mongodb';
import Client from '../../../models/Client';
import axios from 'axios';

export async function POST(req) {
  try {
    const data = await req.json();
    await connectMongo();
    
    // Save to MongoDB
    const newClient = await Client.create({
      ...data,
      status: 'Pending',
    });

    // Send to n8n Webhook 1
    if (process.env.N8N_WEBHOOK_URL) {
      await axios.post(process.env.N8N_WEBHOOK_URL, newClient.toObject()).catch(err => {
        console.error("n8n webhook error:", err.message);
      });
    }

    return NextResponse.json({ success: true, client: newClient }, { status: 201 });
  } catch (error) {
    console.error("Register Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

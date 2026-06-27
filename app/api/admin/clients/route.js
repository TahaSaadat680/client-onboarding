import { NextResponse } from 'next/server';
import connectMongo from '../../../../lib/mongodb';
import Client from '../../../../models/Client';
import { getServerSession } from "next-auth/next";
import { authOptions } from "../../auth/[...nextauth]/route";
import axios from 'axios';

export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectMongo();
    const clients = await Client.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, clients }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id, status } = await req.json();
    await connectMongo();
    
    const client = await Client.findByIdAndUpdate(id, { status }, { new: true });
    
    if (process.env.N8N_APPROVAL_WEBHOOK_URL) {
      await axios.post(process.env.N8N_APPROVAL_WEBHOOK_URL, client.toObject()).catch(e => console.error("Webhook err:", e));
    }

    return NextResponse.json({ success: true, client }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

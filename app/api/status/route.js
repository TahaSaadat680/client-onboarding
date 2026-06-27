import { NextResponse } from 'next/server';
import connectMongo from '../../../lib/mongodb';
import Client from '../../../models/Client';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get('email');

  if (!email) {
    return NextResponse.json({ success: false, message: 'Email is required' }, { status: 400 });
  }

  try {
    await connectMongo();
    const client = await Client.findOne({ email }).sort({ createdAt: -1 });

    if (!client) {
      return NextResponse.json({ success: false, message: 'Application not found' }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true, 
      client: {
        fullName:     client.fullName,
        email:        client.email,
        phone:        client.phone,
        company:      client.company,
        businessType: client.businessType,
        service:      client.service,
        country:      client.country,
        status:       client.status,
        createdAt:    client.createdAt
      } 
    }, { status: 200 });
  } catch (error) {
    console.error("Status Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

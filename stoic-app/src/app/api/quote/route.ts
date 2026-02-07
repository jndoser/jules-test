import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const res = await fetch('https://stoic.tekloon.net/stoic-quote', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; StoicApp/1.0)',
      },
      cache: 'no-store', // Ensure we always get a fresh quote
    });

    if (!res.ok) {
      console.error(`External API returned ${res.status}`);
      return NextResponse.json({ error: 'Failed to fetch quote from external API' }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('API Route Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { loadEvents, addEvent } from '../../../lib/store.js';
import { createEvent } from '../../../lib/utils.js';

export async function GET() {
  try {
    const events = loadEvents();
    return NextResponse.json(events);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body.title || !body.date) {
      return NextResponse.json({ error: 'Title and date are required' }, { status: 400 });
    }
    const event = createEvent(body);
    addEvent(event);
    return NextResponse.json(event, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

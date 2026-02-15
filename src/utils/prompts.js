export function buildSearchPrompt(county, startDate, endDate) {
  return `You are building a "What's Happening This Week" events calendar for ${county.name}, Illinois (key cities: ${county.cities}).

Search the web thoroughly for events happening between ${startDate} and ${endDate} in ${county.name}, IL. Search for:
- Community events, festivals, fairs
- Live music, concerts, theater, comedy shows
- Farmers markets, food events, restaurant events
- Art shows, gallery openings, museum exhibitions
- Family activities, kids events
- Sports events (local teams, races, tournaments)
- Charity events, fundraisers, galas
- Outdoor activities, nature events, park events
- Holiday events, seasonal celebrations
- Library events, book signings
- Beer/wine tastings, brewery events
- Car shows, craft fairs, flea markets

Search for events in these specific cities: ${county.cities}

For EACH event found, provide:
- Event name
- Date and time (be specific)
- Venue/Location name and city
- Brief description (1-2 sentences)
- Source URL where you found this info

IMPORTANT: Only include events you have HIGH CONFIDENCE are actually happening during ${startDate} to ${endDate}. Do not fabricate events. If you're unsure about a date, note that.

Organize events by day of the week. Format your response as JSON with this structure:
{
  "events": [
    {
      "day": "Monday, February 17, 2025",
      "events": [
        {
          "name": "Event Name",
          "time": "7:00 PM",
          "venue": "Venue Name",
          "city": "City, IL",
          "description": "Brief description of the event.",
          "source": "https://source-url.com",
          "confidence": "high|medium"
        }
      ]
    }
  ],
  "notes": "Any notes about the search, e.g. sources that were checked, events that may need verification"
}

Search multiple sources. Be thorough. Return ONLY the JSON, no other text.`;
}

export function getDateRange() {
  const today = new Date();
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

export function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateRange() {
  const days = getDateRange();
  const start = days[0].toLocaleDateString("en-US", { month: "long", day: "numeric" });
  const end = days[6].toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  return `${start} – ${end}`;
}

/* Business facts for Stitch & Sole Repair (sample). */
window.SITE = {
  tz: 'America/Los_Angeles',
  hours: { 1: [570, 1110], 2: [570, 1110], 3: [570, 1110], 4: [570, 1110], 5: [570, 1110], 6: [600, 960] }
};
window.AGENT = {
  name: 'Stitch & Sole assistant', initial: 'S&S',
  button: 'Ask about a repair',
  greeting: "Hi! Tell me what needs fixing, like heels, zippers or hemming, and I'll tell you the price and how long it takes.",
  chips: ['How much to resole boots?', 'Can you hem jeans today?', 'Zipper replacement price', 'When are you open?'],
  fallback: "Every repair is a little different. Text a photo to (510) 555-0163 and the shop will reply with a price, usually the same day.",
  kb: [
    { k: ['resole', 'sole', 'soles', 'boots', 'boot'],
      a: 'Full resoles start at $85 for leather and $95 for Vibram boot soles, and take about 7 to 10 days. Heels only start at $28. See all [prices](prices.html).' },
    { k: ['heel', 'heels', 'tip', 'tips'],
      a: "Women's heel tips are $15 and men's heels start at $28. Most heel jobs are ready in 1 to 2 days." },
    { k: ['hem', 'hemming', 'jeans', 'pants', 'shorten', 'length'],
      a: 'Hemming starts at $18 for pants and $24 for jeans with the original hem kept. Same-day hemming is available if you drop off before noon, for $10 more.' },
    { k: ['zipper', 'zip', 'zippers'],
      a: 'Zipper replacement is $22 for pants, $38 to $55 for jackets and $45 and up for boots. Usually ready in 3 to 4 days.' },
    { k: ['bag', 'purse', 'handbag', 'strap', 'leather'],
      a: 'We repair bag straps, handles and linings starting at $25. Text a photo for an exact price.' },
    { k: ['suit', 'jacket', 'dress', 'alter', 'alteration', 'tailor', 'take in', 'wedding'],
      a: 'Alterations start at $25 for taking in a shirt or dress and $45 for a suit jacket. For wedding dresses, book a fitting: call (510) 555-0163.' },
    { k: ['how long', 'ready', 'time', 'days', 'today', 'same day', 'rush'],
      a: 'Most repairs take 2 to 5 days. Resoles take 7 to 10 days. We text you the moment it\'s ready, and rush service is available for many jobs.' },
    { k: ['open', 'hours', 'close', 'saturday', 'sunday'],
      a: "We're open Monday to Friday 9:30 AM to 6:30 PM and Saturday 10 AM to 4 PM. Closed Sundays." },
    { k: ['where', 'address', 'parking', 'located'],
      a: "We're at 456 Oak Avenue, with street parking out front. Directions are on the [Visit page](visit.html)." },
    { k: ['polish', 'shine', 'clean', 'suede', 'stain'],
      a: 'A shoe shine is $12 and suede cleaning starts at $25.' },
    { k: ['hello', 'hi', 'hey'],
      a: 'Hi! What can we fix for you today?' }
  ]
};

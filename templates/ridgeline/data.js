/* Business facts for Ridgeline Landscaping (sample). */
window.SITE = {
  tz: 'America/Los_Angeles',
  hours: { 1: [420, 1080], 2: [420, 1080], 3: [420, 1080], 4: [420, 1080], 5: [420, 1080], 6: [480, 960] }
};
window.AGENT = {
  name: 'Ridgeline assistant', initial: 'R',
  button: 'Questions? Ask here',
  greeting: "Hi! I can tell you what we charge, which areas we cover, and how to get a free estimate. What's going on with your yard?",
  chips: ['How much is weekly mowing?', 'Do you come to Campbell?', 'Can I get an estimate today?', 'Are you insured?'],
  fallback: "Good question. I'd rather not guess, so the owner can answer at (408) 555-0177 (call or text), or you can [request a free estimate](quote.html).",
  kb: [
    { k: ['mow', 'mowing', 'lawn', 'grass', 'weekly', 'cut'],
      a: 'Weekly mowing starts at $45 a visit for a small yard, including edging and blowing. Every-other-week service is a bit more per visit. The [quote page](quote.html) gives you a price range in seconds.' },
    { k: ['area', 'areas', 'come', 'serve', 'cover', 'campbell', 'san jose', 'sunnyvale', 'santa clara', 'milpitas', 'cupertino', 'where'],
      a: 'We work in San Jose, Santa Clara, Sunnyvale, Campbell, Milpitas and Cupertino. If you\'re just outside those, text us your address and we\'ll let you know.' },
    { k: ['estimate', 'quote', 'today', 'price', 'cost', 'how much', 'charge'],
      a: 'You can get an instant price range on the [quote page](quote.html). We confirm the exact price after a free visit, usually within 2 business days.' },
    { k: ['insured', 'insurance', 'licensed', 'license', 'bonded'],
      a: 'Yes, Ridgeline is licensed and insured. We can email a copy of the certificate before we start.' },
    { k: ['cleanup', 'clean', 'yard', 'leaves', 'haul', 'overgrown', 'weeds'],
      a: 'One-time yard cleanups start at $180 and include weeding, trimming and hauling green waste. See [before and after photos](work.html).' },
    { k: ['sprinkler', 'irrigation', 'drip', 'water', 'leak'],
      a: 'We repair sprinklers and install drip irrigation. Repairs start at $85, and a drip system for a typical front yard runs $600 to $1,200.' },
    { k: ['design', 'makeover', 'drought', 'turf', 'rebate', 'plants', 'garden'],
      a: 'We do drought-tolerant makeovers and garden design. Many cities and water districts offer rebates for replacing lawn, and we can help you check what applies to you.' },
    { k: ['hours', 'open', 'when', 'saturday', 'weekend'],
      a: "We work Monday to Friday 7 AM to 6 PM and Saturday 8 AM to 4 PM." },
    { k: ['pay', 'payment', 'card', 'zelle', 'cash', 'venmo'],
      a: 'We take cards, Zelle and checks. Regular customers are billed monthly.' },
    { k: ['hello', 'hi', 'hey'],
      a: 'Hi! Ask me about prices, service areas or getting an estimate.' }
  ]
};

/* Business facts for Casa Lumbre (sample). The hours drive the open-now badge;
   the chat assistant answers only from the facts below. */
window.SITE = {
  tz: 'America/Los_Angeles',
  // minutes after midnight, Sunday = 0
  hours: { 0: [600, 1200], 1: [600, 1260], 2: [600, 1260], 3: [600, 1260], 4: [600, 1260], 5: [600, 1320], 6: [600, 1320] }
};
window.AGENT = {
  name: 'Casa Lumbre assistant', initial: 'CL',
  button: 'Ask us anything', button_es: 'Pregúntanos',
  greeting: 'Hi! I can help with the menu, hours, pickup orders and catering. What are you craving?',
  greeting_es: '¡Hola! Te ayudo con el menú, horario, pedidos para llevar y banquetes. ¿Qué se te antoja?',
  chips: ['Are you open now?', 'What do you recommend?', 'Vegetarian options?', 'Catering for 30 people'],
  chips_es: ['¿Están abiertos?', '¿Qué me recomiendan?', '¿Opciones vegetarianas?', 'Banquete para 30'],
  fallback: "I'm not sure about that one. The team can answer at (408) 555-0142, or you can check the [menu](menu.html).",
  fallback_es: 'No estoy seguro de eso. El equipo te puede ayudar al (408) 555-0142, o revisa el [menú](menu.html).',
  kb: [
    { k: ['open', 'hours', 'close', 'closing', 'today', 'abiertos', 'abren', 'horario', 'cierran'],
      a: "We're open Monday to Thursday 10 AM to 9 PM, Friday and Saturday 10 AM to 10 PM, and Sunday 10 AM to 8 PM. The badge at the top of the [Visit page](visit.html) shows if we're open right now.",
      a_es: 'Abrimos de lunes a jueves de 10 AM a 9 PM, viernes y sábado de 10 AM a 10 PM, y domingo de 10 AM a 8 PM. En la página [Visítanos](visit.html) ves si estamos abiertos ahora.' },
    { k: ['recommend', 'best', 'popular', 'favorite', 'try', 'recomiendan', 'mejor', 'favorito'],
      a: 'Most people start with the al pastor tacos ($3.75 each), shaved right off the trompo, or the birria plate with consomé ($16.50). Add a horchata.',
      a_es: 'La mayoría empieza con los tacos al pastor ($3.75 c/u), recién cortados del trompo, o el plato de birria con consomé ($16.50). Pide una horchata.' },
    { k: ['vegetarian', 'vegan', 'veggie', 'meat', 'vegetariano', 'vegetarianas', 'vegano', 'carne'],
      a: 'Yes. Try the nopal and rajas tacos ($3.50), the bean and cheese burrito ($11) or the veggie bowl ($13). Our beans are made without lard.',
      a_es: 'Sí. Prueba los tacos de nopal y rajas ($3.50), el burrito de frijol y queso ($11) o el bowl vegetariano ($13). Los frijoles no llevan manteca.' },
    { k: ['allergy', 'allergic', 'gluten', 'nut', 'peanut', 'dairy', 'alergia', 'alergico'],
      a: "Our corn tortillas are made in house from masa, but we cook everything in one kitchen. For allergies, please call (408) 555-0142 so the cook can tell you exactly what's in your order.",
      a_es: 'Nuestras tortillas de maíz se hacen aquí, pero todo se cocina en la misma cocina. Si tienes alergias, llama al (408) 555-0142 para que el cocinero te diga qué lleva tu pedido.' },
    { k: ['order', 'pickup', 'online', 'ahead', 'pedido', 'pedir', 'llevar'],
      a: 'You can order pickup on the [menu page](menu.html#order): tap + on anything, then Place order. Most orders are ready in about 15 minutes.',
      a_es: 'Puedes pedir para llevar en la página del [menú](menu.html#order): toca + en lo que quieras y luego Hacer pedido. Casi siempre está listo en unos 15 minutos.' },
    { k: ['delivery', 'deliver', 'doordash', 'uber', 'domicilio', 'entrega'],
      a: 'Ordering pickup here is cheapest for you and for us. We also deliver within 3 miles on orders over $25.',
      a_es: 'Pedir para llevar aquí es lo más barato para ti y para nosotros. También entregamos a 3 millas en pedidos de más de $25.' },
    { k: ['catering', 'party', 'event', 'people', 'guests', 'taco bar', 'banquete', 'fiesta', 'personas', 'evento'],
      a: 'Our taco bar starts at $14 a person for 20 or more guests, with two meats, rice, beans, salsas and handmade tortillas. Send the date and headcount on the [catering page](catering.html) and we reply within a day.',
      a_es: 'Nuestra taquiza empieza en $14 por persona para 20 o más, con dos carnes, arroz, frijoles, salsas y tortillas hechas a mano. Manda la fecha y el número de personas en [Banquetes](catering.html).' },
    { k: ['parking', 'park', 'where', 'address', 'located', 'location', 'estacionamiento', 'direccion', 'donde'],
      a: "We're at 123 Main Street, with free parking behind the building. Directions are on the [Visit page](visit.html).",
      a_es: 'Estamos en 123 Main Street, con estacionamiento gratis atrás del local. Las indicaciones están en [Visítanos](visit.html).' },
    { k: ['spicy', 'hot', 'mild', 'salsa', 'picante', 'pica'],
      a: 'The salsa bar has four salsas, from mild pico de gallo to our habanero salsa. Menu items with a chili are spicy as served.',
      a_es: 'La barra tiene cuatro salsas, desde pico de gallo suave hasta nuestra salsa de habanero. Los platillos con chile ya vienen picantes.' },
    { k: ['price', 'cost', 'cheap', 'expensive', 'how much', 'precio', 'cuesta', 'cuanto'],
      a: 'Tacos are $3.50 to $4.25, burritos $11 to $14 and plates $14 to $16.50. All prices are on the [menu](menu.html).',
      a_es: 'Tacos de $3.50 a $4.25, burritos de $11 a $14 y platos de $14 a $16.50. Todos los precios están en el [menú](menu.html).' },
    { k: ['card', 'cash', 'pay', 'apple pay', 'tarjeta', 'efectivo', 'pagar'],
      a: 'We take cash, all major cards, Apple Pay and Google Pay.',
      a_es: 'Aceptamos efectivo, tarjetas, Apple Pay y Google Pay.' },
    { k: ['hello', 'hi', 'hey', 'hola', 'buenas'],
      a: 'Hey there! Ask me about the menu, hours, pickup or catering.',
      a_es: '¡Hola! Pregúntame sobre el menú, el horario, pedidos o banquetes.' }
  ]
};

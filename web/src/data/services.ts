export const serviceGroups = [
  { id: 'prepare', title: 'Before you arrive', description: 'Get your apps, payments and first day sorted.' },
  { id: 'support', title: 'While you’re here', description: 'Ask a local for help remotely or in person.' },
  { id: 'explore', title: 'Explore Chongqing', description: 'Compare sights, bookable itineraries and private guides.' },
  { id: 'logistics', title: 'Cars, transfers & hotels', description: 'Get a quote based on your route, dates and group.' },
] as const;

interface Service {
  slug: string;
  group: (typeof serviceGroups)[number]['id'];
  name: string;
  price: string;
  intro: string;
  prompt: string;
  action: string;
  details: string[];
  partner?: boolean;
  cover?: string;
}

export const services: Service[] = [
  {
    slug: '72-hour-guide', group: 'prepare', name: '72-Hour Chongqing Survival & Scam-Avoidance Guide',
    price: 'US$1.99', cover: 'guide',
    intro: 'An illustrated English PDF on getting connected, paying, getting around and avoiding common tourist traps in your first 72 hours.',
    prompt: 'Tell us if you have a question about the digital guide.', action: 'Request the US$1.99 guide',
    details: ['Downloadable English PDF. Save it to your phone before you fly.', 'List price US$9.90. Current CQ Buddy price US$1.99.', 'We confirm the payment and delivery options by email.'],
  },
  {
    slug: 'free-consultation', group: 'prepare', name: 'Free Pre-Trip Consultation',
    price: 'Free', cover: 'free-consultation',
    intro: 'Ask a Chongqing local about your travel plans, from visas and payment apps to family-friendly routes.',
    prompt: 'Which part of planning your trip would you like help with?', action: 'Ask a local for free',
    details: ['Tell us when you’re visiting and share your main questions.', 'Ask about where to stay, getting around, or how to build your first day.'],
  },
  {
    slug: 'concierge', group: 'support', name: 'Local Concierge',
    price: 'US$6.99 / day',
    intro: 'A real local in your pocket for itinerary advice, translations and help arranging the practical details of your trip.',
    prompt: 'Which dates do you need support? Tell us what you’d like help arranging.', action: 'Check concierge availability',
    details: ['Remote support daily from 09:00 to 22:00 China time (UTC+8) on your booked dates.', 'Ask about transportation, scams to avoid, local food and itinerary changes.', 'Get help arranging rides, restaurant reservations, transfers, attraction tickets or hotels. Transport, meals, tickets and other third-party costs are paid by you.'],
  },
  {
    slug: 'on-site-assistance', group: 'support', name: 'Emergency On-Site Assistance',
    price: 'US$30 / hour', cover: 'on-site-assistance',
    intro: 'Request in-person interpretation and practical help in Chongqing with medical visits, police reports, disputes or other urgent situations.',
    prompt: 'Share your location, preferred language and a short description. Please leave out medical records or ID numbers.', action: 'Ask about on-site availability',
    details: ['Availability and estimated arrival time must be confirmed. Rates and any additional charges are confirmed before dispatch.', 'Our team can interpret and help you communicate with the people handling your situation.'],
  },
  {
    slug: 'attractions', group: 'explore', name: 'Attractions & Tickets',
    price: 'Price on request', cover: 'attractions',
    intro: 'Compare the popular sights and quieter alternatives. Ask for a single ticket or a small ticket bundle.',
    prompt: 'Which attractions, date and number of tickets? Tell us whether you want single tickets or a bundle.', action: 'Request ticket options',
    details: ['Tell us which attractions you want to visit and your travel dates.', 'We confirm availability, entry requirements, total price and cancellation rules in writing before purchase.'],
  },
  {
    slug: 'chongqing-city-one-day', group: 'explore', name: 'Chongqing City in One Day',
    price: 'Package quote', cover: 'tours', partner: true,
    intro: 'See Ciqikou, the Liziba train, the Yangtze River Cableway, Jiefangbei and Hongyadong after dark.',
    prompt: 'Share your date, group size, hotel area and any walking or language needs.', action: 'Request a one-day package quote',
    details: ['Ask for one written quote showing transport, guiding, tickets, meals and any overnight arrangements.', 'The city itinerary includes stairs and time on foot. Share any mobility or stroller needs when you inquire.'],
  },
  {
    slug: 'chongqing-wulong-two-days', group: 'explore', name: 'Chongqing & Wulong in Two Days',
    price: 'Package quote', cover: 'tours', partner: true,
    intro: 'See the city highlights on day one, then visit Wulong’s Three Natural Bridges and Fairy Mountain.',
    prompt: 'Share your dates, group size and room needs. Tell us if anyone would prefer fewer steps.', action: 'Request a two-day package quote',
    details: ['Ask for one written quote covering both days and specifying hotel, meals, tickets, transport and guiding.', 'The Wulong day involves road travel and steps. The operator confirms pacing and timing for your group.'],
  },
  {
    slug: 'professional-guide', group: 'explore', name: 'Professional Local Guide',
    price: 'Price on request', cover: 'professional-guide', partner: true,
    intro: 'Request a guide for your route, interests and preferred language.',
    prompt: 'Share your preferred language, sights, dates, number of hours and group size.', action: 'Request a guide quote',
    details: ['The partner confirms your guide’s language and availability for your dates.', 'Pricing depends on your route, attractions and the service you need.'],
  },
  {
    slug: 'private-car', group: 'logistics', name: 'Private Car with Driver',
    price: 'Quote by vehicle & time', partner: true,
    intro: 'Choose your own stops and schedule. A partner provides the vehicle and driver.',
    prompt: 'Share your start and end points, stops, hours, number of travellers and luggage or child-seat needs.', action: 'Request a car quote',
    details: ['Vehicle type and hours determine the price.', 'Get vehicle capacity, pickup locations, waiting time, tolls, parking and any overtime fees confirmed in writing.'],
  },
  {
    slug: 'airport-transfers', group: 'logistics', name: 'Chongqing Airport Transfers',
    price: 'From CNY 300', partner: true,
    intro: 'Airport pickup or drop-off in a 6–12-seat business vehicle.',
    prompt: 'Pickup or drop-off? Include the airport, hotel area, date, flight time and group and luggage size.', action: 'Check your transfer price',
    details: ['Starting price applies to a 6–12-seat vehicle. Tell us about luggage and child seats so the partner can match your group to a vehicle.', 'Your written quote confirms the vehicle, exact pickup and destination, waiting terms and total price.'],
  },
  {
    slug: 'hotels', group: 'logistics', name: 'Chongqing City-Centre Hotels',
    price: 'From CNY 280', partner: true,
    intro: 'Ask for city-centre hotel options, from comfortable 4-diamond stays to more upscale 5-diamond stays.',
    prompt: 'Share check-in and check-out dates, number of rooms and guests, preferred area and hotel tier.', action: 'Request hotel options',
    details: ['4-diamond city-centre hotels from CNY 280. 5-diamond city-centre hotels from CNY 380.', 'Diamond categories follow the supplier’s listing. The quote confirms the property, room type, price basis, taxes and cancellation terms.'],
  },
];

export const legacyRequests = [
  { slug: 'first-night', name: 'First Night in Chongqing' },
  { slug: 'first-night-family', name: 'First Night — Family Pace' },
  { slug: 'private', name: 'Private Day with a Local' },
  { slug: 'non-spicy-food-tour', name: 'Non-Spicy Food Walk' },
];

export const itineraryDays = [
  {
    title: 'Chongqing city highlights',
    stops: [
      ['Morning', 'Ciqikou Ancient Town', 'Walk stone-paved lanes by the Jialing River, browse local snack stalls and pass traditional teahouses.'],
      ['Morning', 'Liziba Viewing Platform', 'Watch the Line 2 train pass through a building from the designated viewing area.'],
      ['Afternoon', 'Yangtze River Cableway', 'Cross the river for a view of the city from above.'],
      ['Afternoon', 'Jiefangbei', 'See the central monument and explore the surrounding pedestrian streets.'],
      ['Evening', 'Hongyadong', 'See the hillside buildings and riverside lights after dark.'],
    ],
  },
  {
    title: 'Wulong karst and mountain landscapes',
    stops: [
      ['Morning', 'Three Natural Bridges', 'Travel out to Wulong, then walk through the limestone valley to see the natural arches and Tianfu Post House.'],
      ['Afternoon', 'Fairy Mountain', 'See highland meadows and forest before returning to central Chongqing.'],
    ],
  },
];

export const attractions = [
  ['Ciqikou Ancient Town', 'Popular sight', 'Stone alleys, teahouses and street snacks.', 'Busy main lanes and uneven paving.'],
  ['Liziba', 'Popular sight', 'See a train travel through a building from the viewing area.', 'Expect crowding near photo spots.'],
  ['Yangtze River Cableway', 'Popular sight', 'A river crossing with skyline views.', 'Queues and weather can change your plans.'],
  ['Jiefangbei', 'Popular sight', 'Pedestrian streets, the central monument and easy food stops.', 'Busy at peak hours. Save your meeting point in Chinese.'],
  ['Hongyadong', 'Popular sight', 'A layered riverfront view after dark.', 'Confirm street level and meeting point. Steps and queues are common.'],
  ['Three Natural Bridges', 'Day trip', 'Huge karst arches and a dramatic valley walk.', 'Allow time for road travel and stairs.'],
  ['Fairy Mountain', 'Day trip', 'Meadows and forest in the Wulong highlands.', 'Bring a layer and allow for weather changes.'],
  ['Dazu Rock Carvings', 'Day trip', 'Historic rock-cut sculptures for travellers interested in art and history.', 'Check which area your route covers before buying tickets.'],
  ['Shancheng Alley', 'Quieter option', 'Hillside lanes, local shops and river views.', 'Stairs are part of the route.'],
  ['Eling Park', 'Quieter option', 'A hilltop park with a slower pace and city views.', 'Some paths slope. Views depend on visibility.'],
];

function httpsUrl(value: string | undefined) {
  try {
    const url = new URL(value ?? '');
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const guideShops = [
  { label: 'CQ Buddy checkout', href: httpsUrl(import.meta.env.PUBLIC_GUIDE_CHECKOUT_URL) },
  { label: 'TikTok Shop', href: httpsUrl(import.meta.env.PUBLIC_GUIDE_TIKTOK_URL) },
  { label: 'Amazon', href: httpsUrl(import.meta.env.PUBLIC_GUIDE_AMAZON_URL) },
  { label: 'Etsy', href: httpsUrl(import.meta.env.PUBLIC_GUIDE_ETSY_URL) },
];

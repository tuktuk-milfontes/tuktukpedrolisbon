import type { Content } from "./pt";

/**
 * English content.
 * Translated from the Portuguese source (pt.ts), which remains the type reference.
 * Tone: premium, calm, trustworthy, editorial. No exclamation marks, no emojis.
 */

export const en: Content = {
  langName: "English",
  langShort: "EN",
  htmlLang: "en",

  nav: {
    home: "Home",
    about: "About us",
    tours: "Tours",
    fleet: "Fleet",
    gallery: "Gallery",
    reviews: "Reviews",
    booking: "Booking",
    contact: "Contact",
    bookNow: "Book now",
    menu: "Menu",
    close: "Close",
    language: "Language",
  },

  common: {
    bookNow: "Book now",
    bookTour: "Book a Private Tour",
    discoverTours: "Discover the Tours",
    discover: "Discover this tour",
    readMore: "Learn more",
    backHome: "Back to home",
    skipToContent: "Skip to content",
    whatsapp: "Talk to Pedro on WhatsApp",
    phone: "Phone",
    email: "Email",
    address: "Meeting point",
    hours: "Opening hours",
    hoursValue: "Every day, 08:00 – 18:00",
    from: "from",
    duration: "Duration",
    capacity: "Capacity",
    languages: "Languages",
    price: "Price",
    seeOnMap: "See location on the map",
    placeholderPhoto: "Placeholder image",
    allLanguages: "Portuguese, English, Spanish and French",
  },

  labels: {
    landing: "Lisbon Premium Private Tours",
    certifiedGuide: "Certified local guide",
    privateTours: "Private tours",
    electricTukTuk: "Electric tuk-tuk",
    upToSix: "Up to 6 passengers",
    rnaat: "RNAAT 67/2026",
    reviewsNote: "Data provided by the operator",
    googleReviews: "See reviews on Google",
  },

  badges: [
    "Certified local guide",
    "RNAAT 67/2026",
    "Private tours",
    "Electric tuk-tuk",
    "Up to 6 passengers",
  ],

  seo: {
    home: {
      title: "Tuk Tuk Lisbon | Private Tours with a Certified Local Guide",
      description:
        "Private tuk-tuk tours in Lisbon with Pedro, a certified local guide (RNAAT 67/2026). Alfama, Mouraria and Graça from 150 €, up to six passengers, electric tuk-tuk.",
    },
    about: {
      title: "About Us | Pedro Azevedo Lemos, Local Guide in Lisbon",
      description:
        "Meet Pedro Azevedo Lemos, a certified local guide in Lisbon. The story, philosophy and certification behind Tuktukpedrolisbon.",
    },
    tours: {
      title: "Tuk Tuk Tours in Lisbon | Alfama, Mouraria and Graça",
      description:
        "Private tuk-tuk tours in Lisbon: Alfama, Mouraria and Graça, bespoke experiences and special experiences on request. Book with Pedro.",
    },
    tourAlfama: {
      title: "Alfama, Mouraria and Graça Tour | Private Tuk Tuk 1h30",
      description:
        "Private tuk-tuk tour through Alfama, Mouraria and Graça, with viewpoints and photo stops. 1h30, 150 €, up to six passengers, certified guide.",
    },
    tourCustom: {
      title: "Bespoke Tours in Lisbon | Private Tuk Tuk",
      description:
        "Design your own private tuk-tuk tour in Lisbon: duration, places, language and date of your choice. Request a bespoke experience with Pedro.",
    },
    tourSpecial: {
      title: "Special Experiences | Private Tuk Tuk in Lisbon",
      description:
        "Romantic, culinary and event experiences, and services for hotels, agencies and cruise passengers. Private tuk-tuk in Lisbon, on request.",
    },
    fleet: {
      title: "Our Fleet | TukTuk Factory Limo Electric",
      description:
        "Fully electric TukTuk Factory Limo, up to six passengers, protected from rain and wind, with quarterly servicing. Comfort for exploring Lisbon.",
    },
    gallery: {
      title: "Gallery | Historic Lisbon and Tuk-Tuk Tours",
      description:
        "Photographs of the tuk-tuk, guide Pedro, Alfama, Mouraria, Graça and Lisbon's viewpoints. See the experience before you book.",
    },
    reviews: {
      title: "Reviews | Tuktukpedrolisbon Lisbon",
      description:
        "Customer reviews for Tuktukpedrolisbon in Lisbon. Rating provided by the operator and a direct link to the original reviews on Google.",
    },
    booking: {
      title: "Booking | Private Tuk-Tuk Tour Request in Lisbon",
      description:
        "Request your private tuk-tuk tour in Lisbon. Tell us your date, time, passengers and language. Pedro confirms availability and payment.",
    },
    contact: {
      title: "Contact | Tuktukpedrolisbon, Rua do Comércio 39",
      description:
        "Contact Tuktukpedrolisbon: phone, WhatsApp, email and Instagram. Meeting point at Rua do Comércio, 39, 1100-150 Lisbon.",
    },
    terms: {
      title: "Terms and Conditions | Tuktukpedrolisbon",
      description:
        "Booking terms and conditions for private tuk-tuk tours in Lisbon: advance notice, cancellations, bad weather and payments.",
    },
    privacy: {
      title: "Privacy Policy | Tuktukpedrolisbon",
      description:
        "How Tuktukpedrolisbon collects, uses and protects the personal data of customers who request bookings and make contact.",
    },
    cookies: {
      title: "Cookie Policy | Tuktukpedrolisbon",
      description:
        "Which cookies the Tuktukpedrolisbon website uses and how you can manage your consent at any time.",
    },
  },

  home: {
    hero: {
      kicker: "Tuktukpedrolisbon · Lisbon",
      title: "Lisbon Premium Private Tours",
      subtitle: "Discover Lisbon through the eyes of a certified local guide.",
      subtitleAlt: "Discover and feel Lisbon through the eyes of a certified local guide.",
      imageAlt: "View over the rooftops of Alfama and the Tagus river, in Lisbon",
      scrollHint: "Explore",
    },
    marquee: ["Alfama", "Mouraria", "Graça", "Viewpoints", "Private tours", "Certified local guide"],
    experience: {
      kicker: "The experience",
      title: "Lisbon at your own pace.",
      body: [
        "Narrow streets, hills, views over the Tagus and stories only those who live the city know how to tell. Aboard an electric tuk-tuk, sheltered from the rain and wind, you discover the historic neighbourhoods in comfort, unhurried and without groups.",
        "Every tour is private: just you, your party and a certified local guide. The route adapts to your pace, your stops and whatever interests you most.",
      ],
      points: [
        { title: "Private", text: "The tuk-tuk is yours alone, for up to six passengers." },
        { title: "Comfortable", text: "An electric vehicle with protection from rain and wind." },
        { title: "Personal", text: "A guide who knows the city and adapts the route to you." },
      ],
      imageAlt: "Lisbon viewpoint at dusk with the city rooftops",
    },
    featured: {
      kicker: "Featured tour",
      title: "Alfama, Mouraria & Graça",
      body: "The old heart of Lisbon: three historic neighbourhoods, viewpoints and photo stops on a private tour led by Pedro.",
      price: "150",
      currency: "€",
      priceNote: "total price for the private tour",
      facts: [
        { term: "Duration", value: "1h30" },
        { term: "Capacity", value: "Up to 6 passengers" },
        { term: "Languages", value: "Portuguese, English, Spanish and French" },
        { term: "Departure and return", value: "Rua do Comércio, 39, Lisbon" },
      ],
      imageAlt: "Alfama, Mouraria and Graça — historic neighbourhoods of Lisbon",
    },
    why: {
      kicker: "Why choose",
      title: "Why choose Tuktukpedrolisbon?",
      items: [
        {
          title: "Private, tailor-made tours",
          text: "The route is planned with you. No groups, no rigid schedules, no rush.",
        },
        {
          title: "Certified local guide",
          text: "Pedro Azevedo Lemos, with professional tourism certification and RNAAT 67/2026.",
        },
        {
          title: "A comfortable electric vehicle",
          text: "An electric TukTuk Factory Limo, protected from rain and wind and serviced quarterly.",
        },
        {
          title: "An authentic Lisbon experience",
          text: "Historic neighbourhoods, viewpoints and stories told by someone who lives the city.",
        },
      ],
    },
    guide: {
      kicker: "Meet your guide",
      title: "Pedro Azevedo Lemos",
      body: [
        "Hello, I'm Pedro. A certified local guide, I show Lisbon the way I live it: calmly, warmly and with attention to every detail. I speak Portuguese, English, Spanish and French — choose your language and I'll take care of the rest.",
        "I grew up in this city and know its streets, its viewpoints and the stories that never make it into the guidebooks. My aim is simple: that you leave the tour feeling you have truly met Lisbon.",
      ],
      langsLabel: "Languages",
      imageAlt: "Pedro Azevedo Lemos, certified local guide in Lisbon",
      cta: "Meet Pedro",
    },
    reviews: {
      kicker: "Reviews",
      title: "Trusted by those who have travelled with us.",
      body: "The quality of a private tour is measured by the experience of those who live it. These are the reviews published on the Tuktukpedrolisbon Google profile.",
      note: "Rating and review count provided by the operator, based on the Google Business Profile. See the original reviews at source.",
      cta: "See reviews on Google",
    },
    gallery: {
      kicker: "Gallery",
      title: "Moments of Lisbon",
      body: "The tuk-tuk, the guide, the historic neighbourhoods and the viewpoints. A glimpse of what you will find along the way.",
      cta: "View full gallery",
    },
    finalCta: {
      title: "Ready to discover the real Lisbon?",
      body: "Book your private tour with Pedro and discover the city through the eyes of a certified local guide.",
      cta: "Book Your Private Tour",
      secondary: "Chat on WhatsApp",
    },
  },

  about: {
    hero: {
      kicker: "About us",
      title: "Lisbon is not just a city to visit. It is a city to feel.",
      intro:
        "Tuktukpedrolisbon began with a simple idea: to show Lisbon as it is lived, not merely as it is visited.",
      imageAlt: "Historic Lisbon street with the yellow tram",
    },
    story: {
      title: "Pedro and the city",
      body: [
        "Pedro Azevedo Lemos grew up in Lisbon and spent years crossing the city on foot, by tram and across its hills. What began as a habit became knowledge: the streets that climb to the viewpoints, the hours when the light is best, the places where stories are best told.",
        "Then came professional tourism certification and, with it, the wish to turn that knowledge into private experiences. Today he drives an electric TukTuk Factory Limo and welcomes visitors from around the world — in Portuguese, English, Spanish and French.",
        "The philosophy has stayed the same since day one: few tours a day, full attention to each group and the freedom to change the route when something sparks more interest.",
      ],
    },
    certification: {
      title: "Certification and business identification",
      body: "The activity is carried out by a certified professional, with legal identification of the operator. These details appear in the footer of every page and are available for consultation.",
      items: [
        { term: "Operator", value: "Pedro Azevedo Lemos" },
        { term: "RNAAT", value: "67/2026" },
        { term: "Certification", value: "Professional Tourism Certification" },
        { term: "Fleet", value: "1 vehicle — electric TukTuk Factory Limo" },
        { term: "Hours", value: "Every day, 08:00 – 18:00" },
      ],
    },
    values: {
      title: "What we value",
      items: [
        { title: "Exclusivity", text: "Private tours, with no groups and no sharing with other visitors." },
        { title: "Trust", text: "A certified professional and a properly identified business." },
        { title: "Authenticity", text: "Local knowledge and closeness to the real city." },
        { title: "Comfort", text: "An electric vehicle with protection from rain and wind." },
        { title: "Flexibility", text: "Experiences adapted to each group's preferences." },
      ],
    },
    cta: {
      title: "Shall we discover Lisbon together?",
      body: "See the available tours or book your private tour directly.",
      cta: "View tours",
    },
  },

  tours: {
    index: {
      kicker: "Tours and experiences",
      title: "Three ways to discover Lisbon.",
      intro:
        "A classic tour of the historic neighbourhoods, an experience designed by you or a special service on request. All private, all with a certified local guide.",
      cardCta: "View details",
      fromLabel: "From",
      onRequest: "On request",
    },
    alfama: {
      kicker: "Tour 1",
      title: "Alfama, Mouraria & Graça",
      intro:
        "The old heart of Lisbon in 1h30: the oldest neighbourhoods, viewpoints over the Tagus and photo stops, in a private tuk-tuk driven by Pedro.",
      price: "150",
      currency: "€",
      priceNote:
        "Total price for the private tour. Confirmed at the time of the booking request, before any payment.",
      overview: {
        title: "What you will feel",
        body: [
          "Alfama is the oldest neighbourhood in the city: narrow streets, laundry hanging out, fado drifting from the windows. Mouraria, right beside it, is where Lisbon mixes origins and accents. Graça climbs up to the viewpoints, where the city is seen from above and the Tagus appears in the distance.",
          "The route follows your pace. There is time to stop, take photographs, ask a question or simply stand and look. Pedro adapts the stops to whatever interests you most.",
        ],
      },
      itinerary: {
        title: "Route",
        stops: [
          { name: "Alfama", text: "The oldest neighbourhood in Lisbon, between the cathedral and the river." },
          { name: "Mouraria", text: "Streets of Moorish origin, today the city's most multicultural neighbourhood." },
          { name: "Graça", text: "Hills, viewpoints and views over the castle and the Tagus." },
          { name: "Viewpoints", text: "Photo stops at the high points of the city." },
        ],
        note: "The exact itinerary is agreed at the start of the tour and may vary with traffic, weather and the group's preferences.",
      },
      included: {
        title: "Included",
        items: [
          "A guided visit with a certified local guide.",
          "A private tuk-tuk tour, up to six passengers.",
          "Photo stops at the viewpoints.",
          "Fuel and vehicle insurance.",
        ],
      },
      notIncluded: {
        title: "Not included",
        items: ["Personal expenses.", "Admission to monuments or museums.", "Purchases in cafés and restaurants."],
      },
      facts: [
        { term: "Duration", value: "1h30" },
        { term: "Price", value: "150 €" },
        { term: "Capacity", value: "Up to 6 passengers" },
        { term: "Languages", value: "Portuguese, English, Spanish and French" },
        { term: "Departure", value: "Rua do Comércio, 39, Lisbon" },
        { term: "Availability", value: "Every day, 08:00 – 18:00" },
      ],
      cta: "Book this tour",
      imageAlt: "Rooftops and dome of the National Pantheon seen from Alfama",
    },
    custom: {
      kicker: "Tour 2",
      title: "Bespoke tours",
      intro:
        "If you have your own idea of Lisbon, we build the tour to suit you. Duration, places, pace and language defined by you.",
      points: [
        { title: "Duration of your choice", text: "From one hour to a full day, depending on what you want to see." },
        { title: "Places of your choice", text: "Historic neighbourhoods, viewpoints, museums or spots off the beaten track." },
        { title: "Private group", text: "Up to six passengers, with the tuk-tuk just for your group." },
      ],
      formTitle: "Request a bespoke experience",
      formIntro:
        "Fill in the fields below. Pedro replies with a suggested route, availability and price.",
      cta: "Request a bespoke experience",
      imageAlt: "Panoramic view over the historic neighbourhoods of Lisbon",
    },
    special: {
      kicker: "Tour 3",
      title: "Special experiences",
      intro:
        "Additional services prepared to measure, available on request. Each request is reviewed individually with Pedro.",
      items: [
        { title: "Romantic experiences", text: "Tours for two at dusk, with a route designed for the occasion." },
        { title: "Culinary experiences", text: "The tour combined with stops to taste the flavours of Lisbon." },
        { title: "Special events", text: "Birthdays, proposals and occasions that deserve a route of their own." },
        { title: "Hotels and agencies", text: "A service for partners, with schedules and terms agreed case by case." },
        { title: "Cruise passengers", text: "Tours tailored to the ship's schedule and the time you have ashore." },
      ],
      note: "Prices and terms for special experiences are shown only after consultation. No price is given in advance without the operator's confirmation.",
      cta: "Check availability",
      imageAlt: "Lisbon viewpoint at sunset",
    },
  },

  fleet: {
    hero: {
      kicker: "Our fleet",
      title: "One TukTuk Factory Limo, 100% electric.",
      intro:
        "A single vehicle, carefully maintained and built for the comfort of six passengers. This is how we travel the hills of Lisbon.",
      imageAlt: "Electric TukTuk Factory Limo in Lisbon",
    },
    specs: {
      title: "Specifications",
      items: [
        { term: "Model", value: "TukTuk Factory Limo" },
        { term: "Powertrain", value: "Electric" },
        { term: "Maximum capacity", value: "6 passengers" },
        { term: "Protection", value: "Rain and wind" },
        { term: "Maintenance", value: "Quarterly servicing" },
        { term: "Quantity", value: "1 vehicle" },
      ],
    },
    comfort: {
      kicker: "Comfort",
      title: "Designed for the streets of Lisbon.",
      body: [
        "Alfama's streets are narrow, Graça's hills are steep and the wind by the Tagus makes itself felt. The TukTuk Factory Limo solves this: it goes where a bus cannot and shelters you from the weather without boxing the group in.",
        "Electric power makes the route silent and free of local emissions — you can hear the city and the stories at the same time.",
      ],
      items: [
        { title: "Silent", text: "Electric motor, with no combustion engine noise." },
        { title: "Sheltered", text: "Roof and sides against rain and wind." },
        { title: "Up close", text: "Goes down narrow streets where larger vehicles cannot." },
      ],
      imageAlt: "Interior of the TukTuk Factory Limo, with seating for six passengers",
    },
    maintenance: {
      title: "Maintenance and safety",
      body: "The vehicle is serviced quarterly and checked regularly before every tour. No safety or accessibility certifications are presented beyond those documented by the manufacturer.",
      note: "Information on technical specifications and certifications is subject to documentary confirmation.",
    },
    cta: {
      title: "Would you like to see the tuk-tuk for yourself?",
      body: "Book a tour and see the vehicle at the meeting point, at Rua do Comércio, 39.",
      cta: "Book a tour",
    },
  },

  gallery: {
    hero: {
      kicker: "Gallery",
      title: "The experience, in images.",
      intro:
        "The tuk-tuk, the guide, the historic neighbourhoods and the viewpoints. Every photograph has a description for screen readers and search engines.",
    },
    categories: [
      {
        id: "tuktuk",
        label: "Our tuk-tuk",
        items: [
          { alt: "Electric TukTuk Factory Limo parked in Lisbon", kind: "wide" },
          { alt: "Detail of the front of the electric tuk-tuk", kind: "tall" },
        ],
      },
      {
        id: "guide",
        label: "Our guide",
        items: [
          { alt: "Pedro Azevedo Lemos, certified local guide", kind: "tall" },
          { alt: "Pedro driving the tuk-tuk along a Lisbon street", kind: "wide" },
        ],
      },
      {
        id: "lisbon",
        label: "Historic Lisbon",
        items: [
          { alt: "Rooftops of Alfama and the dome of the National Pantheon", kind: "wide" },
          { alt: "Narrow street in Mouraria with laundry hanging out", kind: "tall" },
          { alt: "Yellow tram on a historic Lisbon street", kind: "wide" },
        ],
      },
      {
        id: "views",
        label: "Viewpoints",
        items: [
          { alt: "Graça viewpoint over São Jorge Castle", kind: "wide" },
          { alt: "Sunset over the Tagus seen from a viewpoint", kind: "wide" },
        ],
      },
      {
        id: "guests",
        label: "Experiences and passengers",
        items: [
          { alt: "Passengers in the tuk-tuk during a private tour", kind: "wide" },
          { alt: "Group taking photographs at a Lisbon viewpoint", kind: "tall" },
        ],
      },
    ],
    videoTitle: "Videos",
    videoBody: "A space reserved for promotional videos of the tuk-tuk and the tours.",
    note: "Placeholder images. They will be replaced by real photographs of the tuk-tuk, Pedro and the tours.",
    cta: "Book a tour",
  },

  reviews: {
    hero: {
      kicker: "Reviews",
      title: "What those who have travelled say.",
      intro:
        "Tuktukpedrolisbon gathers reviews on its Google Business Profile. The details below are provided by the operator and link directly to the original source.",
    },
    panel: {
      ratingLabel: "Rating provided",
      countLabel: "Reviews provided",
      platformLabel: "Platform",
      platformValue: "Google Business Profile",
      cta: "View original reviews",
    },
    policy: {
      title: "Transparency in reviews",
      body: [
        "We do not publish invented testimonials or reproduce reviews without permission. The rating shown is the one provided by the operator, based on the Google profile, and is not an automatic real-time integration.",
        "If you wish to read or verify the reviews, use the direct link to the official profile. Where an authorised integration with the platform exists, this page will be updated with verified data.",
      ],
    },
    cta: {
      title: "Would you like to be part of the next reviews?",
      body: "Book your private tour and share your experience.",
      cta: "Book a tour",
    },
  },

  booking: {
    hero: {
      kicker: "Booking",
      title: "Request your private tour.",
      intro:
        "Complete the request and Pedro replies with availability and payment instructions. The request is not an automatic booking confirmation.",
    },
    form: {
      title: "Booking request",
      intro: "It takes less than two minutes. Fields marked * are required.",
      successTitle: "Request prepared",
      successBody:
        "We have opened WhatsApp with a summary of your request to send to Pedro. If the window does not open, use the buttons below to send it by WhatsApp or email.",
      submit: "Send booking request",
      sending: "Preparing your request…",
      orWrite: "Or contact us directly",
    },
    conditions: {
      title: "Booking conditions",
      items: [
        { title: "Advance notice", text: "We recommend requesting at least 48 hours in advance." },
        {
          title: "Cancellation",
          text: "Full refund up to 48 hours before the tour. After that point, the amount is non-refundable.",
        },
        {
          title: "Bad weather",
          text: "In extreme weather the tour may be cancelled, with a proposal to change the date.",
        },
        { title: "Payment", text: "Advance payment of the full amount, after availability is confirmed." },
      ],
    },
    payment: {
      title: "Accepted payment methods",
      items: ["Cash", "MB WAY", "Multibanco, Visa and Mastercard cards", "Stripe payment link"],
      note: "Payment is arranged directly with Pedro after availability is confirmed.",
    },
    children: {
      title: "Children",
      body: "Special conditions apply to children aged 3 to 10. The applicable price or discount will be confirmed at the time of the booking request.",
    },
    images: "Tour images will be added before publication.",
  },

  contact: {
    hero: {
      kicker: "Contact",
      title: "Let's talk today.",
      intro:
        "Phone, WhatsApp, email or Instagram. For bookings, the booking form is the fastest route.",
    },
    cards: {
      phoneTitle: "Phone",
      whatsappTitle: "WhatsApp",
      whatsappText: "Usual reply within a few hours, during operating hours.",
      emailTitle: "Email",
      instagramTitle: "Instagram",
      addressTitle: "Meeting point",
      hoursTitle: "Operating hours",
    },
    map: {
      title: "Where to find us",
      body: "The meeting point is at Rua do Comércio, 39, next to Terreiro do Paço. Please arrive a few minutes before the agreed time.",
      cta: "View location on the map",
    },
    form: {
      title: "Send a message",
      intro: "For booking requests, please use the booking form.",
      submit: "Send message",
      successTitle: "Message prepared",
      successBody: "We have opened WhatsApp with your message. If the window does not open, use the buttons below.",
    },
    cta: {
      title: "Prefer to book directly?",
      body: "The booking form gathers all the details Pedro needs.",
      cta: "Go to booking",
    },
  },

  forms: {
    fields: {
      tour: "Tour",
      tourPlaceholder: "Select a tour",
      date: "Preferred date",
      time: "Preferred time",
      passengers: "Number of passengers",
      language: "Preferred language",
      name: "Name",
      email: "Email",
      phone: "Phone",
      pickup: "Would you like hotel pickup?",
      pickupPlaceholder: "Select an option",
      pickupYes: "Yes",
      pickupNo: "No",
      pickupLocation: "Pickup location",
      pickupLocationHint: "Give the hotel or address, where applicable.",
      notes: "Additional notes",
      notesPlaceholder: "Preferences, occasion, reduced mobility, children…",
      duration: "Preferred duration",
      places: "Places you would like to see",
      message: "Message",
      messagePlaceholder: "How can we help?",
      subject: "Subject",
    },
    validation: {
      required: "This field is required.",
      name: "Please enter your name (at least 2 characters).",
      email: "Please enter a valid email address.",
      phone: "Please enter a valid phone number (at least 9 digits).",
      date: "Please enter a valid date.",
      datePast: "The date must be today or later.",
      time: "Please enter a time between 08:00 and 18:00.",
      passengers: "Please enter between 1 and 6 passengers.",
      tour: "Please select a tour.",
      pickupLocation: "Please enter the pickup location.",
      message: "Please write a message of at least 10 characters.",
      spam: "We could not validate the form. Please try again.",
    },
    options: {
      languages: ["Portuguese", "English", "Spanish", "French"],
      tours: [
        { value: "alfama", label: "Alfama, Mouraria & Graça — 1h30 · 150 €" },
        { value: "custom", label: "Bespoke tour — on request" },
        { value: "special", label: "Special experience — on request" },
      ],
    },
    whatsapp: {
      bookingHeader: "New booking request — Tuktukpedrolisbon",
      customHeader: "New bespoke experience request — Tuktukpedrolisbon",
      contactHeader: "New website message — Tuktukpedrolisbon",
      fallbackWhatsapp: "Send via WhatsApp",
      fallbackEmail: "Send via email",
    },
  },

  footer: {
    tagline: "Private tuk-tuk tours in Lisbon with a certified local guide.",
    navTitle: "Navigation",
    legalTitle: "Legal information",
    contactTitle: "Contact",
    socialTitle: "Social media",
    legal: {
      terms: "Terms and Conditions",
      privacy: "Privacy Policy",
      cookies: "Cookie Policy",
      complaints: "Electronic Complaints Book",
      complaintsUrl: "https://www.livroreclamacoes.pt/",
    },
    rights: "All rights reserved.",
    note: "Professional Tourism Certification.",
  },

  cookies: {
    title: "We use cookies",
    body: "We only use cookies necessary for the site to function. With your consent, we may also use analytics cookies to improve the experience.",
    accept: "Accept",
    reject: "Decline",
    more: "Learn more",
    link: "Cookie Policy",
  },

  legal: {
    updated: "Last updated",
    reviewNote:
      "Base text, subject to legal review and confirmation by the operator before final publication.",
    terms: {
      kicker: "Legal information",
      title: "Terms and Conditions",
      sections: [
        {
          heading: "1. Operator identification",
          paragraphs: [
            "This website is operated by Tuktukpedrolisbon — Lisbon Premium Private Tours, with Pedro Azevedo Lemos as the responsible person, RNAAT 67/2026, meeting point at Rua do Comércio, 39, 1100-150 Lisbon.",
          ],
        },
        {
          heading: "2. Purpose",
          paragraphs: [
            "Tuktukpedrolisbon provides private tuk-tuk tours in Lisbon with a certified local guide, under the conditions described on the tour pages and at the time of the booking request.",
          ],
        },
        {
          heading: "3. Booking requests",
          paragraphs: [
            "Submitting the form constitutes a booking request, not an automatic confirmation. The booking is considered confirmed only after the operator replies, indicating availability and payment instructions.",
          ],
        },
        {
          heading: "4. Prices and payments",
          paragraphs: [
            "Prices are shown in euros. Payment is made in advance, after availability is confirmed, and may be made in cash, by MB WAY, Multibanco, Visa or Mastercard, or via a Stripe payment link.",
          ],
        },
        {
          heading: "5. Cancellations and changes",
          paragraphs: [
            "We recommend booking at least 48 hours in advance. Cancellation with a full refund is possible up to 48 hours before the tour. After that point, the amount is non-refundable.",
            "In extreme weather, the tour may be cancelled by the operator, with a proposal to change the date or a refund of the amount paid.",
          ],
        },
        {
          heading: "6. Children",
          paragraphs: [
            "Special conditions apply to children aged 3 to 10. The applicable price is confirmed at the time of the booking request.",
          ],
        },
        {
          heading: "7. Liability",
          paragraphs: [
            "The operator undertakes to provide the service with due care and to comply with the legislation applicable to tourism activity. The customer undertakes to provide correct information in the request and to follow the safety instructions during the tour.",
          ],
        },
        {
          heading: "8. Complaints",
          paragraphs: [
            "To file a complaint, the customer may use the Electronic Complaints Book, available at livroreclamacoes.pt, or contact the operator directly.",
          ],
        },
      ],
    },
    privacy: {
      kicker: "Legal information",
      title: "Privacy Policy",
      sections: [
        {
          heading: "1. Data controller",
          paragraphs: [
            "The personal data collected through this website is processed by Tuktukpedrolisbon, represented by Pedro Azevedo Lemos, contactable at pedroazevedolemos@gmail.com.",
          ],
        },
        {
          heading: "2. Data collected",
          paragraphs: [
            "We collect only the data needed to respond to booking and contact requests: name, email, phone, preferred date and time, number of passengers, language, pickup location and any notes the customer chooses to share.",
          ],
        },
        {
          heading: "3. Purpose and legal basis",
          paragraphs: [
            "The data is used to respond to the request, confirm availability, manage the booking and comply with legal obligations. Processing is based on the performance of the requested service and on the data subject's consent.",
          ],
        },
        {
          heading: "4. Retention",
          paragraphs: [
            "The data is kept only for the period necessary for the purposes described and for the applicable legal deadlines, after which it is deleted.",
          ],
        },
        {
          heading: "5. Sharing with third parties",
          paragraphs: [
            "The data is not sold or shared for marketing purposes. It may be passed to providers strictly necessary for the performance of the service, such as payment providers, always under guarantees of confidentiality.",
          ],
        },
        {
          heading: "6. Rights of the data subject",
          paragraphs: [
            "The data subject may request access, rectification, erasure, restriction or portability of their data, as well as object to processing, by emailing the address indicated. They may also lodge a complaint with the Portuguese Data Protection Authority (CNPD).",
          ],
        },
      ],
    },
    cookiesPage: {
      kicker: "Legal information",
      title: "Cookie Policy",
      sections: [
        {
          heading: "1. What cookies are",
          paragraphs: [
            "Cookies are small files stored on the visitor's device that allow preferences to be recognised and the browsing experience to be improved.",
          ],
        },
        {
          heading: "2. Cookies used",
          paragraphs: [
            "This website uses cookies strictly necessary for its operation, such as remembering the language and cookie consent. With the visitor's consent, audience measurement cookies may be used.",
          ],
        },
        {
          heading: "3. Managing consent",
          paragraphs: [
            "The visitor may accept or decline non-essential cookies in the notice shown on first visit, and may change their choice at any time through the browser settings.",
          ],
        },
        {
          heading: "4. Third-party cookies",
          paragraphs: [
            "Where embedded content exists, such as maps, those services may set their own cookies, subject to the policies of the respective providers.",
          ],
        },
      ],
    },
  },

  notFound: {
    title: "Page not found",
    body: "The page you are looking for does not exist or has been moved.",
    cta: "Back to home",
  },

  error: {
    title: "The page could not be loaded",
    body: "An unexpected error occurred. Try refreshing the page or returning to the home page.",
    retry: "Try again",
    cta: "Back to home",
  },
};

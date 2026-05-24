export function getLodgingSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Urban Nest",
    description:
      "Boutique hotel and serviced apartments in Kharadi, Pune. 5 minutes from EON IT Park. Daily housekeeping, room service, and 24-hour reception for corporate travelers and working professionals.",
    url: "https://urbannest.in",
    telephone: "+918007799365",
    priceRange: "Rs. 2800 - Rs. 7500",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot 16, Durvankur Society, Ashoka Nagar, Mundwa-Kharadi Road",
      addressLocality: "Kharadi",
      addressRegion: "Pune",
      postalCode: "411014",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.5482,
      longitude: 73.9416,
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Daily Housekeeping", value: true },
      { "@type": "LocationFeatureSpecification", name: "Room Service", value: true },
      { "@type": "LocationFeatureSpecification", name: "Laundry and Dry Cleaning", value: true },
      { "@type": "LocationFeatureSpecification", name: "In-Room Dining", value: true },
      { "@type": "LocationFeatureSpecification", name: "24-Hour Reception", value: true },
      { "@type": "LocationFeatureSpecification", name: "High-Speed WiFi", value: true },
    ],
    starRating: {
      "@type": "Rating",
      ratingValue: "4.4",
    },
    checkinTime: "12:00",
    checkoutTime: "11:00",
  };
}

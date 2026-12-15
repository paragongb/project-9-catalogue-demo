// Each collection's first photograph is its cover. Use a unique slug for each shareable link.
const artist = {
  name: "Mira Tan",
  location: "Kuala Lumpur, MY",
  zone: "Asia/Kuala_Lumpur",
  email: "", // Optional public address in the About panel.
  bio: [
    "I’m a photographer based in Kuala Lumpur. I make portraits and still lifes, often in the hours just before the light changes.",
    "I work with designers, musicians and independent magazines."
  ],
  collections: [
    {
      slug: "in-motion",
      title: "In Motion",
      category: "Fashion & movement",
      intro: "On the beach in Cherating, the wind caught her scarf. Back in the studio, we tried to find that same gesture in a dancer’s turn.",
      photos: [
        { file: "salt.webp", title: "Salt Wind", place: "Cherating", year: "2026", focus: "65% center", alt: "A red silk scarf billows across a sunlit profile by the sea." },
        { file: "motion.webp", title: "In Passing", place: "Kuala Lumpur", year: "2025", alt: "A dancer turns in a white shirt, caught in soft monochrome blur." }
      ]
    },
    {
      slug: "in-season",
      title: "In Season",
      category: "Still life",
      intro: "A calla lily in the afternoon sun and cut pomelos at the morning market. Two studies of the way light passes through colour.",
      photos: [
        { file: "bloom.webp", title: "Calla", place: "Petaling Jaya", year: "2024", alt: "An orange calla lily curves against a pale blue sky." },
        { file: "fruit.webp", title: "Pomelo", place: "George Town", year: "2025", alt: "Cut pomelos in crates at the market." }
      ]
    },
    {
      slug: "after-hours",
      title: "After Hours",
      category: "Street & landscape",
      intro: "A late dinner in Kuala Lumpur and a swim off Tioman. I kept coming back to these two photographs of people alone.",
      photos: [
        { file: "night.webp", title: "Last Order", place: "Kuala Lumpur", year: "2023", alt: "A solitary diner behind rain-streaked glass at night." },
        { file: "tide.webp", title: "Blue Hour", place: "Tioman", year: "2024", alt: "A lone swimmer cuts a trail through dark blue water." }
      ]
    }
  ]
};

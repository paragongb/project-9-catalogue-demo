// PER-01 • Fictional graphic designer. File names omit assets/ and .webp.
const designer = {
  first: "Niko", last: "Lim", initials:"NL",
  portrait: "niko",
  role: "Independent graphic designer & art director.",
  location: "Kuala Lumpur, MY",
  available: true,
  intro: "I build visual identities, packaging and printed things for people who care about the details.",
  about: "I’m Niko, a designer working between the screen and the print shop. I started by making gig posters in Kuala Lumpur. Today I work with independent labels, publishers and small food brands, from the first pencil sketch to the last press check.",
  services:["Brand identity", "Art direction", "Packaging", "Editorial design"],
  email: "", // Leave empty for preview mode.
  projects:[
    {title:"LIMO", image:"limo", category:"Brand identity & packaging", year:2026,
      alt:"Two lime-green soda cans covered in cold droplets",
      brief:"Make a local citrus soda easy to spot in a crowded drinks fridge, even when a customer can see only half the can.",
      response:"I drew a wordmark that wraps around the aluminium. The slant carries across the seam and the sharp green makes a whole shelf read as one block of colour."},
    {title:"Phase",image:"phase",category:"Art direction & record sleeve",year:2025,
      alt:"A vermilion record sleeve with a vinyl record",
      brief:"Give an instrumental record a visual rhythm without relying on a photograph of the artist.",
      response:"I started with the shape of the vinyl groove. A shrinking series of ellipses pulls your eye through the sleeve, with the track list tucked along the outer edge."},
    {title:"Ruang",image:"ruang",category:"Editorial design",year:2025,
      alt:"A stack of architectural journals with stone and cream covers",
      brief:"Create a quiet first issue for an architecture journal that pairs long interviews with building studies.",
      response:"The cover borrows its proportions from the opening in the concrete wall. Inside, a generous outer margin leaves room for notes, small drawings and bilingual captions."},
    {title:"Loop",image:"loop",category:"Visual identity",year:2024,
      alt:"Coffee cups with abstract blue and lilac graphics",
      brief:"Give a neighbourhood coffee counter a recognisable identity on a small print budget.",
      response:"Two inks and one looping shape carry the identity. The pattern works at cup scale and across the full width of the counter, even when the name is out of sight."}
  ]
};

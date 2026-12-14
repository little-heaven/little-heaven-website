// Photos live in public/images/<name>.jpg. All are free to use under the Pexels licence
// (https://www.pexels.com/license/). See public/images/CREDITS.md.
// To swap a photo: replace the file with the same name. To add one: drop a file and add it here.
export const PHOTOS = {
  hero: { alt: "A smiling mother holding her newborn baby at home", pexels: 30701846 },
  about: { alt: "A happy family with a toddler", pexels: 6249951 },
  "pillar-care": { alt: "A mother holding her infant tenderly", pexels: 7282632 },
  "pillar-growth": { alt: "A baby reaching up with wooden blocks", pexels: 3933250 },
  "pillar-family": { alt: "Parents hugging their baby outdoors", pexels: 27176925 },
  "cat-baby-care": { alt: "A parent's hands gently bathing a baby in a tub", pexels: 6849421 },
  "cat-mother-wellness": { alt: "An expectant mother cradling her belly", pexels: 5853667 },
  "cat-play-and-learning": { alt: "A toddler playing with wooden blocks", pexels: 3933039 },
  "cat-consultations": { alt: "A mother holding her baby in a calm nursery", pexels: 9841449 },
  "cat-family-moments": { alt: "A smiling family with two children", pexels: 35858303 },
  "cat-childrens-interests": { alt: "Children painting with watercolours at a table", pexels: 5063475 },
  "cat-products": { alt: "A newborn baby asleep in a cosy basket", pexels: 36884143 },
  "cat-community": { alt: "Mothers and children sitting together on the floor", pexels: 11163696 },
};
export const photoAlt = (name) => PHOTOS[name]?.alt || "";

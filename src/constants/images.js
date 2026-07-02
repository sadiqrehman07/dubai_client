/** Verified Unsplash URLs — single source for services, gallery, and hero imagery */
const unsplash = (id, width = 800) =>
  `https://images.unsplash.com/${id}?w=${width}&auto=format&fit=crop&q=80`;

export const HERO_BG = unsplash('photo-1600585154340-be6161a56a0c', 1920);

export const ABOUT_IMAGE = unsplash('photo-1616486338812-3dadae4b4ace', 800);

export const SERVICE_IMAGES = {
  moving: unsplash('photo-1600585154340-be6161a56a0c', 600),
  packing: unsplash('photo-1558618666-fcd25c85cd64', 600),
  shifting: unsplash('photo-1601584115197-04ecc0da31d7', 600),
  refixing: unsplash('photo-1581578731548-c64695cc6952', 600),
  domestic: unsplash('photo-1600607687939-ce8a6c25118c', 600),
  residential: unsplash('photo-1600585154526-990dced4db0d', 600),
  commercial: unsplash('photo-1497366216548-37526070297c', 600),
  apartment: unsplash('photo-1600607687644-c7171b42498f', 600),
};

/** Exactly 16 images for a uniform 4×4 desktop grid */
export const GALLERY_IMAGES = [
  { src: unsplash('photo-1600585154340-be6161a56a0c'), alt: 'Movers carrying sofa' },
  { src: unsplash('photo-1558618666-fcd25c85cd64'), alt: 'Packing boxes' },
  { src: unsplash('photo-1601584115197-04ecc0da31d7'), alt: 'Moving truck' },
  { src: unsplash('photo-1497366216548-37526070297c'), alt: 'Office relocation' },
  { src: unsplash('photo-1581578731548-c64695cc6952'), alt: 'Furniture dismantling' },
  { src: unsplash('photo-1600585154526-990dced4db0d'), alt: 'Happy family' },
  { src: unsplash('photo-1553413077-190dd305871c'), alt: 'Storage' },
  { src: unsplash('photo-1522441815192-d9f04eb0615c'), alt: 'Cardboard boxes and tape' },
  { src: unsplash('photo-1582672060674-bc2bd808a8b5'), alt: 'Dubai skyline view' },
  { src: unsplash('photo-1513151233558-d860c5398176'), alt: 'Decorating and unpacking' },
  { src: unsplash('photo-1600566753190-17f0baa2a6c3'), alt: 'Home interior shifting' },
  { src: unsplash('photo-1560448204-e02f11c3d0e2'), alt: 'Domestic relocation' },
  { src: unsplash('photo-1502672260266-1c1ef2d93688'), alt: 'Apartment moving' },
  { src: unsplash('photo-1600607687644-c7171b42498f'), alt: 'Modern apartment relocation' },
  { src: unsplash('photo-1486406146926-c627a92ad1ab'), alt: 'Commercial city relocation' },
  { src: unsplash('photo-1595428774223-ef52624120d2'), alt: 'Professional packing service' },
];

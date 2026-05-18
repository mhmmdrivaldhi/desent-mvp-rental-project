import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'desk-ubud-teak',
    name: 'Ubud Organic Teak Desk',
    category: 'desks',
    image: 'desk-ubud',
    monthlyPrice: 35,
    description: 'Handcrafted from authentic reclaimed Bali teak wood. Showcases gorgeous natural warm grains with robust, minimalist matte-charcoal iron legs. A timeless piece that connects you to nature.',
    features: ['100% Solid Reclaimed Teak', 'Hand-rubbed organic oil finish', 'Heavy-duty steel legs', 'Built-in subtle cable slot'],
    colors: [
      { name: 'Natural Teak', hex: '#8c6239' },
      { name: 'Dark Walnut', hex: '#4a2f1b' },
      { name: 'Bleached Ash', hex: '#d9c5b2' }
    ]
  },
  {
    id: 'desk-canggu-bamboo',
    name: 'Canggu Bamboo Studio',
    category: 'desks',
    image: 'desk-canggu',
    monthlyPrice: 28,
    description: 'Sleek Scandinavian design meets tropical sustainability. Built with vertical-grain carbonized bamboo and powder-coated matte white aluminum columns. Perfect for a clean, light, and airy workspace.',
    features: ['Sustainable Carbonized Bamboo', 'Rounded spill-safe corners', 'Lightweight aluminum build', 'Scratch-resistant sealant'],
    colors: [
      { name: 'Soft Bamboo', hex: '#dfcca5' },
      { name: 'Chalk White', hex: '#faf0e6' },
      { name: 'Matte Slate', hex: '#404040' }
    ]
  },
  {
    id: 'desk-seminyak-carbon',
    name: 'Seminyak Carbon Standing Desk',
    category: 'desks',
    image: 'desk-seminyak',
    monthlyPrice: 48,
    description: 'Premium executive sit-stand desk with dual-motor responsive lift. Features a rich matte oak veneer top and a solid, wobble-free black frame. Includes programmable digital height presets.',
    features: ['Dual-motor silent lift', '3-stage height (65cm - 130cm)', 'Matte oak veneer surface', 'Anti-collision safety sensor'],
    colors: [
      { name: 'Matte Black Oak', hex: '#1a1a1a' },
      { name: 'Forest Green Oak', hex: '#263b30' },
      { name: 'Warm Walnut Veneer', hex: '#5c4632' }
    ]
  },
  {
    id: 'chair-kuta-mesh',
    name: 'Kuta Ergonomic Pro',
    category: 'chairs',
    image: 'chair-kuta',
    monthlyPrice: 22,
    description: 'State-of-the-art office seating designed for long hours in tropical weather. High-tension premium mesh back keeps you cool, while the self-adjusting dynamic lumbar support keeps your posture perfect.',
    features: ['Breathable mesh backing', '4D adjustable armrests', 'Synchronous tilt mechanism', 'Cast aluminum structural elements'],
    colors: [
      { name: 'Obsidian Black', hex: '#1f2022' },
      { name: 'Forest Green', hex: '#2d3d33' },
      { name: 'Slate Gray', hex: '#4b5563' }
    ]
  },
  {
    id: 'chair-uluwatu-leather',
    name: 'Uluwatu Mid-Century Lounge',
    category: 'chairs',
    image: 'chair-uluwatu',
    monthlyPrice: 29,
    description: 'Iconic mid-century aesthetic meets deep office comfort. Hand-upholstered top-grain leather cushions set in molded walnut plywood shells. Ergonomically reclined to stimulate focused and comfortable thinking.',
    features: ['Top-grain genuine leather', 'Molded walnut veneers', 'Heavy-duty swivel base', 'Padded leather armrests'],
    colors: [
      { name: 'Amber Leather', hex: '#ac6a39' },
      { name: 'Charcoal Leather', hex: '#2c2c2c' },
      { name: 'Bone White Leather', hex: '#ece6da' }
    ]
  },
  {
    id: 'chair-sanur-linen',
    name: 'Sanur Organic Linen Task',
    category: 'chairs',
    image: 'chair-sanur',
    monthlyPrice: 18,
    description: 'A cozy, charming task chair wrapped in highly breathable, organic linen fabric. Mounted on a solid oak wheelbase with pneumatic height adjustment. Brings a warm, homey, and comforting vibe.',
    features: ['100% Organic Linen fabric', 'Padded pocket-spring seat', 'Solid oak rolling base', 'Gentle pneumatic height lever'],
    colors: [
      { name: 'Oatmeal Linen', hex: '#dfd7cb' },
      { name: 'Sage Linen', hex: '#7a8a7e' },
      { name: 'Terracotta Linen', hex: '#bc705c' }
    ]
  },
  {
    id: 'monitor-kintamani',
    name: 'Kintamani UltraCurve 38"',
    category: 'monitors',
    image: 'monitor-kintamani',
    monthlyPrice: 24,
    description: 'An immersive 38-inch curved panoramic display. IPS panel offers ultra-wide viewing angles and 99% sRGB color accuracy. Built-in USB-C hub allows you to charge your laptop and transfer video with a single cable.',
    features: ['38-inch UWQHD+ Curved IPS', '90W USB-C Power Delivery', '144Hz high refresh rate', 'Built-in KVM switch'],
  },
  {
    id: 'monitor-batur-dual',
    name: 'Batur Dual Studio Displays',
    category: 'monitors',
    image: 'monitor-batur',
    monthlyPrice: 30,
    description: 'A professional dual-monitor setup containing two 27-inch 4K UHD color-accurate displays, mounted on a sleek aluminum articulating dual-arm stand. Excellent for multitasking and layout comparison.',
    features: ['Dual 27-inch 4K displays', 'Independently articulated arms', 'HDR 400 with Delta E < 2', 'Clean multi-monitor cables'],
  },
  {
    id: 'light-bedugul-architect',
    name: 'Bedugul Articulated Brass Lamp',
    category: 'lighting',
    image: 'light-bedugul',
    monthlyPrice: 8,
    description: 'A beautifully weighted vintage architectural desk lamp. Crafted from brushed antique brass and heavy matte-charcoal iron base. Generates a warm, comforting amber workspace glow.',
    features: ['Brushed solid brass accents', '3-point spring-balanced joints', 'Stepless dimmable retro LED', 'Heavy steady base'],
  },
  {
    id: 'light-lovina-bar',
    name: 'Lovina LED Monitor Screenbar',
    category: 'lighting',
    image: 'light-lovina',
    monthlyPrice: 6,
    description: 'Space-saving monitor-mounted light bar. Casts asymmetrical lighting directly down onto the desk mat, completely eliminating screen glare and reducing eye strain during night sessions.',
    features: ['Asymmetrical optical design', '15 levels of color temperature', 'Auto-dimming ambient sensor', 'Tactile wireless desk dial'],
  },
  {
    id: 'acc-sayan-mat',
    name: 'Sayan Premium Leather Desk Mat',
    category: 'accessories',
    image: 'acc-sayan-mat',
    monthlyPrice: 5,
    description: 'Crafted from premium full-grain vegetable-tanned leather. Provides a highly satisfying tactile glide for your mouse and cushions your keyboard beautifully. Resistant to splashes and spills.',
    features: ['Vegetable-tanned leather', 'Waterproof protective coating', 'Anti-slip natural suede backing', 'Debossed edge stitching'],
  },
  {
    id: 'acc-gianyar-keyboard',
    name: 'Gianyar Mechanical Walnut Keyboard',
    category: 'accessories',
    image: 'acc-gianyar-keyboard',
    monthlyPrice: 9,
    description: 'A bespoke 75% mechanical keyboard housed in a rich, solid Indonesian walnut casing. Custom tuned silent tactile switches give a luxurious, soft writing experience reminiscent of raindrops.',
    features: ['Indonesian walnut casing', 'Custom silent tactile switches', 'Premium dye-sub PBT keycaps', 'Bluetooth / 2.4Ghz / USB-C'],
  },
  {
    id: 'acc-speakers',
    name: 'Jatiluwih Walnut Studio Speakers',
    category: 'accessories',
    image: 'acc-speakers',
    monthlyPrice: 12,
    description: 'A pair of compact active studio monitors wrapped in rich natural walnut wood cabinet styling. Designed to produce extremely clean, warm mids and clear acoustic details for acoustic Bali chill playlists.',
    features: ['Active 60W class-D amplifier', '1-inch silk dome tweeters', 'Rich walnut wood cabinets', 'Bluetooth aptX HD support'],
  },
  {
    id: 'acc-plant-monstera',
    name: 'Potted Bali Monstera Deliciosa',
    category: 'accessories',
    image: 'acc-monstera',
    monthlyPrice: 6,
    description: 'A lush, green, tall Monstera Deliciosa houseplant potted in a beautifully handcrafted natural clay terracotta pot. Adds life, tropical warmth, and purifies the air around your setup.',
    features: ['Live air-purifying plant', 'Handmade Bali terracotta pot', 'Lush split leaves', 'Easy to care desk companion'],
  }
];

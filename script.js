/**
 * ═══════════════════════════════════════════════════════
 * MYNTRA CLONE — JAVASCRIPT LOGIC
 * State Management, DOM Manipulation, and Interactivity
 * ═══════════════════════════════════════════════════════
 */

// ==========================================
// 1. MOCK DATA (Products)
// ==========================================
const mockProducts = [
  {
    "brand": "Biba",
    "category": "Beauty",
    "price": 793,
    "rating": 4.6,
    "reviews": 293,
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1571781526291-c477eb311dc6?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 1,
    "sizes": [
      "Standard"
    ],
    "title": "Comfort Vitamin C Glow Serum 30ml",
    "discount_percentage": 20,
    "original_price": 991,
    "image_url": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Men",
    "price": 10199,
    "rating": 4.9,
    "reviews": 40,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508656919611-db917c24430c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 2,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Comfort Luxury Leather Watch",
    "discount_percentage": 0,
    "original_price": 10199,
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Roadster",
    "category": "Men",
    "price": 8368,
    "rating": 4.7,
    "reviews": 1589,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508656919611-db917c24430c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 3,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Essential Luxury Leather Watch",
    "discount_percentage": 20,
    "original_price": 10460,
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Biba",
    "category": "Kids",
    "price": 623,
    "rating": 4.4,
    "reviews": 897,
    "images": [
      "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 4,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Trendy Kids Printed Cotton T-Shirt",
    "discount_percentage": 60,
    "original_price": 1557,
    "image_url": "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Men",
    "price": 1105,
    "rating": 4.0,
    "reviews": 892,
    "images": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1503342394128-c104d54dba01?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 5,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Modern Men Solid Slim Fit Cotton T-Shirt",
    "discount_percentage": 30,
    "original_price": 1578,
    "image_url": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Adidas",
    "category": "Beauty",
    "price": 599,
    "rating": 3.9,
    "reviews": 1601,
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1571781526291-c477eb311dc6?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 6,
    "sizes": [
      "Standard"
    ],
    "title": "Modern Vitamin C Glow Serum 30ml",
    "discount_percentage": 60,
    "original_price": 1497,
    "image_url": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Fastrack",
    "category": "Men",
    "price": 5230,
    "rating": 3.5,
    "reviews": 517,
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 7,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Ultimate Classic Sunglasses",
    "discount_percentage": 0,
    "original_price": 5230,
    "image_url": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Roadster",
    "category": "Women",
    "price": 6458,
    "rating": 4.1,
    "reviews": 314,
    "images": [
      "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583391265517-35bbdad01209?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1609869550302-234b68eefcf4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 8,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Signature Women Elegant Silk Saree",
    "discount_percentage": 30,
    "original_price": 9225,
    "image_url": "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Fastrack",
    "category": "Beauty",
    "price": 854,
    "rating": 4.6,
    "reviews": 1134,
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1571781526291-c477eb311dc6?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 9,
    "sizes": [
      "Standard"
    ],
    "title": "Signature Vitamin C Glow Serum 30ml",
    "discount_percentage": 10,
    "original_price": 948,
    "image_url": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Lakme",
    "category": "Men",
    "price": 6988,
    "rating": 4.8,
    "reviews": 1181,
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 10,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Ultimate Classic Sunglasses",
    "discount_percentage": 70,
    "original_price": 23293,
    "image_url": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "H&M",
    "category": "Men",
    "price": 4144,
    "rating": 4.2,
    "reviews": 455,
    "images": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1604198453311-37e00fb30ce0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 11,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Casual Men Blue Regular Fit Jeans",
    "discount_percentage": 50,
    "original_price": 8288,
    "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "L'Oreal",
    "category": "Men",
    "price": 4673,
    "rating": 3.8,
    "reviews": 1645,
    "images": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1604198453311-37e00fb30ce0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 12,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Modern Men Blue Regular Fit Jeans",
    "discount_percentage": 50,
    "original_price": 9346,
    "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "H&M",
    "category": "Beauty",
    "price": 1035,
    "rating": 4.8,
    "reviews": 1100,
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1571781526291-c477eb311dc6?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 13,
    "sizes": [
      "Standard"
    ],
    "title": "Signature Vitamin C Glow Serum 30ml",
    "discount_percentage": 50,
    "original_price": 2070,
    "image_url": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Kids",
    "price": 520,
    "rating": 3.9,
    "reviews": 1011,
    "images": [
      "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 14,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Comfort Kids Printed Cotton T-Shirt",
    "discount_percentage": 10,
    "original_price": 577,
    "image_url": "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "H&M",
    "category": "Women",
    "price": 5768,
    "rating": 4.5,
    "reviews": 1477,
    "images": [
      "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583391265517-35bbdad01209?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1609869550302-234b68eefcf4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 15,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Casual Women Elegant Silk Saree",
    "discount_percentage": 30,
    "original_price": 8240,
    "image_url": "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Puma",
    "category": "Men",
    "price": 8127,
    "rating": 3.5,
    "reviews": 1657,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508656919611-db917c24430c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 16,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Casual Luxury Leather Watch",
    "discount_percentage": 15,
    "original_price": 9561,
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Women",
    "price": 6700,
    "rating": 3.9,
    "reviews": 46,
    "images": [
      "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583391265517-35bbdad01209?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1609869550302-234b68eefcf4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 17,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Essential Women Elegant Silk Saree",
    "discount_percentage": 0,
    "original_price": 6700,
    "image_url": "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Fastrack",
    "category": "Beauty",
    "price": 563,
    "rating": 4.1,
    "reviews": 484,
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1571781526291-c477eb311dc6?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 18,
    "sizes": [
      "Standard"
    ],
    "title": "Ultimate Vitamin C Glow Serum 30ml",
    "discount_percentage": 30,
    "original_price": 804,
    "image_url": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Adidas",
    "category": "Beauty",
    "price": 2897,
    "rating": 4.3,
    "reviews": 19,
    "images": [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583151978187-db68988fb1c5?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 19,
    "sizes": [
      "Standard"
    ],
    "title": "Signature Matte Lipstick Set",
    "discount_percentage": 30,
    "original_price": 4138,
    "image_url": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Lakme",
    "category": "Beauty",
    "price": 2354,
    "rating": 4.1,
    "reviews": 755,
    "images": [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583151978187-db68988fb1c5?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 20,
    "sizes": [
      "Standard"
    ],
    "title": "Signature Matte Lipstick Set",
    "discount_percentage": 20,
    "original_price": 2942,
    "image_url": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Fastrack",
    "category": "Women",
    "price": 6074,
    "rating": 4.3,
    "reviews": 1102,
    "images": [
      "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583391265517-35bbdad01209?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1609869550302-234b68eefcf4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 21,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Modern Women Elegant Silk Saree",
    "discount_percentage": 60,
    "original_price": 15185,
    "image_url": "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Roadster",
    "category": "Men",
    "price": 12420,
    "rating": 4.2,
    "reviews": 63,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508656919611-db917c24430c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 22,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Ultimate Luxury Leather Watch",
    "discount_percentage": 70,
    "original_price": 41399,
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Puma",
    "category": "Women",
    "price": 2674,
    "rating": 4.7,
    "reviews": 1887,
    "images": [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1515347619152-16b772c9e782?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 23,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Premium Women Floral Print Fit and Flare Dress",
    "discount_percentage": 50,
    "original_price": 5348,
    "image_url": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Zara",
    "category": "Men",
    "price": 10394,
    "rating": 4.3,
    "reviews": 608,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508656919611-db917c24430c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 24,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Comfort Luxury Leather Watch",
    "discount_percentage": 10,
    "original_price": 11548,
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Men",
    "price": 8666,
    "rating": 4.8,
    "reviews": 329,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508656919611-db917c24430c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 25,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Ultimate Luxury Leather Watch",
    "discount_percentage": 20,
    "original_price": 10832,
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Biba",
    "category": "Men",
    "price": 5295,
    "rating": 3.7,
    "reviews": 1679,
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 26,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Classic Classic Sunglasses",
    "discount_percentage": 20,
    "original_price": 6618,
    "image_url": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Fastrack",
    "category": "Men",
    "price": 4608,
    "rating": 3.6,
    "reviews": 1859,
    "images": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1604198453311-37e00fb30ce0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 27,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Signature Men Blue Regular Fit Jeans",
    "discount_percentage": 30,
    "original_price": 6582,
    "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Zara",
    "category": "Women",
    "price": 2141,
    "rating": 5.0,
    "reviews": 722,
    "images": [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1515347619152-16b772c9e782?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 28,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Premium Women Floral Print Fit and Flare Dress",
    "discount_percentage": 30,
    "original_price": 3058,
    "image_url": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Adidas",
    "category": "Men",
    "price": 7374,
    "rating": 3.6,
    "reviews": 1949,
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 29,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Elegant Classic Sunglasses",
    "discount_percentage": 20,
    "original_price": 9217,
    "image_url": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "L'Oreal",
    "category": "Beauty",
    "price": 2594,
    "rating": 4.9,
    "reviews": 1545,
    "images": [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583151978187-db68988fb1c5?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 30,
    "sizes": [
      "Standard"
    ],
    "title": "Ultimate Matte Lipstick Set",
    "discount_percentage": 50,
    "original_price": 5188,
    "image_url": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Men",
    "price": 3639,
    "rating": 4.3,
    "reviews": 930,
    "images": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1604198453311-37e00fb30ce0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 31,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Premium Men Blue Regular Fit Jeans",
    "discount_percentage": 20,
    "original_price": 4548,
    "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "H&M",
    "category": "Men",
    "price": 5499,
    "rating": 5.0,
    "reviews": 1095,
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 32,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Modern Classic Sunglasses",
    "discount_percentage": 30,
    "original_price": 7855,
    "image_url": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "W",
    "category": "Beauty",
    "price": 959,
    "rating": 3.8,
    "reviews": 125,
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1571781526291-c477eb311dc6?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 33,
    "sizes": [
      "Standard"
    ],
    "title": "Classic Vitamin C Glow Serum 30ml",
    "discount_percentage": 10,
    "original_price": 1065,
    "image_url": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Men",
    "price": 4208,
    "rating": 3.5,
    "reviews": 789,
    "images": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1604198453311-37e00fb30ce0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 34,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Modern Men Blue Regular Fit Jeans",
    "discount_percentage": 70,
    "original_price": 14026,
    "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Roadster",
    "category": "Beauty",
    "price": 2630,
    "rating": 3.7,
    "reviews": 133,
    "images": [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583151978187-db68988fb1c5?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 35,
    "sizes": [
      "Standard"
    ],
    "title": "Ultimate Matte Lipstick Set",
    "discount_percentage": 10,
    "original_price": 2922,
    "image_url": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Lakme",
    "category": "Women",
    "price": 3404,
    "rating": 3.7,
    "reviews": 1729,
    "images": [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1515347619152-16b772c9e782?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 36,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Ultimate Women Floral Print Fit and Flare Dress",
    "discount_percentage": 40,
    "original_price": 5673,
    "image_url": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Puma",
    "category": "Women",
    "price": 2797,
    "rating": 3.5,
    "reviews": 562,
    "images": [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1515347619152-16b772c9e782?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 37,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Elegant Women Floral Print Fit and Flare Dress",
    "discount_percentage": 15,
    "original_price": 3290,
    "image_url": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Puma",
    "category": "Beauty",
    "price": 2875,
    "rating": 4.2,
    "reviews": 1739,
    "images": [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583151978187-db68988fb1c5?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 38,
    "sizes": [
      "Standard"
    ],
    "title": "Essential Matte Lipstick Set",
    "discount_percentage": 50,
    "original_price": 5750,
    "image_url": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Roadster",
    "category": "Men",
    "price": 2753,
    "rating": 4.3,
    "reviews": 750,
    "images": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1604198453311-37e00fb30ce0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 39,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Comfort Men Blue Regular Fit Jeans",
    "discount_percentage": 20,
    "original_price": 3441,
    "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Adidas",
    "category": "Beauty",
    "price": 788,
    "rating": 4.9,
    "reviews": 117,
    "images": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1571781526291-c477eb311dc6?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 40,
    "sizes": [
      "Standard"
    ],
    "title": "Signature Vitamin C Glow Serum 30ml",
    "discount_percentage": 0,
    "original_price": 788,
    "image_url": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Zara",
    "category": "Men",
    "price": 3410,
    "rating": 4.3,
    "reviews": 842,
    "images": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1604198453311-37e00fb30ce0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 41,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Trendy Men Blue Regular Fit Jeans",
    "discount_percentage": 20,
    "original_price": 4262,
    "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Lakme",
    "category": "Kids",
    "price": 898,
    "rating": 4.3,
    "reviews": 1343,
    "images": [
      "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 42,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Trendy Kids Printed Cotton T-Shirt",
    "discount_percentage": 30,
    "original_price": 1282,
    "image_url": "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Roadster",
    "category": "Kids",
    "price": 605,
    "rating": 4.3,
    "reviews": 542,
    "images": [
      "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 43,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Ultimate Kids Printed Cotton T-Shirt",
    "discount_percentage": 10,
    "original_price": 672,
    "image_url": "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Fastrack",
    "category": "Women",
    "price": 4772,
    "rating": 4.4,
    "reviews": 830,
    "images": [
      "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583391265517-35bbdad01209?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1609869550302-234b68eefcf4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 44,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Elegant Women Elegant Silk Saree",
    "discount_percentage": 15,
    "original_price": 5614,
    "image_url": "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Kids",
    "price": 808,
    "rating": 4.3,
    "reviews": 343,
    "images": [
      "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 45,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Casual Kids Printed Cotton T-Shirt",
    "discount_percentage": 60,
    "original_price": 2020,
    "image_url": "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Lakme",
    "category": "Beauty",
    "price": 1983,
    "rating": 4.5,
    "reviews": 1476,
    "images": [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583151978187-db68988fb1c5?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 46,
    "sizes": [
      "Standard"
    ],
    "title": "Classic Matte Lipstick Set",
    "discount_percentage": 40,
    "original_price": 3305,
    "image_url": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Puma",
    "category": "Men",
    "price": 5399,
    "rating": 4.9,
    "reviews": 391,
    "images": [
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 47,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Premium Classic Sunglasses",
    "discount_percentage": 60,
    "original_price": 13497,
    "image_url": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Zara",
    "category": "Men",
    "price": 9080,
    "rating": 4.6,
    "reviews": 848,
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1508656919611-db917c24430c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 48,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Elegant Luxury Leather Watch",
    "discount_percentage": 0,
    "original_price": 9080,
    "image_url": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Men",
    "price": 2848,
    "rating": 4.3,
    "reviews": 458,
    "images": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1604198453311-37e00fb30ce0?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 49,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Elegant Men Blue Regular Fit Jeans",
    "discount_percentage": 40,
    "original_price": 4746,
    "image_url": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "brand": "Titan",
    "category": "Women",
    "price": 2786,
    "rating": 3.8,
    "reviews": 1211,
    "images": [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1515347619152-16b772c9e782?auto=format&fit=crop&w=500&q=80"
    ],
    "id": 50,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "title": "Classic Women Floral Print Fit and Flare Dress",
    "discount_percentage": 40,
    "original_price": 4643,
    "image_url": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80"
  }
];

const mockCarouselSlides = [
  {
    image: "assets/new-hero-banner.png"
  },
  {
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80",
    badge: "SEASON END SALE",
    heading: "50-80% OFF<br/>On Top Brands",
    subtext: "Upgrade your wardrobe with the latest trends.",
    cta: "Shop Now",
    filter: "men"
  },
  {
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80",
    badge: "NEW ARRIVALS",
    heading: "Spring Summer<br/>Collection '26",
    subtext: "Discover fresh styles for the new season.",
    cta: "Explore Collection",
    filter: "women"
  },
  {
    image: "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?w=1600&q=80",
    badge: "BEAUTY CARNIVAL",
    heading: "Up to 40% OFF<br/>On Beauty",
    subtext: "Skincare, Makeup & Fragrances from premium brands.",
    cta: "Shop Beauty",
    filter: "beauty"
  }
];

const categoryCircles = [
  { name: "Men's T-Shirts", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150&q=80", filter: "T-Shirts" },
  { name: "Women's Ethnic", img: "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?w=150&q=80", filter: "Kurtas" },
  { name: "Sneakers", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&q=80", filter: "Sneakers" },
  { name: "Dresses", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=150&q=80", filter: "Dresses" },
  { name: "Kids Wear", img: "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?w=150&q=80", filter: "kids" },
  { name: "Skincare", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=150&q=80", filter: "Serum" },
  { name: "Home Decor", img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=150&q=80", filter: "home" },
  { name: "Jeans", img: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=150&q=80", filter: "Jeans" },
  { name: "Watches", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=150&q=80", filter: "Watch" },
  { name: "Handbags", img: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=150&q=80", filter: "Bag" },
  { name: "Sunglasses", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=150&q=80", filter: "Sunglasses" },
  { name: "Activewear", img: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=150&q=80", filter: "Active" },
  { name: "Jewellery", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=150&q=80", filter: "Jewelry" }
];

// ==========================================
// 2. STATE MANAGEMENT (LocalStorage)
// ==========================================

// Function to dynamically generate ~500 products (125 per category)
function generateLargeProductSet(baseProducts) {
  const categories = ["Men", "Women", "Kids", "Beauty"];
  const brands = {
    "Men": ["Roadster", "HRX", "WROGN", "Puma", "Zara", "USPA", "Levi's"],
    "Women": ["Biba", "Libas", "Anouk", "Zara", "H&M", "Forever 21", "W"],
    "Kids": ["Gini & Jony", "U.S. Polo Assn. Kids", "Chhota Bheem", "Puma Kids", "GAP Kids"],
    "Beauty": ["L'Oreal", "Maybelline", "Lakme", "MAC", "Nivea", "Clinique"]
  };
  const subCategories = {
    "Men": ["T-Shirts", "Casual Shirts", "Formal Shirts", "Jeans", "Trousers", "Sneakers", "Watch"],
    "Women": ["Dresses", "Tops", "Jeans", "Sarees", "Kurtas", "Heels", "Bags"],
    "Kids": ["Boys T-Shirts", "Boys Jeans", "Girls Dresses", "Girls Tops"],
    "Beauty": ["Moisturizer", "Serum", "Sunscreen", "Lipstick", "Foundation", "Mascara"]
  };

  const images = {
    "T-Shirts": [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=500&q=80"
    ],
    "Casual Shirts": [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=500&q=80"
    ],
    "Formal Shirts": [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=500&q=80"
    ],
    "Jeans": [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80"
    ],
    "Trousers": [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80"
    ],
    "Sneakers": [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=80"
    ],
    "Watch": [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
    ],
    "Dresses": [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=500&q=80"
    ],
    "Tops": [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80"
    ],
    "Sarees": [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=80"
    ],
    "Kurtas": [
      "https://images.unsplash.com/photo-1583391733958-d25e6112cb1e?auto=format&fit=crop&w=500&q=80"
    ],
    "Heels": [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=500&q=80"
    ],
    "Bags": [
      "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=500&q=80"
    ],
    "Boys T-Shirts": [
      "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=500&q=80"
    ],
    "Boys Jeans": [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=500&q=80"
    ],
    "Girls Dresses": [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=500&q=80"
    ],
    "Girls Tops": [
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=500&q=80"
    ],
    "Moisturizer": [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80"
    ],
    "Serum": [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80"
    ],
    "Sunscreen": [
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=500&q=80"
    ],
    "Lipstick": [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=500&q=80"
    ],
    "Foundation": [
      "https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&w=500&q=80"
    ],
    "Mascara": [
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=500&q=80"
    ]
  };

  const generated = [];
  let idCounter = 1;
  const itemsPerCategory = 125; // 125 * 4 = 500 products total

  categories.forEach(cat => {
    const catBrands = brands[cat];
    const catSubCats = subCategories[cat];

    for (let i = 0; i < itemsPerCategory; i++) {
      const brand = catBrands[i % catBrands.length];
      const subCat = catSubCats[i % catSubCats.length];
      
      const subCatImages = images[subCat] || images["T-Shirts"];
      const imgUrl = subCatImages[i % subCatImages.length];

      const adjectives = ["Premium", "Classic", "Regular Fit", "Printed", "Comfortable", "Slim Fit", "Designer", "Casual", "Luxury", "Elegant"];
      const adj = adjectives[(i + idCounter) % adjectives.length];
      const title = `${adj} ${brand} ${subCat}`;

      const originalPrice = Math.floor(Math.random() * 8000) + 999;
      const discountPercent = Math.floor(Math.random() * 6) * 10 + 10;
      const price = Math.round(originalPrice * (1 - discountPercent / 100));

      const rating = parseFloat((Math.random() * 1.5 + 3.5).toFixed(1));
      const reviews = Math.floor(Math.random() * 2000) + 10;

      const sizes = cat === "Beauty" ? ["Standard"] : ["S", "M", "L", "XL", "XXL"];

      generated.push({
        id: idCounter++,
        brand: brand,
        category: cat,
        sub_category: subCat,
        title: title,
        price: price,
        original_price: originalPrice,
        discount_percentage: discountPercent,
        rating: rating,
        reviews: reviews,
        sizes: sizes,
        image_url: imgUrl,
        images: [imgUrl, imgUrl, imgUrl]
      });
    }
  });

  return generated;
}

let state = {
  products: generateLargeProductSet(mockProducts),
  cart: JSON.parse(localStorage.getItem('myntraCart')) || [],
  wishlist: JSON.parse(localStorage.getItem('myntraWishlist')) || [],
  user: JSON.parse(localStorage.getItem('myntraUser')) || null,
  addresses: JSON.parse(localStorage.getItem('myntraAddresses')) || [],
  currentPage: 1,
  productsPerPage: 20,
  filters: {
    search: "",
    categories: [],
    discount: 0,
    rating: 0,
    priceMax: 10000,
    sort: "relevance"
  }
};

const saveState = (key, data) => {
  localStorage.setItem(`myntra${key}`, JSON.stringify(data));
};

// ==========================================
// 3. DOM ELEMENTS
// ==========================================
const DOM = {
  overlay: document.getElementById('overlay'),
  header: document.getElementById('main-header'),
  
  // Auth
  profileBtn: document.getElementById('profile-btn'),
  profileDropdown: document.getElementById('profile-dropdown'),
  authModal: document.getElementById('auth-modal'),
  authCloseBtn: document.getElementById('auth-close-btn'),
  loginForm: document.getElementById('login-form'),
  signupForm: document.getElementById('signup-form'),
  tabLogin: document.getElementById('tab-login'),
  tabSignup: document.getElementById('tab-signup'),
  switchToSignup: document.getElementById('switch-to-signup'),
  switchToLogin: document.getElementById('switch-to-login'),
  dropdownLoggedOut: document.getElementById('dropdown-logged-out'),
  dropdownLoggedIn: document.getElementById('dropdown-logged-in'),
  dropdownLoginBtn: document.getElementById('dropdown-login-btn'),
  userNameDisplay: document.getElementById('user-name-display'),
  userEmailDisplay: document.getElementById('user-email-display'),
  logoutBtn: document.getElementById('logout-btn'),

  // Products
  productGrid: document.getElementById('product-grid'),
  noResults: document.getElementById('no-results'),
  
  // Filters & Search
  searchInput: document.getElementById('search-input'),
  searchClearBtn: document.getElementById('search-clear-btn'),
  filterToggleBtn: document.getElementById('filter-toggle-btn'),
  filterSidebar: document.getElementById('filter-sidebar'),
  clearFiltersBtn: document.getElementById('clear-filters-btn'),
  sortSelect: document.getElementById('sort-select'),
  priceRange: document.getElementById('price-range'),
  priceMaxLabel: document.getElementById('price-max-label'),
  
  // Cart Sidebar
  cartBtn: document.getElementById('cart-btn'),
  cartBadge: document.getElementById('cart-badge'),
  cartSidebar: document.getElementById('cart-sidebar'),
  cartCloseBtn: document.getElementById('cart-close-btn'),
  cartItemsList: document.getElementById('cart-items-list'),
  cartEmpty: document.getElementById('cart-empty'),
  cartEmptyShopBtn: document.getElementById('cart-empty-shop-btn'),
  priceSummary: document.getElementById('price-summary'),
  totalMrp: document.getElementById('total-mrp'),
  discountAmount: document.getElementById('discount-amount'),
  totalAmount: document.getElementById('total-amount'),
  savingsMsg: document.getElementById('savings-msg'),
  checkoutBtn: document.getElementById('checkout-btn'),

  // Wishlist Sidebar
  wishlistBtn: document.getElementById('wishlist-btn'),
  wishlistBadge: document.getElementById('wishlist-badge'),
  wishlistCountBadge: document.getElementById('wishlist-count-badge'),
  wishlistSidebar: document.getElementById('wishlist-sidebar'),
  wishlistCloseBtn: document.getElementById('wishlist-close-btn'),
  wishlistItemsList: document.getElementById('wishlist-items-list'),
  wishlistEmpty: document.getElementById('wishlist-empty'),
  wishlistEmptyShopBtn: document.getElementById('wishlist-empty-shop-btn'),

  // Checkout Modal
  checkoutModal: document.getElementById('checkout-modal'),
  checkoutCloseBtn: document.getElementById('checkout-close-btn'),
  step1: document.getElementById('checkout-step-1'),
  step2: document.getElementById('checkout-step-2'),
  step3: document.getElementById('checkout-step-3'),
  stepInd1: document.getElementById('step-indicator-1'),
  stepInd2: document.getElementById('step-indicator-2'),
  stepInd3: document.getElementById('step-indicator-3'),
  
  addressList: document.getElementById('address-list'),
  addAddressToggleBtn: document.getElementById('add-address-toggle-btn'),
  addAddressForm: document.getElementById('add-address-form'),
  addressNextBtn: document.getElementById('address-next-btn'),
  
  orderSummaryList: document.getElementById('order-summary-list'),
  osItemsTotal: document.getElementById('os-items-total'),
  osDiscount: document.getElementById('os-discount'),
  osTotal: document.getElementById('os-total'),
  summaryBackBtn: document.getElementById('summary-back-btn'),
  summaryNextBtn: document.getElementById('summary-next-btn'),
  
  paymentOptions: document.querySelectorAll('input[name="payment"]'),
  cardDetailsForm: document.getElementById('card-details-form'),
  upiForm: document.getElementById('upi-form'),
  payTotalDisplay: document.getElementById('pay-total-display'),
  paymentBackBtn: document.getElementById('payment-back-btn'),
  payNowBtn: document.getElementById('pay-now-btn'),

  // Success Modal
  successModal: document.getElementById('success-modal'),
  successOrderId: document.getElementById('success-order-id'),
  successContinueBtn: document.getElementById('success-continue-btn'),

  // Toast
  toastContainer: document.getElementById('toast-container')
};

// ==========================================
// 4. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  renderCarousel();
  renderCategoryStrip();
  updateAuthUI();
  updateCartBadge();
  updateWishlistBadge();
  applyFiltersAndRender();
  setupEventListeners();

  // Sticky header shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      DOM.header.classList.add('scrolled');
    } else {
      DOM.header.classList.remove('scrolled');
    }
  });
});

// ==========================================
// 5. EVENT LISTENERS
// ==========================================
function setupEventListeners() {
  // Auth
  DOM.dropdownLoginBtn.addEventListener('click', () => openModal(DOM.authModal));
  DOM.authCloseBtn.addEventListener('click', () => closeModal(DOM.authModal));
  DOM.logoutBtn.addEventListener('click', handleLogout);
  DOM.tabLogin.addEventListener('click', () => switchAuthTab('login'));
  DOM.tabSignup.addEventListener('click', () => switchAuthTab('signup'));
  DOM.switchToSignup.addEventListener('click', () => switchAuthTab('signup'));
  DOM.switchToLogin.addEventListener('click', () => switchAuthTab('login'));
  DOM.loginForm.addEventListener('submit', handleLogin);
  DOM.signupForm.addEventListener('submit', handleSignup);
  
  // Password Visibility toggles
  document.querySelectorAll('.show-pass-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetId = e.currentTarget.getAttribute('data-target');
      const input = document.getElementById(targetId);
      const icon = e.currentTarget.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('fa-eye', 'fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.replace('fa-eye-slash', 'fa-eye');
      }
    });
  });

  // Search
  DOM.searchInput.addEventListener('input', (e) => {
    state.filters.search = e.target.value.trim().toLowerCase();
    DOM.searchClearBtn.classList.toggle('visible', e.target.value.length > 0);
    state.currentPage = 1; // Reset to page 1 on search input
    applyFiltersAndRender();
  });
  DOM.searchClearBtn.addEventListener('click', () => {
    DOM.searchInput.value = '';
    state.filters.search = '';
    DOM.searchClearBtn.classList.remove('visible');
    state.currentPage = 1; // Reset to page 1 on search clear
    applyFiltersAndRender();
  });

  // Filters
  DOM.filterToggleBtn.addEventListener('click', () => {
    DOM.filterSidebar.classList.toggle('open');
    DOM.filterToggleBtn.classList.toggle('active');
  });

  document.querySelectorAll('.filter-check').forEach(checkbox => {
    checkbox.addEventListener('change', handleFilterChange);
  });

  DOM.priceRange.addEventListener('input', (e) => {
    DOM.priceMaxLabel.textContent = `₹${e.target.value}`;
    state.filters.priceMax = parseInt(e.target.value);
    state.currentPage = 1; // Reset to page 1 on price filter change
    applyFiltersAndRender();
  });

  DOM.sortSelect.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    state.currentPage = 1; // Reset to page 1 on sort change
    applyFiltersAndRender();
  });

  DOM.clearFiltersBtn.addEventListener('click', clearAllFilters);
  document.getElementById('no-results-reset').addEventListener('click', clearAllFilters);

  // Mega Menu & Deals Links
  document.querySelectorAll('.mega-link, .btn-deal').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const filterVal = e.currentTarget.getAttribute('data-filter');
      DOM.searchInput.value = filterVal;
      state.filters.search = filterVal.toLowerCase();
      DOM.searchClearBtn.classList.add('visible');
      state.currentPage = 1; // Reset to page 1 on category selection
      applyFiltersAndRender();
      window.scrollTo({ top: document.getElementById('product-section').offsetTop - 100, behavior: 'smooth' });
    });
  });

  // Cart
  DOM.cartBtn.addEventListener('click', openCart);
  DOM.cartCloseBtn.addEventListener('click', closeCart);
  DOM.cartEmptyShopBtn.addEventListener('click', closeCart);
  DOM.checkoutBtn.addEventListener('click', openCheckout);

  // Wishlist
  DOM.wishlistBtn.addEventListener('click', openWishlist);
  DOM.wishlistCloseBtn.addEventListener('click', closeWishlist);
  DOM.wishlistEmptyShopBtn.addEventListener('click', closeWishlist);

  // Product Modal Close
  document.getElementById('product-modal-close').addEventListener('click', () => {
    closeModal(document.getElementById('product-modal'));
  });

  // Overlay Click
  DOM.overlay.addEventListener('click', () => {
    closeCart();
    closeWishlist();
    closeModal(DOM.authModal);
    closeModal(DOM.checkoutModal);
    closeModal(document.getElementById('product-modal'));
  });

  // Back to Top
  const backToTopBtn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('visible', window.scrollY > 500);
  });
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Checkout Steps Flow
  DOM.checkoutCloseBtn.addEventListener('click', () => closeModal(DOM.checkoutModal));
  
  DOM.addAddressToggleBtn.addEventListener('click', () => {
    DOM.addAddressForm.classList.toggle('hidden');
  });
  
  DOM.addAddressForm.addEventListener('submit', handleAddAddress);
  
  DOM.addressNextBtn.addEventListener('click', () => {
    const selected = document.querySelector('input[name="address_select"]:checked');
    if (!selected) {
      showToast('Please select a delivery address', 'warning');
      return;
    }
    goToCheckoutStep(2);
  });

  DOM.summaryBackBtn.addEventListener('click', () => goToCheckoutStep(1));
  DOM.summaryNextBtn.addEventListener('click', () => goToCheckoutStep(3));
  DOM.paymentBackBtn.addEventListener('click', () => goToCheckoutStep(2));
  DOM.payNowBtn.addEventListener('click', handlePaymentSubmit);

  // Payment Option toggles
  DOM.paymentOptions.forEach(radio => {
    radio.addEventListener('change', (e) => {
      DOM.cardDetailsForm.classList.add('hidden');
      DOM.upiForm.classList.add('hidden');
      
      if (e.target.value === 'card') {
        DOM.cardDetailsForm.classList.remove('hidden');
      } else if (e.target.value === 'upi') {
        DOM.upiForm.classList.remove('hidden');
      }
    });
  });

  // Success Modal
  DOM.successContinueBtn.addEventListener('click', () => {
    closeModal(DOM.successModal);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==========================================
// 6. RENDER DYNAMIC UI COMPONENTS
// ==========================================

function renderCarousel() {
  const track = document.getElementById('carousel-track');
  const dotsContainer = document.getElementById('carousel-dots');
  track.innerHTML = '';
  dotsContainer.innerHTML = '';

  mockCarouselSlides.forEach((slide, index) => {
    const slideEl = document.createElement('div');
    slideEl.className = `carousel-slide ${index === 0 ? 'active' : ''}`;

    const contentHtml = (slide.badge || slide.heading || slide.subtext || slide.cta) ? `
      <div class="carousel-slide-content container">
        ${slide.badge ? `<span class="carousel-badge">${slide.badge}</span>` : ''}
        ${slide.heading ? `<h2 class="carousel-heading">${slide.heading}</h2>` : ''}
        ${slide.subtext ? `<p class="carousel-subtext">${slide.subtext}</p>` : ''}
        ${slide.cta ? `
          <button class="carousel-cta" data-filter="${slide.filter || ''}">
            ${slide.cta} <i class="fas fa-arrow-right"></i>
          </button>
        ` : ''}
      </div>
    ` : '';

    slideEl.innerHTML = `
      <div class="carousel-slide-bg" style="background-image: url('${slide.image}')"></div>
      ${contentHtml}
    `;
    track.appendChild(slideEl);

    const dot = document.createElement('button');
    dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });

  // Add event listeners to newly created CTAs
  track.querySelectorAll('.carousel-cta').forEach(btn => {
    btn.addEventListener('click', (e) => {
      DOM.searchInput.value = e.currentTarget.getAttribute('data-filter');
      DOM.searchInput.dispatchEvent(new Event('input'));
      window.scrollTo({ top: document.getElementById('product-section').offsetTop - 80, behavior: 'smooth' });
    });
  });

  // Carousel Logic
  let currentSlide = 0;
  const slides = track.querySelectorAll('.carousel-slide');
  const dots = dotsContainer.querySelectorAll('.carousel-dot');
  
  const updateCarousel = (index) => {
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  };

  const nextSlide = () => updateCarousel((currentSlide + 1) % slides.length);
  const prevSlide = () => updateCarousel((currentSlide - 1 + slides.length) % slides.length);

  document.getElementById('carousel-next').addEventListener('click', nextSlide);
  document.getElementById('carousel-prev').addEventListener('click', prevSlide);

  // Auto slide
  let slideInterval = setInterval(nextSlide, 5000);
  
  // Pause on hover
  document.getElementById('hero-carousel').addEventListener('mouseenter', () => clearInterval(slideInterval));
  document.getElementById('hero-carousel').addEventListener('mouseleave', () => {
    slideInterval = setInterval(nextSlide, 5000);
  });

  window.goToSlide = (index) => updateCarousel(index);
}

function renderCategoryStrip() {
  const wrapper = document.getElementById('categories-wrapper');
  wrapper.innerHTML = categoryCircles.map(cat => `
    <div class="category-item" data-filter="${cat.filter}">
      <div class="category-circle">
        <img src="${cat.img}" alt="${cat.name}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;" />
      </div>
      <span class="category-label">${cat.name}</span>
    </div>
  `).join('');

  wrapper.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', (e) => {
      DOM.searchInput.value = e.currentTarget.getAttribute('data-filter');
      DOM.searchInput.dispatchEvent(new Event('input'));
      window.scrollTo({ top: document.getElementById('product-section').offsetTop - 80, behavior: 'smooth' });
    });
  });

  // Scroll logic
  const leftBtn = document.getElementById('cat-scroll-left');
  const rightBtn = document.getElementById('cat-scroll-right');
  
  leftBtn.addEventListener('click', () => wrapper.scrollBy({ left: -300, behavior: 'smooth' }));
  rightBtn.addEventListener('click', () => wrapper.scrollBy({ left: 300, behavior: 'smooth' }));
}

// ==========================================
// 7. PRODUCT RENDERING & FILTERING
// ==========================================

function applyFiltersAndRender() {
  let filtered = [...state.products];
  const f = state.filters;

  // Search filter
  if (f.search) {
    const q = f.search.toLowerCase();
    filtered = filtered.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.sub_category.toLowerCase().includes(q)
    );
  }

  // Category Filter
  if (f.categories.length > 0) {
    filtered = filtered.filter(p => f.categories.includes(p.category.toLowerCase()));
  }

  // Discount Filter
  if (f.discount > 0) {
    filtered = filtered.filter(p => p.discount_percentage >= f.discount);
  }

  // Rating Filter
  if (f.rating > 0) {
    filtered = filtered.filter(p => p.rating >= f.rating);
  }

  // Price Range
  filtered = filtered.filter(p => p.price <= f.priceMax);

  // Sorting
  switch(f.sort) {
    case 'price-asc': filtered.sort((a,b) => a.price - b.price); break;
    case 'price-desc': filtered.sort((a,b) => b.price - a.price); break;
    case 'discount': filtered.sort((a,b) => b.discount_percentage - a.discount_percentage); break;
    case 'rating': filtered.sort((a,b) => b.rating - a.rating); break;
    default: /* relevance - original order */ break;
  }

  renderProductsWithPagination(filtered);
}

function handleFilterChange() {
  const categories = Array.from(document.querySelectorAll('.cat-filter:checked')).map(cb => cb.value);
  const discounts = Array.from(document.querySelectorAll('.discount-filter:checked')).map(cb => parseInt(cb.value));
  const ratings = Array.from(document.querySelectorAll('.rating-filter:checked')).map(cb => parseInt(cb.value));

  state.filters.categories = categories;
  state.filters.discount = discounts.length > 0 ? Math.min(...discounts) : 0;
  state.filters.rating = ratings.length > 0 ? Math.min(...ratings) : 0;

  state.currentPage = 1; // Reset to page 1 on filter change

  applyFiltersAndRender();
}

function clearAllFilters() {
  document.querySelectorAll('.filter-check').forEach(cb => cb.checked = false);
  DOM.priceRange.value = 10000;
  DOM.priceMaxLabel.textContent = '₹10,000';
  DOM.sortSelect.value = 'relevance';
  DOM.searchInput.value = '';
  DOM.searchClearBtn.classList.remove('visible');
  
  state.currentPage = 1; // Reset to page 1 on filter clear

  state.filters = {
    search: "",
    categories: [],
    discount: 0,
    rating: 0,
    priceMax: 10000,
    sort: "relevance"
  };
  
  applyFiltersAndRender();
}

function renderProductsWithPagination(products) {
  const paginationContainer = document.getElementById('pagination');
  if (products.length === 0) {
    DOM.productGrid.innerHTML = '';
    DOM.noResults.classList.remove('hidden');
    if (paginationContainer) paginationContainer.innerHTML = '';
    return;
  }

  DOM.noResults.classList.add('hidden');

  // Calculate pages
  const totalItems = products.length;
  const itemsPerPage = state.productsPerPage || 20;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  
  // Keep currentPage in range
  if (state.currentPage > totalPages) {
    state.currentPage = totalPages;
  }
  if (state.currentPage < 1) {
    state.currentPage = 1;
  }

  const startIndex = (state.currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = products.slice(startIndex, endIndex);

  DOM.productGrid.innerHTML = paginatedProducts.map(product => {
    const isWishlisted = state.wishlist.some(item => item.id === product.id);
    const wishlistIconClass = isWishlisted ? 'fas fa-heart' : 'far fa-heart';
    const wishlistBtnClass = isWishlisted ? 'wishlisted' : '';

    const sizesHtml = product.sizes.map(size => 
      `<button class="size-btn" onclick="selectSize(event, this)">${size}</button>`
    ).join('');

    return `
      <div class="product-card" onclick="openProductModal('${product.id}')">
        <div class="product-image-wrapper">
          <img src="${product.image_url}" alt="${product.title}" class="product-img" loading="lazy" />
          <div class="product-rating">
            ${product.rating} <i class="fas fa-star"></i>
          </div>
          <button class="card-wishlist-btn ${wishlistBtnClass}" onclick="toggleWishlist(event, '${product.id}')" aria-label="Add to wishlist">
            <i class="${wishlistIconClass}"></i>
          </button>
          
          <div class="product-overlay" onclick="event.stopPropagation()">
            <div class="size-selection" id="sizes-${product.id}">
              <span class="size-label">Select Size</span>
              ${sizesHtml}
            </div>
            <div class="overlay-actions">
              <button class="btn-wishlist-overlay ${wishlistBtnClass}" onclick="toggleWishlist(event, '${product.id}')">
                <i class="${wishlistIconClass}"></i>
              </button>
              <button class="btn-add-bag" onclick="addToCart(event, '${product.id}')">
                <i class="fas fa-shopping-bag"></i> Add to Bag
              </button>
            </div>
          </div>
        </div>
        <div class="product-info">
          <h3 class="product-brand">${product.brand}</h3>
          <p class="product-title">${product.title}</p>
          <div class="product-pricing">
            <span class="product-price">₹${product.price}</span>
            ${product.original_price > product.price ? `
              <span class="product-original-price">₹${product.original_price}</span>
              <span class="product-discount">(${product.discount_percentage}% OFF)</span>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Render pagination buttons
  if (paginationContainer) {
    if (totalPages <= 1) {
      paginationContainer.innerHTML = '';
      return;
    }

    let buttonsHtml = '';
    
    // Prev button
    buttonsHtml += `<button class="pagination-btn ${state.currentPage === 1 ? 'disabled' : ''}" onclick="changePage(${state.currentPage - 1})" ${state.currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i> Prev</button>`;

    // Page numbers
    const startPage = Math.max(1, state.currentPage - 2);
    const endPage = Math.min(totalPages, state.currentPage + 2);

    if (startPage > 1) {
      buttonsHtml += `<button class="pagination-btn" onclick="changePage(1)">1</button>`;
      if (startPage > 2) {
        buttonsHtml += `<span class="pagination-ellipsis">...</span>`;
      }
    }

    for (let p = startPage; p <= endPage; p++) {
      buttonsHtml += `<button class="pagination-btn ${p === state.currentPage ? 'active' : ''}" onclick="changePage(${p})">${p}</button>`;
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        buttonsHtml += `<span class="pagination-ellipsis">...</span>`;
      }
      buttonsHtml += `<button class="pagination-btn" onclick="changePage(${totalPages})">${totalPages}</button>`;
    }

    // Next button
    buttonsHtml += `<button class="pagination-btn ${state.currentPage === totalPages ? 'disabled' : ''}" onclick="changePage(${state.currentPage + 1})" ${state.currentPage === totalPages ? 'disabled' : ''}>Next <i class="fas fa-chevron-right"></i></button>`;

    paginationContainer.innerHTML = buttonsHtml;
  }
}

window.changePage = (page) => {
  state.currentPage = page;
  applyFiltersAndRender();
  const gridOffset = document.getElementById('product-section').offsetTop - 80;
  window.scrollTo({ top: gridOffset, behavior: 'smooth' });
};

// Select size in the overlay
window.selectSize = (e, btn) => {
  e.stopPropagation();
  const parent = btn.parentElement;
  parent.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
};

// ==========================================
// 8. CART LOGIC
// ==========================================

window.addToCart = (e, productId, sizeOverride = null) => {
  if (e) e.stopPropagation();
  
  if (!state.user) {
    showToast('Please login to add items to bag', 'info');
    openModal(DOM.authModal);
    return;
  }

  const product = state.products.find(p => p.id == productId);
  if (!product) return;

  let selectedSize = sizeOverride;
  
  // Try to find selected size from DOM if not provided
  if (!selectedSize) {
    const sizeContainer = document.getElementById(`sizes-${productId}`);
    if (sizeContainer) {
      const selectedBtn = sizeContainer.querySelector('.size-btn.selected');
      if (selectedBtn) {
        selectedSize = selectedBtn.textContent;
      }
    }
  }

  if (!selectedSize) {
    showToast('Please select a size first', 'warning');
    // Flash size container
    const sizeContainer = document.getElementById(`sizes-${productId}`);
    if (sizeContainer) {
      sizeContainer.style.outline = '2px solid var(--brand-pink)';
      setTimeout(() => sizeContainer.style.outline = 'none', 1000);
    }
    return;
  }

  // Check if item exists in cart with same size
  const existingItemIndex = state.cart.findIndex(item => item.id == productId && item.size === selectedSize);

  if (existingItemIndex >= 0) {
    state.cart[existingItemIndex].qty += 1;
    showToast(`Increased quantity of ${product.brand} item`, 'success');
  } else {
    state.cart.push({ ...product, size: selectedSize, qty: 1 });
    showToast('Added to your bag!', 'success');
  }

  saveState('Cart', state.cart);
  updateCartBadge();
  
  // Optional: open cart immediately
  // openCart();
};

window.removeFromCart = (index) => {
  state.cart.splice(index, 1);
  saveState('Cart', state.cart);
  updateCartBadge();
  renderCart();
  showToast('Item removed from bag', 'info');
};

window.updateQty = (index, delta) => {
  const item = state.cart[index];
  item.qty += delta;
  if (item.qty < 1) {
    removeFromCart(index);
    return;
  }
  saveState('Cart', state.cart);
  renderCart();
};

function updateCartBadge() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  DOM.cartBadge.textContent = totalItems;
  if (totalItems > 0) {
    DOM.cartBadge.classList.add('show');
  } else {
    DOM.cartBadge.classList.remove('show');
  }
}

function renderCart() {
  if (state.cart.length === 0) {
    DOM.cartEmpty.classList.remove('hidden');
    DOM.cartItemsList.innerHTML = '';
    DOM.priceSummary.classList.add('hidden');
    return;
  }

  DOM.cartEmpty.classList.add('hidden');
  DOM.priceSummary.classList.remove('hidden');

  DOM.cartItemsList.innerHTML = state.cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image_url}" alt="${item.title}" class="cart-item-img" />
      <div class="cart-item-details">
        <h4 class="cart-item-brand">${item.brand}</h4>
        <p class="cart-item-title">${item.title}</p>
        <p class="cart-item-meta">Size: ${item.size}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
          <button class="cart-remove-btn" onclick="removeFromCart(${index})">Remove</button>
        </div>
      </div>
      <div style="text-align:right;">
        <p class="cart-item-price">₹${item.price * item.qty}</p>
        ${item.original_price > item.price ? `
          <p class="cart-item-original">₹${item.original_price * item.qty}</p>
          <p class="cart-item-discount">${item.discount_percentage}% OFF</p>
        ` : ''}
      </div>
    </div>
  `).join('');

  calculateTotals();
}

function calculateTotals() {
  let totalMRP = 0;
  let totalSalePrice = 0;

  state.cart.forEach(item => {
    totalMRP += item.original_price * item.qty;
    totalSalePrice += item.price * item.qty;
  });

  const discount = totalMRP - totalSalePrice;
  const convenienceFee = totalSalePrice > 0 ? 0 : 0; // Free for now
  const finalTotal = totalSalePrice + convenienceFee;

  DOM.totalMrp.textContent = `₹${totalMRP}`;
  DOM.discountAmount.textContent = `-₹${discount}`;
  DOM.totalAmount.textContent = `₹${finalTotal}`;

  if (discount > 0) {
    DOM.savingsMsg.textContent = `You will save ₹${discount} on this order`;
    DOM.savingsMsg.classList.remove('hidden');
  } else {
    DOM.savingsMsg.classList.add('hidden');
  }

  return { totalMRP, discount, finalTotal };
}

function openCart() {
  if (!state.user) {
    showToast('Please login to view your bag', 'info');
    openModal(DOM.authModal);
    return;
  }
  closeWishlist();
  renderCart();
  DOM.overlay.classList.add('active');
  DOM.cartSidebar.classList.add('open');
}

function closeCart() {
  DOM.cartSidebar.classList.remove('open');
  DOM.overlay.classList.remove('active');
}

// ==========================================
// 9. WISHLIST LOGIC
// ==========================================

window.toggleWishlist = (e, productId) => {
  if (e) e.stopPropagation();

  if (!state.user) {
    showToast('Please login to save to wishlist', 'info');
    openModal(DOM.authModal);
    return;
  }

  const product = state.products.find(p => p.id == productId);
  if (!product) return;

  const index = state.wishlist.findIndex(item => item.id == productId);

  if (index >= 0) {
    state.wishlist.splice(index, 1);
    showToast('Removed from wishlist', 'info');
  } else {
    state.wishlist.push(product);
    showToast('Added to wishlist', 'success');
  }

  saveState('Wishlist', state.wishlist);
  updateWishlistBadge();
  
  // Re-render to update heart icons
  applyFiltersAndRender();
  
  if (DOM.wishlistSidebar.classList.contains('open')) {
    renderWishlist();
  }
};

function updateWishlistBadge() {
  const count = state.wishlist.length;
  DOM.wishlistBadge.textContent = count;
  DOM.wishlistCountBadge.textContent = count;
  if (count > 0) {
    DOM.wishlistBadge.classList.add('show');
  } else {
    DOM.wishlistBadge.classList.remove('show');
  }
}

function renderWishlist() {
  if (state.wishlist.length === 0) {
    DOM.wishlistEmpty.classList.remove('hidden');
    DOM.wishlistItemsList.innerHTML = '';
    return;
  }

  DOM.wishlistEmpty.classList.add('hidden');

  DOM.wishlistItemsList.innerHTML = state.wishlist.map((item) => `
    <div class="wishlist-item">
      <img src="${item.image_url}" alt="${item.title}" class="wishlist-item-img" />
      <div class="wishlist-item-details">
        <h4 class="cart-item-brand">${item.brand}</h4>
        <p class="cart-item-title">${item.title}</p>
        <div style="display:flex; align-items:center; gap:8px; margin-top:4px;">
          <span class="cart-item-price">₹${item.price}</span>
          ${item.original_price > item.price ? `
            <span class="cart-item-original">₹${item.original_price}</span>
          ` : ''}
        </div>
        <div class="wishlist-item-actions">
          <button class="btn-wishlist-add-bag" onclick="moveToCart('${item.id}')">MOVE TO BAG</button>
          <button class="btn-wishlist-remove" onclick="toggleWishlist(null, '${item.id}')"><i class="fas fa-trash"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

window.moveToCart = (productId) => {
  // Move default size (first one) or prompt for size
  const product = state.products.find(p => p.id == productId);
  addToCart(null, productId, product.sizes[0]); // Default to first size for simplicity in move
  toggleWishlist(null, productId); // remove from wishlist
};

function openWishlist() {
  if (!state.user) {
    showToast('Please login to view your wishlist', 'info');
    openModal(DOM.authModal);
    return;
  }
  closeCart();
  renderWishlist();
  DOM.overlay.classList.add('active');
  DOM.wishlistSidebar.classList.add('open');
}

function closeWishlist() {
  DOM.wishlistSidebar.classList.remove('open');
  DOM.overlay.classList.remove('active');
}

// ==========================================
// 10. AUTHENTICATION LOGIC
// ==========================================

function switchAuthTab(tab) {
  if (tab === 'login') {
    DOM.tabLogin.classList.add('active');
    DOM.tabSignup.classList.remove('active');
    DOM.loginForm.classList.remove('hidden');
    DOM.signupForm.classList.add('hidden');
  } else {
    DOM.tabSignup.classList.add('active');
    DOM.tabLogin.classList.remove('active');
    DOM.signupForm.classList.remove('hidden');
    DOM.loginForm.classList.add('hidden');
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-password').value;
  
  if (!email || !pass) {
    showToast('Please fill all fields', 'error');
    return;
  }

  // Mock Login Success
  state.user = {
    name: email.split('@')[0],
    email: email
  };
  saveState('User', state.user);
  
  showToast('Logged in successfully!', 'success');
  closeModal(DOM.authModal);
  updateAuthUI();
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const pass = document.getElementById('signup-password').value;
  
  if (!name || !email || !pass) {
    showToast('Please fill required fields', 'error');
    return;
  }

  // Mock Signup Success
  state.user = { name, email };
  saveState('User', state.user);
  
  showToast('Account created successfully!', 'success');
  closeModal(DOM.authModal);
  updateAuthUI();
}

function handleLogout() {
  state.user = null;
  state.cart = [];
  state.wishlist = [];
  saveState('User', null);
  saveState('Cart', []);
  saveState('Wishlist', []);
  
  updateAuthUI();
  updateCartBadge();
  updateWishlistBadge();
  applyFiltersAndRender();
  
  showToast('Logged out successfully', 'info');
}

function updateAuthUI() {
  if (state.user) {
    DOM.dropdownLoggedOut.classList.add('hidden');
    DOM.dropdownLoggedIn.classList.remove('hidden');
    DOM.userNameDisplay.textContent = state.user.name;
    DOM.userEmailDisplay.textContent = state.user.email;
    document.getElementById('profile-label').textContent = state.user.name;
  } else {
    DOM.dropdownLoggedIn.classList.add('hidden');
    DOM.dropdownLoggedOut.classList.remove('hidden');
    document.getElementById('profile-label').textContent = 'Profile';
  }
}

// ==========================================
// 11. MODAL UTILS
// ==========================================

function openModal(modalEl) {
  DOM.overlay.classList.add('active');
  modalEl.classList.add('open');
}

function closeModal(modalEl) {
  modalEl.classList.remove('open');
  if (!DOM.cartSidebar.classList.contains('open') && !DOM.wishlistSidebar.classList.contains('open')) {
    DOM.overlay.classList.remove('active');
  }
}

window.openProductModal = (productId) => {
  const product = state.products.find(p => p.id == productId);
  if (!product) return;

  const modalInner = document.getElementById('product-modal-inner');
  const sizesHtml = product.sizes.map(size => 
    `<button class="modal-size-btn" onclick="selectModalSize(event, this)">${size}</button>`
  ).join('');

  const thumbnailsHtml = product.images.map((img, idx) => `
    <img src="${img}" class="thumb-img ${idx === 0 ? 'active' : ''}" onclick="changeModalImage(this, '${img}')" />
  `).join('');

  modalInner.innerHTML = `
    <div class="product-modal-images">
      <div class="product-thumbnails">
        ${thumbnailsHtml}
      </div>
      <div class="product-modal-main-img-container">
        <img src="${product.image_url}" alt="${product.title}" class="product-modal-main-img" id="product-modal-main-img" />
      </div>
    </div>
    <div class="product-modal-info">
      <h2 class="modal-brand">${product.brand}</h2>
      <p class="modal-title">${product.title}</p>
      
      <div class="modal-rating-row">
        <div class="product-rating">
          ${product.rating} <i class="fas fa-star"></i>
        </div>
        <span style="font-size:12px; color:var(--text-tertiary)">(1.2k Ratings)</span>
      </div>
      
      <hr style="border-top:1px solid var(--gray-200); margin: 8px 0; border-bottom:none; border-left:none; border-right:none;" />
      
      <div class="modal-pricing">
        <span class="modal-price">₹${product.price}</span>
        ${product.original_price > product.price ? `
          <span class="modal-original">₹${product.original_price}</span>
          <span class="modal-discount">(${product.discount_percentage}% OFF)</span>
        ` : ''}
      </div>
      <p class="modal-tax-note">inclusive of all taxes</p>
      
      <div class="modal-size-section" style="margin-top: 16px;">
        <h4>Select Size</h4>
        <div class="modal-sizes" id="modal-sizes-${product.id}">
          ${sizesHtml}
        </div>
      </div>
      
      <div class="modal-actions">
        <button class="modal-add-bag" onclick="addFromModal(event, '${product.id}')">
          <i class="fas fa-shopping-bag"></i> ADD TO BAG
        </button>
        <button class="modal-wishlist" onclick="toggleWishlist(event, '${product.id}')">
          <i class="far fa-heart"></i> WISHLIST
        </button>
      </div>
    </div>
  `;

  openModal(document.getElementById('product-modal'));
};

window.selectModalSize = (e, btn) => {
  const parent = btn.parentElement;
  parent.querySelectorAll('.modal-size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
};

window.addFromModal = (e, productId) => {
  const sizeContainer = document.getElementById(`modal-sizes-${productId}`);
  const selectedBtn = sizeContainer.querySelector('.modal-size-btn.selected');
  
  if (!selectedBtn) {
    showToast('Please select a size', 'warning');
    return;
  }
  
  addToCart(null, productId, selectedBtn.textContent);
  closeModal(document.getElementById('product-modal'));
};

window.changeModalImage = (thumb, url) => {
  document.querySelectorAll('.thumb-img').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
  document.getElementById('product-modal-main-img').src = url;
};


// ==========================================
// 12. CHECKOUT FLOW
// ==========================================

function openCheckout() {
  if (state.cart.length === 0) return;
  closeCart();
  renderAddressList();
  goToCheckoutStep(1);
  openModal(DOM.checkoutModal);
}

function goToCheckoutStep(step) {
  // Update indicators
  [DOM.stepInd1, DOM.stepInd2, DOM.stepInd3].forEach((el, idx) => {
    el.classList.remove('active', 'completed');
    if (idx + 1 < step) el.classList.add('completed');
    if (idx + 1 === step) el.classList.add('active');
  });

  document.querySelectorAll('.step-connector').forEach((el, idx) => {
    el.classList.toggle('completed', idx + 1 < step);
  });

  // Show content
  DOM.step1.classList.add('hidden');
  DOM.step2.classList.add('hidden');
  DOM.step3.classList.add('hidden');

  if (step === 1) {
    DOM.step1.classList.remove('hidden');
  } else if (step === 2) {
    renderOrderSummary();
    DOM.step2.classList.remove('hidden');
  } else if (step === 3) {
    const { finalTotal } = calculateTotals();
    DOM.payTotalDisplay.textContent = `₹${finalTotal}`;
    DOM.step3.classList.remove('hidden');
  }
}

function renderAddressList() {
  if (state.addresses.length === 0) {
    DOM.addressList.innerHTML = '<p style="color:var(--text-tertiary); font-size:13px; margin-bottom:16px;">No saved addresses. Please add a new one.</p>';
    DOM.addAddressForm.classList.remove('hidden');
    return;
  }

  DOM.addressList.innerHTML = state.addresses.map((addr, idx) => `
    <label class="address-card ${idx === 0 ? 'selected' : ''}">
      <input type="radio" name="address_select" value="${idx}" class="address-radio" ${idx === 0 ? 'checked' : ''} onchange="selectAddress(this)" />
      <div class="address-card-content">
        <span class="address-card-name">${addr.name}</span>
        <span class="address-card-type">${addr.type}</span>
        <p class="address-card-text">${addr.line1}, ${addr.line2 ? addr.line2 + ', ' : ''}${addr.city}, ${addr.state} - ${addr.pincode}</p>
        <p class="address-card-phone">Mobile: <strong>${addr.phone}</strong></p>
      </div>
    </label>
  `).join('');
}

window.selectAddress = (radio) => {
  document.querySelectorAll('.address-card').forEach(c => c.classList.remove('selected'));
  radio.closest('.address-card').classList.add('selected');
};

function handleAddAddress(e) {
  e.preventDefault();
  const newAddr = {
    name: document.getElementById('addr-name').value,
    phone: document.getElementById('addr-phone').value,
    line1: document.getElementById('addr-line1').value,
    line2: document.getElementById('addr-line2').value,
    city: document.getElementById('addr-city').value,
    state: document.getElementById('addr-state').value,
    pincode: document.getElementById('addr-pincode').value,
    type: document.getElementById('addr-type').value
  };

  state.addresses.push(newAddr);
  saveState('Addresses', state.addresses);
  
  DOM.addAddressForm.reset();
  DOM.addAddressForm.classList.add('hidden');
  renderAddressList();
  showToast('Address saved successfully', 'success');
}

function renderOrderSummary() {
  DOM.orderSummaryList.innerHTML = state.cart.map(item => `
    <div class="order-summary-item">
      <img src="${item.image_url}" class="order-summary-img" />
      <div class="order-summary-details">
        <div class="order-summary-brand">${item.brand}</div>
        <div style="font-size:12px; color:var(--text-secondary);">${item.title}</div>
        <div style="font-size:12px; color:var(--text-tertiary); margin-top:4px;">Size: ${item.size} | Qty: ${item.qty}</div>
      </div>
      <div style="font-weight:700;">₹${item.price * item.qty}</div>
    </div>
  `).join('');

  const totals = calculateTotals();
  DOM.osItemsTotal.textContent = `₹${totals.totalMRP}`;
  DOM.osDiscount.textContent = `-₹${totals.discount}`;
  DOM.osTotal.textContent = `₹${totals.finalTotal}`;
}

function handlePaymentSubmit() {
  // Simulate processing
  const btn = DOM.payNowBtn;
  const originalText = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
    
    // Clear cart
    state.cart = [];
    saveState('Cart', []);
    updateCartBadge();
    
    closeModal(DOM.checkoutModal);
    
    // Show Success Modal
    DOM.successOrderId.textContent = `Order ID: #MYN${Math.floor(Math.random() * 1000000000)}`;
    openModal(DOM.successModal);
    
  }, 1500);
}


// ==========================================
// 13. TOAST SYSTEM
// ==========================================
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = 'toast';
  
  let iconClass = 'fas fa-info-circle info';
  if (type === 'success') iconClass = 'fas fa-check-circle success';
  if (type === 'error') iconClass = 'fas fa-exclamation-circle error';
  if (type === 'warning') iconClass = 'fas fa-exclamation-triangle warning';

  toast.innerHTML = `
    <i class="${iconClass} toast-icon"></i>
    <span>${message}</span>
  `;

  DOM.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('dismissing');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3000);
}

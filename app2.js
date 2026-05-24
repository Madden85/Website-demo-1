/* =========================================================
   APP2.JS — TEMPAT EDIT INFO CUSTOMER
   Tukar bahagian ini sahaja bila ada customer baru.
   Lepas edit, save file dan upload semula ke Netlify.
========================================================= */

window.SITE_DATA = {
  business: {
    name: "Warung Kak Ani",
    tagline: "Menu sarapan & makan tengah hari homemade",
    shortDescription: "Nasi lemak panas, lauk kampung dan minuman sejuk. Order awal untuk pickup atau delivery area berdekatan.",
    logoText: "WKA",
    whatsapp: "60123456789", // Format Malaysia: 60 + nombor tanpa 0. Contoh: 60123456789
    location: "Shah Alam, Selangor",
    operatingHours: "Isnin - Sabtu, 7.00 pagi - 3.00 petang",
    deliveryArea: "Seksyen 7, Seksyen 13, Padang Jawa & area berdekatan",
    heroImage: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1200&q=80"
  },

  theme: {
    primaryColor: "#16a34a",
    secondaryColor: "#f97316",
    backgroundColor: "#fffaf2",
    cardColor: "#ffffff",
    textColor: "#1f2937",
    buttonTextColor: "#ffffff"
  },

  promo: {
    active: true,
    badge: "Promo Hari Ini",
    title: "Set Lunch Jimat",
    text: "Nasi Lemak Ayam + Teh Ais hanya RM10.90. Terhad untuk hari ini sahaja.",
    buttonText: "Order Promo Sekarang"
  },

  social: {
    tiktok: "https://www.tiktok.com/",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    shopee: ""
  },

  products: [
    {
      name: "Nasi Lemak Biasa",
      category: "Nasi",
      price: "RM4.00",
      oldPrice: "",
      desc: "Sambal homemade, telur, ikan bilis dan kacang.",
      image: "https://images.unsplash.com/photo-1626776876729-bab4369a5a5a?auto=format&fit=crop&w=900&q=80",
      badge: "Best Seller",
      available: true
    },
    {
      name: "Nasi Lemak Ayam Goreng",
      category: "Nasi",
      price: "RM8.00",
      oldPrice: "RM9.00",
      desc: "Ayam goreng panas, sambal, telur dan timun.",
      image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?auto=format&fit=crop&w=900&q=80",
      badge: "Popular",
      available: true
    },
    {
      name: "Mee Goreng Kampung",
      category: "Mee",
      price: "RM6.50",
      oldPrice: "",
      desc: "Mee goreng style kampung, pedas sederhana.",
      image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&w=900&q=80",
      badge: "",
      available: true
    },
    {
      name: "Ayam Penyet Set",
      category: "Set Makan Tengah Hari",
      price: "RM12.00",
      oldPrice: "RM14.00",
      desc: "Nasi putih, ayam penyet, sambal, sup dan ulam.",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
      badge: "Promo",
      available: true
    },
    {
      name: "Teh Ais",
      category: "Minuman",
      price: "RM2.50",
      oldPrice: "",
      desc: "Teh ais kaw dan sejuk.",
      image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=80",
      badge: "",
      available: true
    },
    {
      name: "Milo Ais",
      category: "Minuman",
      price: "RM3.50",
      oldPrice: "",
      desc: "Milo ais pekat dan creamy.",
      image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=900&q=80",
      badge: "",
      available: false
    }
  ],

  testimonials: [
    {
      name: "Aina",
      text: "Nasi lemak sedap, sambal memang padu. Repeat order!"
    },
    {
      name: "Faiz",
      text: "Order untuk office, semua puas hati. Delivery pun cepat."
    }
  ],

  faq: [
    {
      question: "Macam mana nak order?",
      answer: "Tekan button WhatsApp pada produk atau button Order Sekarang."
    },
    {
      question: "Boleh delivery?",
      answer: "Boleh untuk area berdekatan. Caj delivery ikut lokasi."
    },
    {
      question: "Boleh pre-order?",
      answer: "Boleh. Sila WhatsApp kami sekurang-kurangnya 1 hari awal."
    }
  ],

  orderMessage: {
    general: "Hi, saya berminat nak order dari Warung Kak Ani. Boleh bagi info lanjut?",
    productPrefix: "Hi, saya nak order"
  }
};

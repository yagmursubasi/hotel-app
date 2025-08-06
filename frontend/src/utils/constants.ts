export const sortOptions = [
  {
    label: "Seçiniz",
    value: "",
  },
  {
    label: "Artan Fiyat",
    value: "price-asc", // küçükten büyüğe
  },
  {
    label: "Azalan Fiyat",
    value: "price-desc", // büyükten küçüğe
  },
  {
    label: "Yüksek Puanlı",
    value: "rating-desc", // ✅ yüksekten düşüğe
  },
  {
    label: "Düşük Puanlı",
    value: "rating-asc", // ✅ düşükten yükseğe
  },
];

export const initialValues = {
  name: "",
  location: "",
  address: "",
  description: "",
  amenities: "",
  rating: "",
  price_per_night: "",
  availability: false,
};
export const inputs = [
  {
    label: "Başlık",
    name: "name",
    placeholder: "Seaside Villa",
  },
  {
    label: "Lokasyon",
    name: "location",
    placeholder: "Ankara, Türkiye",
  },
  {
    label: "Adres",
    name: "address",
    placeholder: "123 Beach Road",
  },
  {
    label: "Açıklama",
    name: "description",
    placeholder: "Deniz manzaralı villa",
  },
  {
    label: "Olanaklar",
    name: "amenities",
    placeholder: "WiFi, Havuz, Klima",
  },
  {
    label: "Puan",
    name: "rating",
    placeholder: "4.5",
    type: "number",
  },
  {
    label: "Gecelik Fiyat",
    name: "price_per_night",
    placeholder: "150$",
    type: "number",
  },
  {
    label: "Uygunluk (Şuan müsait oda var mı ?)",
    name: "availability",
    placeholder: "",
    type: "checkbox",
  },
];

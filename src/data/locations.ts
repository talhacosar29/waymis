export const location = {
  name: "WAYMIS Tost & Coffee",
  brandLine: "WAYMIS Cafe",
  neighborhood: "Murat Reis",
  district: "Üsküdar",
  city: "İstanbul",
  postalCode: "34674",
  street: "Selam-ı Ali Efendi Cd.",
  streetNumber: "No: 134",
  addressLine: "Murat Reis, Selam-ı Ali Efendi Cd. No: 134",
  addressFull: "Murat Reis, Selam-ı Ali Efendi Cd. No: 134, 34674 Üsküdar / İstanbul",
  phoneDisplay: "0531 240 39 20",
  phoneTel: "+905312403920",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=WAYMIS%20Tost%20Coffee%20Selami%20Ali%20Efendi%20Caddesi%20134%20%C3%9Csk%C3%BCdar",
  hoursNote: "Tatil günlerinde saatler değişebilir.",
  hoursShort: "Her gün 07:00 – 22:00",
  hours: [
    { days: "Pazartesi – Çarşamba", open: "07:00", close: "22:00" },
    { days: "Perşembe", open: "07:00", close: "21:30" },
    { days: "Cuma – Cumartesi", open: "07:00", close: "22:00" },
    { days: "Pazar", open: "07:00", close: "22:30" },
  ],
  openingHoursSpecification: [
    { dayOfWeek: ["Monday", "Tuesday", "Wednesday"], opens: "07:00", closes: "22:00" },
    { dayOfWeek: "Thursday", opens: "07:00", closes: "21:30" },
    { dayOfWeek: ["Friday", "Saturday"], opens: "07:00", closes: "22:00" },
    { dayOfWeek: "Sunday", opens: "07:00", closes: "22:30" },
  ],
} as const;

export const locations = [location];

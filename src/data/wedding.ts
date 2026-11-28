export interface WeddingStoryItem {
  year: string;
  title: string;
  description: string;
}

export interface WeddingEventDetail {
  title: string;
  subtitle: string;
  dayName: string;
  dayNumber: string;
  monthYear: string;
  time: string;
  locationName: string;
  address: string;
  mapsUrl: string;
  notes?: string;
}

export interface BankAccountItem {
  holder: string;
  bank: string;
  accountNumber: string;
  currency: string;
  qrImage?: string;
}

export interface GuestInfo {
  code?: string;
  greeting: string;
  name: string;
  guest_quota: number;
}

export interface WeddingData {
  couple: {
    groom: string;
    groomFullName: string;
    groomOrder: string;
    groomParents: string;
    groomInstagram?: string;
    groomPhoto: string;
    bride: string;
    brideFullName: string;
    brideOrder: string;
    brideParents: string;
    brideInstagram?: string;
    bridePhoto: string;
    display: string;
  };
  date: {
    iso: string;
    display: string;
    shortTime: string;
    countdownTarget: string;
    googleCalendarUrl: string;
  };
  venue: string;
  city: string;
  venueAddress: string;
  dresscode: string;
  quote: {
    verse: string;
    text: string;
  };
  story: WeddingStoryItem[];
  events: WeddingEventDetail[];
  bankAccounts: BankAccountItem[];
  gallery: {
    src: string;
    alt: string;
  }[];
  youtube: {
    videoId: string;
  };
  localAudio: {
    src: string;
    title: string;
  };
}

export const weddingData: WeddingData = {
  couple: {
    groom: 'Jeremy',
    groomFullName: 'Jeremy Moses Krisdiantoro',
    groomOrder: 'Putra dari',
    groomParents: 'Bpk. Krisdiantoro & Ibu Ibunda Mempelai Pria',
    groomInstagram: 'jeremymosesk',
    groomPhoto: '/assets/images/groom-portrait.svg',
    bride: 'Sylvania',
    brideFullName: 'Sylvania Kathryn',
    brideOrder: 'Putri dari',
    brideParents: 'Bpk. Ayahanda Mempelai Wanita & Ibu Ibunda Mempelai Wanita',
    brideInstagram: 'sylvaniakathryn',
    bridePhoto: '/assets/images/bride-portrait.svg',
    display: 'Jeremy & Sylvania',
  },
  date: {
    iso: '2027-02-27T10:00:00+07:00',
    display: 'Sabtu, 27 Februari 2027',
    shortTime: '27 Februari 2027 | 10:00 WIB',
    countdownTarget: '2027-02-27T10:00:00+07:00',
    googleCalendarUrl:
      'https://www.google.com/calendar/render?action=TEMPLATE&text=The+Wedding+of+Jeremy+%26+Sylvania&dates=20270227T100000%2F20270227T210000&ctz=Asia%2FJakarta&location=Grand+Ballroom+Cendana%2C+Jakarta',
  },
  venue: 'Grand Ballroom Cendana',
  city: 'Jakarta Pusat',
  venueAddress: 'Jl. Jenderal Sudirman Kav. 21, Jakarta Pusat',
  dresscode: 'Midnight Blue, Sky Pastel, & Royal Formal Attire',
  quote: {
    verse: 'Genesis 2:24',
    text: 'Therefore a man shall leave his father and his mother and hold fast to his wife, and they shall become one flesh.',
  },
  story: [
    {
      year: '11 Mei 2024',
      title: 'When Two Worlds Collide',
      description:
        'Sylvania hadir di persekutuan Young Adults dan duduk tepat di samping Jeremy. Dari diskusi singkat malam itu, obrolan hangat mengalir menjadi awal yang tak terduga.',
    },
    {
      year: '01 Agustus 2024',
      title: 'We Found The Rhythm',
      description:
        'Dari kunjungan museum hingga percakapan larut malam di bawah langit berbintang, rasa nyaman tumbuh alami hingga Jeremy menyatakan perasaannya pada hari ini.',
    },
    {
      year: '05 Juli 2026',
      title: 'A Promise Carved In Time',
      description:
        'Dengan hati yang mantap dan doa restu keluarga, Jeremy berlutut memohon Sylvania menjadi pendamping hidupnya—dan sebuah jawaban “Yes” membuka babak baru selamanya.',
    },
    {
      year: '27 Februari 2027',
      title: 'This Love Led Us Home',
      description:
        'Hari di mana kami mengikat janji suci pernikahan di hadapan Tuhan, keluarga, dan sahabat tercinta untuk melangkah bersama sebagai satu.',
    },
  ],
  events: [
    {
      title: 'Holy Matrimony',
      subtitle: 'Pemberkatan Nikah',
      dayName: 'Sabtu',
      dayNumber: '27',
      monthYear: 'Februari 2027',
      time: '10:00 - 12:30 WIB',
      locationName: 'Gereja Presbyterian / Chapel',
      address: 'Jl. Boulevard Raya No. 27, Jakarta Selatan',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jakarta+Selatan',
      notes: 'Prosesi pemberkatan nikah khidmat bersama keluarga dan kerabat terdekat.',
    },
    {
      title: 'Wedding Reception',
      subtitle: 'Resepsi Pernikahan',
      dayName: 'Sabtu',
      dayNumber: '27',
      monthYear: 'Februari 2027',
      time: '18:30 - 21:00 WIB',
      locationName: 'Grand Ballroom Cendana',
      address: 'Jl. Jenderal Sudirman Kav. 21, Jakarta Pusat',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Grand+Ballroom+Jakarta',
      notes: 'Perayaan makan malam penuh sukacita dan ramah tamah bersama kedua mempelai.',
    },
  ],
  bankAccounts: [
    {
      holder: 'Jeremy Moses Krisdiantoro',
      bank: 'BCA',
      accountNumber: '5271829381',
      currency: 'IDR',
    },
    {
      holder: 'Sylvania Kathryn',
      bank: 'BCA',
      accountNumber: '5270482674',
      currency: 'IDR',
    },
    {
      holder: 'Jeremy Moses Krisdiantoro',
      bank: 'DBS',
      accountNumber: '2727154455',
      currency: 'SGD',
    },
  ],
  gallery: [
    { src: '/assets/images/gallery-1.svg', alt: 'Starry Night Promise — Jeremy & Sylvania' },
    { src: '/assets/images/gallery-2.svg', alt: 'Written in the Stars — Jeremy & Sylvania' },
    { src: '/assets/images/gallery-3.svg', alt: 'Moonlit Royal Waltz — Jeremy & Sylvania' },
    { src: '/assets/images/gallery-4.svg', alt: 'Castle Under Starlight — Jeremy & Sylvania' },
    { src: '/assets/images/gallery-5.svg', alt: 'Forever & Always — Jeremy & Sylvania' },
  ],
  youtube: {
    videoId: '2Vv-BfVoq4g',
  },
  localAudio: {
    src: '/assets/audio/romantic-placeholder.mp3',
    title: "Can't Help Falling in Love (Acoustic)",
  },
};

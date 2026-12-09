/**
 * CENTRAL WEDDING CONFIGURATION
 * Every editable detail of the invitation lives here.
 * Couple: Syeda Wafa Zahra & Syed M. Irtaza Amar (W & I)
 */

import musicFile from "@/assets/music.mp3";

export type WeddingEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  venue: string;
  icon: "crescent" | "rings" | "lantern" | "dinner";
};

export const wedding = {
  bride: {
    firstName: "Wafa",
    fullName: "Syeda Wafa Zahra",
    /** Optional line under her name in the hero, e.g. "Daughter of Mr. ... & Mrs. ..." */
    parents: "",
  },

  groom: {
    firstName: "Irtaza",
    fullName: "Syed M. Irtaza Amar",
    /** Optional line under his name in the hero, e.g. "Son of Mr. ... & Mrs. ..." */
    parents: "",
  },

  initials: "W & I",

  /** Human readable date + time */
  date: "Saturday, 19 December 2026",

  dayName: "Saturday",
  dayNumber: "19",
  monthName: "December",
  year: "2026",

  time: "Arrival 1:00 PM · Nikkah at 1:30 PM sharp",

  /** Used by countdown + calendar (ceremony start; end time is an assumption) */
  dateISO: "2026-12-19T13:30:00",
  endISO: "2026-12-19T16:00:00",

  welcomeLine: "Together with our families",

  welcomeTitle: "Nikkah Ceremony",

  welcomeJoin: "of",

  venue: {
    name: "Anjuman-e-Mohammadi",
    address: "94 E/1 Hali Road, Block E1, Gulberg III, Lahore, Pakistan",
    mapsQuery:
      "Anjuman-e-Mohammadi, 94 E/1 Hali Road, Block E1, Gulberg III, Lahore",
  },

  events: [
    {
      id: "arrival",
      title: "Arrival",
      date: "Saturday, 19 December 2026",
      time: "1:00 PM",
      description: "Guests arrive at the venue.",
      venue: "Anjuman-e-Mohammadi, Gulberg III, Lahore",
      icon: "lantern",
    },
    {
      id: "nikah",
      title: "Nikah Ceremony Begins",
      date: "Saturday, 19 December 2026",
      time: "1:30 PM",
      description: "The Nikah ceremony starts.",
      venue: "Anjuman-e-Mohammadi, Gulberg III, Lahore",
      icon: "crescent",
    },
  ] satisfies WeddingEvent[],

  dressCode: {
    style: "Elegant, Modest",
    description: "We invite you to celebrate with us.",

    colors: [
      { name: "Cream", hex: "#F5ECD7" },
      { name: "Champagne Gold", hex: "#D4AF37" },
      { name: "Antique Gold", hex: "#B8913A" },
      { name: "Bronze", hex: "#8C6239" },
      { name: "Maroon", hex: "#6D1A2A" },
    ],
  },

  /** Invitation sentence, split so the hosts' names can be bold */
  invitation: {
    intro: "With hearts full of joy and gratitude,",
    hosts: "Mr. and Mrs. Syed Rafaqat Hussain",
    body: "request the honour of your presence at the Nikah ceremony of",
  },

  /** Surah Ar-Rum 30:21 (Sahih International translation) */
  quote:
    "And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.",

  quoteSource: "Surah Ar-Rum 30:21",

  guestInformation: [
    {
      title: "Arrival",
      body: "Guests are kindly requested to arrive by 1:00 PM. The Nikkah ceremony will begin at 1:30 PM sharp.",
    },

    {
      title: "Dress Code",
      body: "Elegant, modest attire in golden, cream, bronze and maroon tones is warmly encouraged.",
    },

    {
      title: "Photography",
      body: "We would love for you to be present in the moment. Kindly avoid flash photography during the Nikkah.",
    },

    {
      title: "Gifts",
      body: "Your presence and prayers are the greatest gift we could ask for.",
    },
  ],

  /** Background music: very light, slow Arabic instrumental (no lyrics) */
  musicSrc: musicFile,

  footer: {
    signOff: "With Love & Gratitude,",
    thanks:
      "We look forward to celebrating this blessed beginning with you.",
  },
} as const;

export type Wedding = typeof wedding;
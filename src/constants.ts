import { type ZodiacSign, type ZodiacData, type CompatibilityMatrix } from './types';

export const ZODIAC_DATA: ZodiacData[] = [
  { sign: "Aries", start: "03-21", end: "04-19", cusp_start: "03-20", cusp_end: "03-22" },
  { sign: "Taurus", start: "04-20", end: "05-20", cusp_start: "04-19", cusp_end: "04-21" },
  { sign: "Gemini", start: "05-21", end: "06-20", cusp_start: "05-20", cusp_end: "05-22" },
  { sign: "Cancer", start: "06-21", end: "07-22", cusp_start: "06-20", cusp_end: "06-22" },
  { sign: "Leo", start: "07-23", end: "08-22", cusp_start: "07-22", cusp_end: "07-24" },
  { sign: "Virgo", start: "08-23", end: "09-22", cusp_start: "08-22", cusp_end: "08-24" },
  { sign: "Libra", start: "09-23", end: "10-22", cusp_start: "09-22", cusp_end: "09-24" },
  { sign: "Scorpio", start: "10-23", end: "11-21", cusp_start: "10-22", cusp_end: "10-24" },
  { sign: "Sagittarius", start: "11-22", end: "12-21", cusp_start: "11-21", cusp_end: "11-23" },
  { sign: "Capricorn", start: "12-22", end: "01-19", cusp_start: "12-21", cusp_end: "12-23" },
  { sign: "Aquarius", start: "01-20", "end": "02-18", cusp_start: "01-19", cusp_end: "01-21" },
  { sign: "Pisces", start: "02-19", end: "03-20", cusp_start: "02-18", cusp_end: "02-20" }
];

export const COMPATIBILITY_MATRIX: CompatibilityMatrix = {
  "Aries": { "Aries": 70, "Taurus": 50, "Gemini": 85, "Cancer": 45, "Leo": 95, "Virgo": 55, "Libra": 80, "Scorpio": 60, "Sagittarius": 90, "Capricorn": 40, "Aquarius": 85, "Pisces": 50 },
  "Taurus": { "Aries": 50, "Taurus": 80, "Gemini": 60, "Cancer": 90, "Leo": 55, "Virgo": 95, "Libra": 75, "Scorpio": 90, "Sagittarius": 40, "Capricorn": 95, "Aquarius": 45, "Pisces": 90 },
  "Gemini": { "Aries": 85, "Taurus": 60, "Gemini": 75, "Cancer": 50, "Leo": 85, "Virgo": 70, "Libra": 95, "Scorpio": 45, "Sagittarius": 90, "Capricorn": 40, "Aquarius": 95, "Pisces": 65 },
  "Cancer": { "Aries": 45, "Taurus": 90, "Gemini": 50, "Cancer": 80, "Leo": 60, "Virgo": 85, "Libra": 65, "Scorpio": 95, "Sagittarius": 40, "Capricorn": 75, "Aquarius": 45, "Pisces": 95 },
  "Leo": { "Aries": 95, "Taurus": 55, "Gemini": 85, "Cancer": 60, "Leo": 80, "Virgo": 55, "Libra": 90, "Scorpio": 50, "Sagittarius": 95, "Capricorn": 45, "Aquarius": 75, "Pisces": 65 },
  "Virgo": { "Aries": 55, "Taurus": 95, "Gemini": 70, "Cancer": 85, "Leo": 55, "Virgo": 85, "Libra": 70, "Scorpio": 90, "Sagittarius": 45, "Capricorn": 95, "Aquarius": 50, "Pisces": 85 },
  "Libra": { "Aries": 80, "Taurus": 75, "Gemini": 95, "Cancer": 65, "Leo": 90, "Virgo": 70, "Libra": 80, "Scorpio": 60, "Sagittarius": 90, "Capricorn": 55, "Aquarius": 95, "Pisces": 75 },
  "Scorpio": { "Aries": 60, "Taurus": 90, "Gemini": 45, "Cancer": 95, "Leo": 50, "Virgo": 90, "Libra": 60, "Scorpio": 85, "Sagittarius": 55, "Capricorn": 90, "Aquarius": 40, "Pisces": 95 },
  "Sagittarius": { "Aries": 90, "Taurus": 40, "Gemini": 90, "Cancer": 40, "Leo": 95, "Virgo": 45, "Libra": 90, "Scorpio": 55, "Sagittarius": 80, "Capricorn": 50, "Aquarius": 95, "Pisces": 60 },
  "Capricorn": { "Aries": 40, "Taurus": 95, "Gemini": 40, "Cancer": 75, "Leo": 45, "Virgo": 95, "Libra": 55, "Scorpio": 90, "Sagittarius": 50, "Capricorn": 85, "Aquarius": 65, "Pisces": 80 },
  "Aquarius": { "Aries": 85, "Taurus": 45, "Gemini": 95, "Cancer": 45, "Leo": 75, "Virgo": 50, "Libra": 95, "Scorpio": 40, "Sagittarius": 95, "Capricorn": 65, "Aquarius": 85, "Pisces": 70 },
  "Pisces": { "Aries": 50, "Taurus": 90, "Gemini": 65, "Cancer": 95, "Leo": 65, "Virgo": 85, "Libra": 75, "Scorpio": 95, "Sagittarius": 60, "Capricorn": 80, "Aquarius": 70, "Pisces": 85 }
};

export const ROLES = ["Manager", "Developer", "Tester", "Designer"] as const;

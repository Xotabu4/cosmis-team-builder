export type ZodiacSign = 
  | "Aries" | "Taurus" | "Gemini" | "Cancer" 
  | "Leo" | "Virgo" | "Libra" | "Scorpio" 
  | "Sagittarius" | "Capricorn" | "Aquarius" | "Pisces";

export interface ZodiacData {
  sign: ZodiacSign;
  start: string; // MM-DD
  end: string;   // MM-DD
  cusp_start: string;
  cusp_end: string;
}

export type CompatibilityMatrix = Record<ZodiacSign, Record<ZodiacSign, number>>;

export type Role = "Manager" | "Developer" | "Tester" | "Designer";

export interface Colleague {
  id: string;
  name: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm
  role: Role;
  primarySign: ZodiacSign;
  secondarySign?: ZodiacSign;
}

export interface Team {
  id: string;
  name: string;
  members: Colleague[];
  averageCompatibility: number;
}

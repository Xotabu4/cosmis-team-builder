import { ZODIAC_DATA, COMPATIBILITY_MATRIX } from './constants';
import { type ZodiacSign, type Colleague } from './types';

function dateToMonthDay(date: Date): string {
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${month}-${day}`;
}

export function getZodiacSigns(birthDate: string): { primary: ZodiacSign; secondary?: ZodiacSign } {
  const date = new Date(birthDate);
  const md = dateToMonthDay(date);

  let primary: ZodiacSign = "Aries";
  let secondary: ZodiacSign | undefined = undefined;

  // Find primary sign
  // Special case for Capricorn spanning year end
  const isCap = (md >= "12-22" || md <= "01-19");
  if (isCap) {
    primary = "Capricorn";
  } else {
    for (const data of ZODIAC_DATA) {
      if (md >= data.start && md <= data.end) {
        primary = data.sign;
        break;
      }
    }
  }

  // Check if date is in any cusp range
  // A date is in a cusp if it's between cusp_start and cusp_end of a sign
  // AND it's not the "pure" center of the sign.
  // Actually, the user provided cusp_start and cusp_end for each sign.
  // Let's find all signs where the date falls into their cusp range.
  const signsInCusp = ZODIAC_DATA.filter(data => {
    if (data.sign === "Capricorn") {
      return md >= "12-21" && md <= "12-23" || md >= "01-18" && md <= "01-20";
    }
    return md >= data.cusp_start && md <= data.cusp_end;
  });

  if (signsInCusp.length > 1) {
    // If it's in multiple cusps, we have a primary and secondary
    // The primary is the one it's actually in (already found)
    // The secondary is the other one
    const other = signsInCusp.find(s => s.sign !== primary);
    if (other) secondary = other.sign;
  } else if (signsInCusp.length === 1 && signsInCusp[0].sign !== primary) {
    // This case might happen if the date is in the cusp of a sign but technically belongs to the previous/next sign
    secondary = signsInCusp[0].sign;
  }

  return { primary, secondary };
}

export function calculateCompatibility(a: Colleague, b: Colleague): number {
  const getScore = (s1: ZodiacSign, s2: ZodiacSign) => COMPATIBILITY_MATRIX[s1][s2];

  if (!a.secondarySign && !b.secondarySign) {
    return getScore(a.primarySign, b.primarySign);
  }

  // If either has a cusp, we average the scores
  // Logic: final_score = (compatibility(signA, signB) + compatibility(neighbourSign, signB)) / 2
  // If both have cusps, it gets more complex, but let's follow the simple averaging logic
  
  let scores: number[] = [];
  
  const signsA = [a.primarySign];
  if (a.secondarySign) signsA.push(a.secondarySign);
  
  const signsB = [b.primarySign];
  if (b.secondarySign) signsB.push(b.secondarySign);

  for (const sA of signsA) {
    for (const sB of signsB) {
      scores.push(getScore(sA, sB));
    }
  }

  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

export function calculateTeamCompatibility(members: Colleague[]): number {
  if (members.length < 2) return 100;
  
  let totalScore = 0;
  let pairs = 0;

  for (let i = 0; i < members.length; i++) {
    for (let j = i + 1; j < members.length; j++) {
      totalScore += calculateCompatibility(members[i], members[j]);
      pairs++;
    }
  }

  return totalScore / pairs;
}

export type KzIinGender = "m" | "f";

export function generateKzIIN(options?: {
  gender?: KzIinGender;
  birthDate?: Date;
}): string {
  const gender = options?.gender ?? (Math.random() < 0.5 ? "m" : "f");

  const birthDate =
    options?.birthDate ??
    new Date(
      1970 + Math.floor(Math.random() * 36),
      Math.floor(Math.random() * 12),
      1 + Math.floor(Math.random() * 28)
    );

  const yyyy = birthDate.getFullYear();
  const yy = String(yyyy).slice(2);
  const mm = String(birthDate.getMonth() + 1).padStart(2, "0");
  const dd = String(birthDate.getDate()).padStart(2, "0");

  let centuryGenderDigit: number;
  if (yyyy >= 1800 && yyyy <= 1899) {
    centuryGenderDigit = gender === "m" ? 1 : 2;
  } else if (yyyy >= 1900 && yyyy <= 1999) {
    centuryGenderDigit = gender === "m" ? 3 : 4;
  } else {
    centuryGenderDigit = gender === "m" ? 5 : 6;
  }

  const serial = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  const first11 = `${yy}${mm}${dd}${centuryGenderDigit}${serial}`;

  const digits = first11.split("").map(Number);

  const w1 = [1,2,3,4,5,6,7,8,9,10,11];
  const w2 = [3,4,5,6,7,8,9,10,11,1,2];

  const calc = (w: number[]) =>
    digits.reduce((s, d, i) => s + d * w[i], 0) % 11;

  let control = calc(w1);
  if (control === 10) control = calc(w2);
  if (control === 10) control = 0;

  return first11 + control;
}

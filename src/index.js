// Turkish national ID (TC Kimlik No) validation.
export function validateTckn(value) {
  const s = value.replace(/ /g, "");
  if (!/^[0-9]{11}$/.test(s)) return { valid: false, reason: "must be 11 digits" };
  const d = s.split("").map(Number);
  if (d[0] === 0) return { valid: false, reason: "cannot start with 0" };
  const tenth = ((((d[0] + d[2] + d[4] + d[6] + d[8]) * 7 - (d[1] + d[3] + d[5] + d[7])) % 10) + 10) % 10;
  if (d[9] !== tenth) return { valid: false, reason: "10th digit does not match", expected_digit: tenth };
  const eleventh = d.slice(0, 10).reduce((a, b) => a + b, 0) % 10;
  if (d[10] !== eleventh) return { valid: false, reason: "11th digit does not match", expected_digit: eleventh };
  return { valid: true, reason: null };
}

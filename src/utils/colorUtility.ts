export function modifyColor(
  toBeModifiedColor: string,
  h: number = 1,
  s: number = 1,
  l: number = 1,
): string {
  const toBeModifiedColorHsl = hexToHsl(toBeModifiedColor);
  const hString = toBeModifiedColorHsl.h * h;
  const sString = s ?? toBeModifiedColorHsl.s;
  const lString = l ?? toBeModifiedColorHsl.l;
  return `hsl(${hString}, ${sString}%, ${lString}%)`;
}

//
//
//
//
//
//
//
//
// VON CLAUDE GESCHRIEBEN
// ES IST EINE HELFER KLASSE UM HEX FARBEN IN HSL ZU ÄNDERN

export type HslColor = {
  h: number; // hue: 0–360 (position on the color wheel)
  s: number; // saturation: 0–100 (%)
  l: number; // lightness: 0–100 (%)
};

// Turns a hex color like "#CA3A31" into { h, s, l }.
export function hexToHsl(hex: string): HslColor {
  // Read the red, green and blue parts (2 hex digits each) as 0–1.
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const difference = max - min;

  const l = (max + min) / 2;

  // No difference between the parts = gray, so no hue and no saturation.
  if (difference === 0) {
    return { h: 0, s: 0, l: l * 100 };
  }

  const s = difference / (1 - Math.abs(2 * l - 1));

  let h: number;
  if (max === r) {
    h = ((g - b) / difference) % 6;
  } else if (max === g) {
    h = (b - r) / difference + 2;
  } else {
    h = (r - g) / difference + 4;
  }
  h = h * 60;
  if (h < 0) h += 360;

  return { h, s: s * 100, l: l * 100 };
}

// Slate — a UST web colour system, as exported from the "Slate - Web colour system" Figma file
// (variables: Primitive tokens + "Slate - Web color system", modes Light and Dark).
// Every block on the design system page reads its colours from here, so the page shows the
// system's real values. Full token names are `sd-sys-color-<name>`.

/** Primitive ramps (Slate core palette) */
export const ramps = {
  Black: { 50: '#DDE1E5', 100: '#C2C6CA', 200: '#ADB1B5', 300: '#979B9F', 400: '#696E75', 500: '#44474B', 600: '#313336', 700: '#2A2A2A', 800: '#202020', 900: '#191919' },
  Neutral: { 50: '#FFFFFF', 100: '#F6F8FA', 200: '#EEF0F4', 300: '#DEE0E4', 400: '#D8DCE2', 500: '#D1D5DB', 600: '#C9CCD0', 700: '#A5A8AB', 800: '#6C6F73', 900: '#3E4143' },
  Blue: { 50: '#E3F4FF', 100: '#B9E3FF', 200: '#A1D8FF', 300: '#85CBFF', 700: '#046EDE', 800: '#0A5DAE', 900: '#0F4C81' },
  Green: { 50: '#CEF7E5', 100: '#9BE3C7', 200: '#79D6B4', 300: '#5AC79E', 700: '#198048', 800: '#0F7243', 900: '#05643E' },
  Red: { 50: '#FFE4E7', 100: '#FABCC7', 200: '#F7A4B2', 300: '#EF8996', 600: '#D24141', 700: '#CA3A3A', 800: '#C23232', 900: '#B52727' },
  Yellow: { 50: '#FFF0CB', 100: '#FFE7AB', 200: '#FED876', 300: '#FCCA40', 500: '#F9B300', 700: '#F99200' },
} as const;

export type Value = { ref?: string; hex: string; a?: number };
export type Token = { group: string; light: Value; dark: Value };

/** System (semantic) tokens — 130 of them, light and dark values */
export const tokens: Record<string, Token> = {
  'bg-fill-primary': { group: 'Background', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'bg-fill-secondary': { group: 'Background', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-50",hex:"#FFFFFF"} },
  'bg-inverse': { group: 'Background', light: {ref:"Black-800",hex:"#202020"}, dark: {ref:"Black-800",hex:"#202020"} },
  'bg-primary': { group: 'Background', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Black-900",hex:"#191919"} },
  'bg-secondary': { group: 'Background', light: {ref:"Neutral-200",hex:"#EEF0F4"}, dark: {ref:"Black-800",hex:"#202020"} },
  'bg-tertiary': { group: 'Background', light: {ref:"Neutral-100",hex:"#F6F8FA"}, dark: {ref:"Black-800",hex:"#202020"} },
  'badge-bg-fill-blue': { group: 'Badge', light: {ref:"Blue-50",hex:"#E3F4FF"}, dark: {ref:"Blue-50",hex:"#E3F4FF"} },
  'badge-bg-fill-gray': { group: 'Badge', light: {ref:"Neutral-200",hex:"#EEF0F4"}, dark: {ref:"Neutral-200",hex:"#EEF0F4"} },
  'badge-bg-fill-green': { group: 'Badge', light: {ref:"Green-50",hex:"#CEF7E5"}, dark: {ref:"Green-50",hex:"#CEF7E5"} },
  'badge-bg-fill-red': { group: 'Badge', light: {ref:"Red-50",hex:"#FFE4E7"}, dark: {ref:"Red-50",hex:"#FFE4E7"} },
  'badge-bg-fill-yellow': { group: 'Badge', light: {ref:"Yellow-50",hex:"#FFF0CB"}, dark: {ref:"Yellow-50",hex:"#FFF0CB"} },
  'badge-text-on-bg-fill-blue': { group: 'Badge', light: {ref:"Blue-900",hex:"#0F4C81"}, dark: {ref:"Blue-900",hex:"#0F4C81"} },
  'badge-text-on-bg-fill-gray': { group: 'Badge', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'badge-text-on-bg-fill-green': { group: 'Badge', light: {ref:"Green-800",hex:"#0F7243"}, dark: {ref:"Green-800",hex:"#0F7243"} },
  'badge-text-on-bg-fill-red': { group: 'Badge', light: {ref:"Red-900",hex:"#B52727"}, dark: {ref:"Red-900",hex:"#B52727"} },
  'badge-text-on-bg-fill-yellow': { group: 'Badge', light: {ref:"Yellow-700",hex:"#F99200"}, dark: {ref:"Yellow-700",hex:"#F99200"} },
  'border-active': { group: 'Border', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'border-critical': { group: 'Border', light: {ref:"Red-800",hex:"#C23232"}, dark: {ref:"Red-800",hex:"#C23232"} },
  'border-disabled': { group: 'Border', light: {ref:"Neutral-400",hex:"#D8DCE2"}, dark: {ref:"Neutral-600",hex:"#C9CCD0"} },
  'border-focus': { group: 'Border', light: {ref:"Neutral-600",hex:"#C9CCD0"}, dark: {ref:"Black-400",hex:"#696E75"} },
  'border-hover': { group: 'Border', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'border-info': { group: 'Border', light: {ref:"Blue-800",hex:"#0A5DAE"}, dark: {ref:"Blue-800",hex:"#0A5DAE"} },
  'border-inverse': { group: 'Border', light: {ref:"Neutral-100",hex:"#F6F8FA"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'border-primary': { group: 'Border', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Neutral-700",hex:"#A5A8AB"} },
  'border-secondary': { group: 'Border', light: {ref:"Neutral-600",hex:"#C9CCD0"}, dark: {ref:"Black-400",hex:"#696E75"} },
  'border-selected': { group: 'Border', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'border-success': { group: 'Border', light: {ref:"Green-800",hex:"#0F7243"}, dark: {ref:"Green-800",hex:"#0F7243"} },
  'border-tertiary': { group: 'Border', light: {ref:"Black-50",hex:"#DDE1E5"}, dark: {ref:"Black-500",hex:"#44474B"} },
  'border-warning': { group: 'Border', light: {ref:"Yellow-700",hex:"#F99200"}, dark: {ref:"Yellow-700",hex:"#F99200"} },
  'icon-on-surface-extended-green': { group: 'Extended', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'icon-on-surface-extended-red': { group: 'Extended', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'icon-on-surface-extended-yellow': { group: 'Extended', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'input-form-bg-fill': { group: 'Extended', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'input-form-bg-fill-active': { group: 'Extended', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'input-form-bg-fill-disabled': { group: 'Extended', light: {ref:"Neutral-100",hex:"#F6F8FA"}, dark: {ref:"Neutral-800",hex:"#6C6F73"} },
  'input-form-bg-fill-focus': { group: 'Extended', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'input-form-bg-fill-hover': { group: 'Extended', light: {ref:"Neutral-200",hex:"#EEF0F4"}, dark: {ref:"Black-800",hex:"#202020"} },
  'input-form-border': { group: 'Extended', light: {ref:"Neutral-600",hex:"#C9CCD0"}, dark: {ref:"Black-400",hex:"#696E75"} },
  'input-form-border-active': { group: 'Extended', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-200",hex:"#ADB1B5"} },
  'input-form-border-disabled': { group: 'Extended', light: {ref:"Neutral-400",hex:"#D8DCE2"}, dark: {ref:"Black-500",hex:"#44474B"} },
  'input-form-border-focus': { group: 'Extended', light: {ref:"Neutral-600",hex:"#C9CCD0"}, dark: {ref:"Black-400",hex:"#696E75"} },
  'input-form-border-hover': { group: 'Extended', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-200",hex:"#ADB1B5"} },
  'separator': { group: 'Extended', light: {ref:"Black-50",hex:"#DDE1E5"}, dark: {ref:"Black-500",hex:"#44474B"} },
  'surface-extended-green': { group: 'Extended', light: {ref:"Green-700",hex:"#198048"}, dark: {ref:"Green-700",hex:"#198048"} },
  'surface-extended-red': { group: 'Extended', light: {ref:"Red-600",hex:"#D24141"}, dark: {ref:"Red-600",hex:"#D24141"} },
  'surface-extended-yellow': { group: 'Extended', light: {ref:"Yellow-200",hex:"#FED876"}, dark: {ref:"Yellow-300",hex:"#FCCA40"} },
  'text-on-surface-extended-green': { group: 'Extended', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-on-surface-extended-red': { group: 'Extended', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-on-surface-extended-yellow': { group: 'Extended', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'icon-critical': { group: 'Icon', light: {ref:"Red-800",hex:"#C23232"}, dark: {ref:"Red-800",hex:"#C23232"} },
  'icon-disabled': { group: 'Icon', light: {ref:"Black-200",hex:"#ADB1B5"}, dark: {ref:"Black-200",hex:"#ADB1B5"} },
  'icon-inverse': { group: 'Icon', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'icon-on-surface-always-black': { group: 'Icon', light: {ref:"Neutral-100",hex:"#F6F8FA"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'icon-on-surface-always-white': { group: 'Icon', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'icon-on-surface-brand-primary': { group: 'Icon', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'icon-on-surface-brand-secondary': { group: 'Icon', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'icon-on-surface-brand-tertiary': { group: 'Icon', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'icon-on-surface-critical-primary': { group: 'Icon', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'icon-on-surface-critical-secondary': { group: 'Icon', light: {ref:"Red-900",hex:"#B52727"}, dark: {ref:"Red-900",hex:"#B52727"} },
  'icon-on-surface-info-primary': { group: 'Icon', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {hex:"#FFFFFF"} },
  'icon-on-surface-info-secondary': { group: 'Icon', light: {ref:"Blue-900",hex:"#0F4C81"}, dark: {ref:"Blue-900",hex:"#0F4C81"} },
  'icon-on-surface-inverse': { group: 'Icon', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'icon-on-surface-neutral-primary': { group: 'Icon', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {hex:"#FFFFFF"} },
  'icon-on-surface-neutral-secondary': { group: 'Icon', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {hex:"#FFFFFF"} },
  'icon-on-surface-success-primary': { group: 'Icon', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {hex:"#FFFFFF"} },
  'icon-on-surface-success-secondary': { group: 'Icon', light: {ref:"Green-900",hex:"#05643E"}, dark: {ref:"Green-900",hex:"#05643E"} },
  'icon-on-surface-warning-primary': { group: 'Icon', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'icon-on-surface-warning-secondary': { group: 'Icon', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'icon-primary': { group: 'Icon', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'icon-secondary': { group: 'Icon', light: {ref:"Black-400",hex:"#696E75"}, dark: {ref:"Neutral-300",hex:"#DEE0E4"} },
  'icon-success': { group: 'Icon', light: {ref:"Green-700",hex:"#198048"}, dark: {ref:"Green-700",hex:"#198048"} },
  'icon-tertiary': { group: 'Icon', light: {ref:"Black-300",hex:"#979B9F"}, dark: {ref:"Neutral-400",hex:"#D8DCE2"} },
  'icon-warning': { group: 'Icon', light: {ref:"Yellow-700",hex:"#F99200"}, dark: {ref:"Yellow-700",hex:"#F99200"} },
  'surface-always-black': { group: 'Surface', light: {ref:"Black-800",hex:"#202020"}, dark: {ref:"Black-800",hex:"#202020"} },
  'surface-always-white': { group: 'Surface', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'surface-brand-primary': { group: 'Surface', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Neutral-200",hex:"#EEF0F4"} },
  'surface-brand-primary-active': { group: 'Surface', light: {ref:"Black-800",hex:"#202020"}, dark: {ref:"Black-400",hex:"#696E75"} },
  'surface-brand-primary-disabled': { group: 'Surface', light: {ref:"Neutral-300",hex:"#DEE0E4"}, dark: {ref:"Neutral-800",hex:"#6C6F73"} },
  'surface-brand-primary-hover': { group: 'Surface', light: {ref:"Black-600",hex:"#313336"}, dark: {ref:"Neutral-900",hex:"#3E4143"} },
  'surface-brand-primary-selected': { group: 'Surface', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-500",hex:"#44474B"} },
  'surface-brand-secondary': { group: 'Surface', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Black-800",hex:"#202020"} },
  'surface-brand-secondary-active': { group: 'Surface', light: {ref:"Neutral-500",hex:"#D1D5DB"}, dark: {ref:"Black-500",hex:"#44474B"} },
  'surface-brand-secondary-disabled': { group: 'Surface', light: {ref:"Neutral-300",hex:"#DEE0E4"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'surface-brand-secondary-hover': { group: 'Surface', light: {ref:"Neutral-300",hex:"#DEE0E4"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'surface-brand-secondary-selected': { group: 'Surface', light: {ref:"Black-50",hex:"#DDE1E5"}, dark: {ref:"Neutral-700",hex:"#A5A8AB"} },
  'surface-brand-tertiary': { group: 'Surface', light: {hex:"#DEE0E4",a:0.7}, dark: {hex:"#FFFFFF"} },
  'surface-brand-tertiary-active': { group: 'Surface', light: {hex:"#DEE0E4",a:0.8}, dark: {hex:"#979B9F",a:0.8} },
  'surface-brand-tertiary-disabled': { group: 'Surface', light: {ref:"Neutral-300",hex:"#DEE0E4"}, dark: {hex:"#FFFFFF"} },
  'surface-brand-tertiary-hover': { group: 'Surface', light: {hex:"#DEE0E4",a:0.5}, dark: {hex:"#979B9F",a:0.5} },
  'surface-brand-tertiary-selected': { group: 'Surface', light: {hex:"#DEE0E4",a:0.5}, dark: {hex:"#979B9F",a:0.5} },
  'surface-critical-primary': { group: 'Surface', light: {ref:"Red-700",hex:"#CA3A3A"}, dark: {hex:"#FFFFFF"} },
  'surface-critical-secondary': { group: 'Surface', light: {ref:"Red-50",hex:"#FFE4E7"}, dark: {ref:"Red-50",hex:"#FFE4E7"} },
  'surface-info-primary': { group: 'Surface', light: {ref:"Blue-700",hex:"#046EDE"}, dark: {hex:"#FFFFFF"} },
  'surface-info-secondary': { group: 'Surface', light: {ref:"Blue-50",hex:"#E3F4FF"}, dark: {ref:"Blue-50",hex:"#E3F4FF"} },
  'surface-inverse': { group: 'Surface', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-600",hex:"#313336"} },
  'surface-neutral-primary': { group: 'Surface', light: {ref:"Neutral-400",hex:"#D8DCE2"}, dark: {ref:"Black-400",hex:"#696E75"} },
  'surface-neutral-secondary': { group: 'Surface', light: {ref:"Neutral-100",hex:"#F6F8FA"}, dark: {ref:"Black-500",hex:"#44474B"} },
  'surface-primary': { group: 'Surface', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'surface-secondary': { group: 'Surface', light: {ref:"Neutral-200",hex:"#EEF0F4"}, dark: {ref:"Black-800",hex:"#202020"} },
  'surface-success-primary': { group: 'Surface', light: {ref:"Green-700",hex:"#198048"}, dark: {hex:"#FFFFFF"} },
  'surface-success-secondary': { group: 'Surface', light: {ref:"Green-50",hex:"#CEF7E5"}, dark: {ref:"Green-50",hex:"#CEF7E5"} },
  'surface-tertiary': { group: 'Surface', light: {ref:"Neutral-100",hex:"#F6F8FA"}, dark: {ref:"Black-800",hex:"#202020"} },
  'surface-warning-primary': { group: 'Surface', light: {ref:"Yellow-200",hex:"#FED876"}, dark: {hex:"#FFFFFF"} },
  'surface-warning-secondary': { group: 'Surface', light: {ref:"Yellow-50",hex:"#FFF0CB"}, dark: {ref:"Yellow-50",hex:"#FFF0CB"} },
  'text-critical': { group: 'Text', light: {ref:"Red-800",hex:"#C23232"}, dark: {ref:"Red-800",hex:"#C23232"} },
  'text-disabled': { group: 'Text', light: {ref:"Black-200",hex:"#ADB1B5"}, dark: {ref:"Black-200",hex:"#ADB1B5"} },
  'text-inverse': { group: 'Text', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-50",hex:"#FFFFFF"} },
  'text-link': { group: 'Text', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-link-active': { group: 'Text', light: {ref:"Black-800",hex:"#202020"}, dark: {ref:"Neutral-300",hex:"#DEE0E4"} },
  'text-link-hover': { group: 'Text', light: {ref:"Black-400",hex:"#696E75"}, dark: {ref:"Neutral-200",hex:"#EEF0F4"} },
  'text-on-surface-always-black': { group: 'Text', light: {ref:"Neutral-100",hex:"#F6F8FA"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-on-surface-always-white': { group: 'Text', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'text-on-surface-brand-primary': { group: 'Text', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'text-on-surface-brand-secondary': { group: 'Text', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-on-surface-brand-tertiary': { group: 'Text', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-on-surface-critical-primary': { group: 'Text', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-on-surface-critical-secondary': { group: 'Text', light: {ref:"Red-900",hex:"#B52727"}, dark: {ref:"Red-900",hex:"#B52727"} },
  'text-on-surface-info-primary': { group: 'Text', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-on-surface-info-secondary': { group: 'Text', light: {ref:"Blue-900",hex:"#0F4C81"}, dark: {ref:"Blue-900",hex:"#0F4C81"} },
  'text-on-surface-inverse': { group: 'Text', light: {ref:"Neutral-100",hex:"#F6F8FA"}, dark: {ref:"Neutral-50",hex:"#FFFFFF"} },
  'text-on-surface-neutral-primary': { group: 'Text', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'text-on-surface-neutral-secondary': { group: 'Text', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'text-on-surface-success-primary': { group: 'Text', light: {ref:"Neutral-50",hex:"#FFFFFF"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-on-surface-success-secondary': { group: 'Text', light: {ref:"Green-800",hex:"#0F7243"}, dark: {ref:"Green-800",hex:"#0F7243"} },
  'text-on-surface-warning-primary': { group: 'Text', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'text-on-surface-warning-secondary': { group: 'Text', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Black-700",hex:"#2A2A2A"} },
  'text-primary': { group: 'Text', light: {ref:"Black-700",hex:"#2A2A2A"}, dark: {ref:"Neutral-100",hex:"#F6F8FA"} },
  'text-secondary': { group: 'Text', light: {ref:"Black-400",hex:"#696E75"}, dark: {ref:"Neutral-300",hex:"#DEE0E4"} },
  'text-success': { group: 'Text', light: {ref:"Green-700",hex:"#198048"}, dark: {ref:"Green-700",hex:"#198048"} },
  'text-tertiary': { group: 'Text', light: {ref:"Black-300",hex:"#979B9F"}, dark: {ref:"Neutral-400",hex:"#D8DCE2"} },
};

export type Mode = 'light' | 'dark';

/** CSS colour for a token in a mode (alpha included) */
export const css = (name: string, mode: Mode = 'light') => {
  const v = tokens[name]?.[mode];
  if (!v) return 'transparent';
  if (v.a === undefined) return v.hex;
  const n = parseInt(v.hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${v.a})`;
};

/** "Black-700" style reference, or the raw hex when the token holds a literal */
export const ref = (name: string, mode: Mode = 'light') => {
  const v = tokens[name]?.[mode];
  if (!v) return '';
  return v.ref ?? (v.a !== undefined ? `${v.hex} · ${Math.round(v.a * 100)}%` : v.hex);
};

/** CSS custom properties for every token in a mode: --sd-<name> */
export const vars = (mode: Mode) =>
  Object.keys(tokens)
    .map((k) => `--sd-${k}:${css(k, mode)}`)
    .join(';');

/** The groups as they appear in the Slate file, with their token counts */
export const groups = ['Background', 'Surface', 'Text', 'Icon', 'Border', 'Extended', 'Badge'].map((g) => ({
  name: g,
  tokens: Object.keys(tokens).filter((k) => tokens[k].group === g),
}));

/** Release history from the file's Changelog page */
export const changelog = [
  { date: '12 Apr 2024', version: 'Alpha', note: 'Started alpha testing' },
  { date: '26 Apr 2024', version: '', note: 'Text link button updated to size 32 as the default option' },
  { date: '17 May 2024', version: 'v1.1.0', note: 'Two colours for the selected state: surface-brand-primary-selected and surface-brand-secondary-selected' },
  { date: '21 May 2024', version: 'v1.2.0', note: 'New colours: surface-brand-tertiary, text-on-surface-brand-tertiary and icon-on-surface-brand-tertiary' },
  { date: '21 May 2024', version: 'v1.2.1', note: 'surface-brand-secondary-active changed to Neutral-500' },
];


// ---------------------------------------------------------------------------------------------
// From the "Slate - Web component system" Figma file

/** The 33 base components, in the file's page order. wip = marked ⌛ (work in progress) in the file.
    sets / variants count the published component sets and their variants on each page. */
export const library = [
  { name: "Avatar", wip: false, sets: 3, variants: 78, props: ['Type','Size','States'] },
  { name: "Autocomplete", wip: false, sets: 3, variants: 21, props: ['States'] },
  { name: "Accordion", wip: false, sets: 1, variants: 9, props: ['Type','Size'] },
  { name: "Button", wip: false, sets: 3, variants: 270, props: ['Variant','Size','Type','States','Icon'] },
  { name: "Breadcrumbs", wip: false, sets: 2, variants: 2, props: [] },
  { name: "Backdrop", wip: false, sets: 1, variants: 1, props: [] },
  { name: "Callout card", wip: false, sets: 1, variants: 4, props: ['Type'] },
  { name: "Check-box", wip: false, sets: 4, variants: 48, props: ['States','Support text'] },
  { name: "Chips", wip: false, sets: 2, variants: 206, props: ['Type','Size','Icon','States'] },
  { name: "Date & time picker", wip: true, sets: 38, variants: 192, props: ['States','Type'] },
  { name: "Dialogs", wip: false, sets: 1, variants: 1, props: [] },
  { name: "Dropdown select", wip: false, sets: 7, variants: 15, props: ['Items','Type'] },
  { name: "Drawer", wip: true, sets: 1, variants: 2, props: ['Size'] },
  { name: "File uploader", wip: false, sets: 2, variants: 24, props: ['Size','States','Type'] },
  { name: "Input fields", wip: false, sets: 16, variants: 131, props: ['States'] },
  { name: "Modal", wip: false, sets: 6, variants: 6, props: [] },
  { name: "Pagination", wip: false, sets: 1, variants: 1, props: [] },
  { name: "Progress bar", wip: true, sets: 1, variants: 15, props: ['Size','Position'] },
  { name: "Radio button", wip: false, sets: 2, variants: 24, props: ['States','Helper text'] },
  { name: "Section message", wip: false, sets: 1, variants: 4, props: ['Type'] },
  { name: "Select", wip: false, sets: 5, variants: 56, props: ['States','isSearchable'] },
  { name: "Stepper", wip: false, sets: 2, variants: 2, props: [] },
  { name: "Slider", wip: false, sets: 2, variants: 8, props: ['Types'] },
  { name: "Status dialog", wip: false, sets: 3, variants: 3, props: [] },
  { name: "Snackbar", wip: false, sets: 1, variants: 4, props: ['Types'] },
  { name: "Switch", wip: false, sets: 1, variants: 8, props: ['States','isChecked'] },
  { name: "Side navigation", wip: true, sets: 2, variants: 6, props: ['State'] },
  { name: "Table", wip: false, sets: 1, variants: 78, props: ['Types','Align','Size','State'] },
  { name: "Textarea", wip: false, sets: 1, variants: 7, props: ['States'] },
  { name: "Tags", wip: false, sets: 2, variants: 50, props: ['Type','Size','Icon'] },
  { name: "Tabs", wip: false, sets: 1, variants: 10, props: ['Types','Size'] },
  { name: "Tooltip", wip: false, sets: 1, variants: 12, props: ['Pointer'] },
  { name: "Tree view", wip: true, sets: 0, variants: 0, props: [] },
];

/** Space scale (Space collection) */
export const space = [
  ['space-0', 0], ['space-25', 2], ['space-50', 4], ['space-100', 8], ['space-150', 12], ['space-200', 16],
  ['space-300', 24], ['space-400', 32], ['space-500', 40], ['space-600', 48], ['space-700', 56], ['space-800', 64],
  ['space-900', 72], ['space-1000', 80], ['space-1100', 88], ['space-1500', 120],
] as const;

/** Border radius (Border collection). radius-button and radius-input-form both point to 8px. */
export const radius = [
  ['radius-none', 0], ['radius-50', 8], ['radius-100', 12], ['radius-200', 16], ['radius-300', 24], ['radius-400', 32], ['radius-full', 999],
] as const;

/** Semantic border widths (Border collection) */
export const borderWidth = [
  ['width-on-hover', 2], ['width-on-active', 2], ['width-on-selected', 2], ['width-on-error', 2], ['width-on-focus', 1],
] as const;

/** Elevation tokens — two stacked shadows each, in Black-900 (#191919) */
export const elevation = [
  { name: 'elevation-none', css: 'none' },
  { name: 'elevation-50', css: '0 4px 4px -2px rgba(25,25,25,.08), 0 2px 4px -2px rgba(25,25,25,.12)' },
  { name: 'elevation-100', css: '0 8px 8px -4px rgba(25,25,25,.08), 0 4px 6px -4px rgba(25,25,25,.12)' },
  { name: 'elevation-200', css: '0 8px 16px -6px rgba(25,25,25,.08), 0 6px 8px -6px rgba(25,25,25,.12)' },
  { name: 'elevation-300', css: '0 8px 24px -4px rgba(25,25,25,.08), 0 6px 12px -6px rgba(25,25,25,.12)' },
  { name: 'elevation-400', css: '0 10px 32px -4px rgba(25,25,25,.08), 0 6px 14px -6px rgba(25,25,25,.12)' },
];

/** Button sizes (Button - Default): height, horizontal padding, radius-button 8. SM sits in a 40px touch target. */
export const buttonSizes = {
  XL: { h: 56, px: 16 },
  LG: { h: 48, px: 16 },
  MD: { h: 40, px: 16 },
  SM: { h: 32, px: 12, target: 40 },
} as const;

/** The focus ring every interactive component uses: 2px Blue-800, 4px outside the edge */
export const focusRing = '0 0 0 2px #ffffff, 0 0 0 4px #0A5DAE';

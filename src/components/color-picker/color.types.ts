export type HsvColor = {
  h: number;
  s: number;
  v: number;
  a?: number;
};

export type ColorChannel = 'area' | 'hue' | 'saturation' | 'value' | 'alpha';

export type ColorPickerChangeDetail = {
  color: HsvColor;
  channel?: ColorChannel;
};

export type ColorControlChangeDetail = {
  color: HsvColor;
};

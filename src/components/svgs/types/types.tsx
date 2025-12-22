export type IconSize = 'sm' | 'md' | 'lg';
export type Color = 'text' | 'primary' | 'muted';
export type Rotate = 'up' | 'down';

export type TChevronIconProps = {
  size?: IconSize;
  color?: Color;
  rotate?: Rotate;
};

export type TIconProps = {
  size?: IconSize;
  color?: Color;
};

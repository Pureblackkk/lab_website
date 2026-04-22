// Data types for main projects configuration

export type TextPosition = 'top' | 'top-left' | 'top-right' | 'left' | 'right' | 'bottom-left' | 'bottom-right' | 'bottom';

export interface ProjectData {
  name: string;
  icon: string;
  text: string;
  theta: number;
  rOffset: number;
  textPosition: TextPosition;
  iconSize?: number;
  textColor?: string;
  fontSize?: number;
}

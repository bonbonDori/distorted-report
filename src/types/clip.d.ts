export interface ClipProps {
  type: Types,
  text: string,
}

export type Types =
  | 'primary'
  | 'success'
  | 'warning'
  | 'error'

export interface ClipStyle {
  backgroundColor?: string
  color?: string
  iconBg?: string
}

export type ClipStyleArr = { [key in Types]: ClipStyle }

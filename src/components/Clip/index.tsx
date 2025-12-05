import { ClipProps, ClipStyleArr } from '@/types/clip'

export default function CustomClip(props: ClipProps) {
  const THEME: ClipStyleArr = {
    error: {
      backgroundColor: 'rgba(255, 237, 237, 0.6)',
      color: '#FF2F2F',
      iconBg: '#FF2F2F',
    },
    warning: {
      backgroundColor: 'rgba(246, 239, 227, 0.6)',
      color: '#FFB931',
      iconBg: 'rgba(255, 170, 4, 0.8)',
    },
    success: {
      backgroundColor: 'rgba(239, 244, 242, 0.6)',
      color: '#106633',
      iconBg: 'rgba(0, 205, 45, 0.8)',
    },
    primary: {
      backgroundColor: 'rgba(241, 245, 254, 0.6)',
      color: '#2E74FF',
      iconBg: 'rgba(0, 85, 255, 0.8)',
    },
  }

  const colorStyle = THEME[props.type]

  return (
    <div
      className="px-[12px] py-[2px] text-[10px] rounded-[36px]"
      style={colorStyle}
    >
      {props.text}
    </div>
  )
}

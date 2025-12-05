'use client'
import liqGlass from '@/assets/icons/menu-glass.svg'

import React from 'react'
import Image from 'next/image'

import styles from './style.module.scss'

export default function LiquidGlass() {
  const [isHover, setIsHover] = React.useState(false)

  const handleClick = () => {
    setIsHover(!isHover)
    console.log('测一下')
  }

  return (
    <div className='entirety fixed right-[32px] bottom-[40px] z-50'>
      <div
        className={styles.glass}
        onClick={handleClick}
      >
        <Image
          className='animate'
          src={liqGlass}
          width={24}
          height={24}
          alt="菜单"
        />
      </div>
    </div>

  )
}


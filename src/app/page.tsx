'use client'
import React, { useState, useEffect } from 'react';
import { useRouter } from "next/navigation";

import gsap from 'gsap';

export const BigSwitch = () => {
  const [isOn, setIsOn] = useState(false)

  const router = useRouter()

  const [slidingDistance, setSlidingDistance] = useState('180px')
  useEffect(() => {
    if (typeof window === 'undefined') return
    const device = window.innerWidth <= 768 ? 'mobile' : 'pc'
    setSlidingDistance(device === 'mobile' ? '124px' : '180px')
  }, [])

  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null
    const toggleSwitch = () => {
      const track = document.querySelector('.switch-track');
      const thumb = document.querySelector('.switch-thumb');

      if (isOn) {
        gsap.to(thumb, {
          x: slidingDistance,
          duration: 0.5,
          backgroundColor: '#ED2268',
          ease: 'power2.inOut'
        });
        gsap.to(track, {
          backgroundColor: '#EBC2D0',
          duration: 0.5,
          ease: 'power2.inOut'
        });

        timeoutId = setTimeout(() => {
          router.push('/agenda')
        }, 1000);
      } else {
        gsap.to(thumb, {
          x: 0,
          duration: 0.5,
          backgroundColor: '#F5C939',
          ease: 'power2.inOut'
        });
        gsap.to(track, {
          backgroundColor: '#FFEAD2',
          duration: 0.5,
          ease: 'power2.inOut'
        });
      }
    };

    toggleSwitch()

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
    }

  }, [isOn, router])

  return (
    <div>
      <div className='switch-container rounded-[120px] shadow-[0px_24px_8px_rgba(169,146,125,0.6)]'>
        <div
          className='switch-track rounded-[120px] lg:border-[12px] border-[8px] bg-[#FFEAD2] border-[#FFF2E2] lg:w-[360px] lg:h-[180px] w-[240px] h-[120px]'
        >
          <div
            className='switch-thumb lg:w-[158px] lg:h-[158px] w-[100px] h-[100px] rounded-[120px] bg-[#F5C939] border-[4px] border-[rgba(255,255,255,0.4)] shadow-[0px_4px_4px_rgba(0,0,0,0.2)] cursor-pointer'
            onClick={() => setIsOn(!isOn)}
          />
        </div>
      </div>
    </div>
  )
}

export default function LandingPage() {
  useEffect(() => {
    gsap.fromTo('.first-headline', {
      opacity: 0.1,
    }, {
      opacity: 1,
      duration: 1,
      delay: 0.5,
      ease: 'power2.inOut'
    });

    gsap.fromTo('.second-headline', {
      opacity: 0.1,
    }, {
      opacity: 1,
      duration: 1,
      delay: 0.9,
      ease: 'power2.inOut'
    });

    gsap.fromTo('.big-switch', {
      scale: 0.5,
      opacity: 0
    }, {
      scale: 1,
      opacity: 1,
      duration: 1,
      delay: 1.8,
      ease: 'power2.inOut'
    });

  }, []);

  return (
    <div className='flex flex-col gap-[40px] lg:pt-[80px] md:pt-[40px] justify-center items-center'>
      <div className='description flex flex-col font-[900] lg:text-[64px] text-[44px]'>
        <span className='first-headline text-[#462D20]'>
          IT&apos;S TIME TO
        </span>
        <span className='second-headline text-[#ED2268]'>
          RECORD YOUR TODO LIST
        </span>
      </div>
      <div className='big-switch'>
        <BigSwitch />
      </div>
    </div>
  )
}

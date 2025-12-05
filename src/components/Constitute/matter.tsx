'use client'
import { ItemsData } from '@/types/items'
import { Types } from '@/types/clip'

import editSvg from '@/assets/icons/edit.svg'

import CustomClip from "@/components/Clip"

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Tooltip } from "@heroui/react"

enum PriorityEnum {
  Low = 1,
  Medium,
  High
}

export default function ConstituteItem(props: { item: ItemsData[], showAll: boolean }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const priorityTextMap = {
    [PriorityEnum.Low]: '低',
    [PriorityEnum.Medium]: '中',
    [PriorityEnum.High]: '高',
  };

  const holdUp = (target: number) => {
    if (target === 1) {
      return 'primary'
    } else if (target === 2) {
      return 'warning'
    } else if (target === 3) {
      return 'error'
    }

    return 'primary'
  }

  const processArr = props.showAll ? props.item : props.item.filter(item => !item.isDone)

  const handleRightClick = (e: React.MouseEvent) => {
    // console.log('鼠标右击', e.target)
  }

  // const hidenRightEvent = (e: React.MouseEvent) => {
  //     console.log('关闭右击事件', e.target)
  // }

  useEffect(() => {

  })

  return (
    <div className='items-container flex flex-col gap-[20px]'>
      {processArr.map((item, index) => {
        const handleMouseEnter = (e: React.MouseEvent<HTMLImageElement>) => {
          setHoveredIndex(index)
        }

        const handleMouseLeave = (e: React.MouseEvent<HTMLImageElement>) => {
          setHoveredIndex(null)
        }
        return (
          <div
            key={index}
            className="flex flex-row gap-[12px]"
            onContextMenu={(e) => {
              e.preventDefault()
              handleRightClick(e)
            }}
          >
            <div
              className='item-date bg-[#270F03] rounded-[16px] p-[20px] font-[700] text-[14px] flex items-center justify-center cursor-pointer min-w-[16%]'
              style={{ color: hoveredIndex === index ? '#ED2268' : '#fff' }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {hoveredIndex === index ? '标记为完成' : item.date}
            </div>

            <div className='item-content flex-1 flex flex-col gap-[16px] bg-[#E5D1BA] rounded-[16px] p-[20px]'>
              <div className='text-area flex flex-row justify-between'>
                <div className='item-left flex flex-col gap-[6px]'>
                  <div className='top-mod text-[16px] font-[600] text-[#333]'>
                    {item.content}
                  </div>

                  {
                    item.remark ? <div className='remark-mod text-[14px] font-[400] text-[#666]'>备注 {item.remark}</div> : null
                  }
                </div>

                <div className='cursor-pointer'>
                  <Tooltip content="编辑此待办条目">
                    <Image src={editSvg} alt='编辑' width={20} height={20} />
                  </Tooltip>
                </div>

              </div>

              <div className='assist-area pt-[8px] flex flex-row justify-between border-t-[1px] border-gray-400'>
                <div className='priority flex flex-row items-center gap-[4px] text-[14px] font-[500] text-[#666]'>
                  <span>重要程度</span>
                  <span>
                    <CustomClip
                      type={holdUp(item.priority) as Types}
                      text={priorityTextMap[item.priority as PriorityEnum] || '未知'}
                    />
                  </span>
                </div>
                <div className='on-re text-[14px] font-[500] text-[#666]'>
                  记录中: {item.includedInReport ? '是' : '否'}
                </div>
              </div>

            </div>
          </div>
        )
      }


      )}
    </div>
  )
}

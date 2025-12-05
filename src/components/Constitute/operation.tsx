import mixinSvg from '@/assets/icons/mixin.svg'
import allSvg from '@/assets/icons/all.svg'
import checkSvg from '@/assets/icons/check-circle.svg'
import addSvg from '@/assets/icons/add.svg'
import expSvg from '@/assets/icons/exp.svg'

import React, { useState } from 'react'
import gsap from 'gsap'
import Image from 'next/image'

import { Tooltip } from "@heroui/react"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@heroui/react"

export default function Operation({ showAll, setShowAll }: { showAll: boolean, setShowAll: (showAll: boolean) => void }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure()

  const handleMouseEnter = (e: React.MouseEvent<HTMLImageElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1.1,
      opacity: 1,
    })
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLImageElement>) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      opacity: 1,
    })
  }

  return (
    <div className="flex flex-row justify-between items-center px-[16px]">
      <div className="text-[20px] text-[#270F03] font-[700]">
        {"事项"}
      </div>

      <div className="flex flex-row gap-[20px] text-[14px] text-[#5B270C] items-center">
        <div
          className='cursor-pointer'
          onClick={() => { setShowAll(!showAll) }}
        >
          {
            showAll ?
              <Tooltip content="筛选已完成条目">
                <Image
                  className='animate'
                  src={allSvg}
                  width={24}
                  height={24}
                  alt="全部"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                />
              </Tooltip>
              :
              <Tooltip content="全部条目">
                <Image
                  className='animate'
                  src={mixinSvg}
                  width={24}
                  height={24}
                  alt="混合"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                />
              </Tooltip>
          }
        </div>

        <div className="h-[16px] w-[1px] bg-[#5B270C]" />

        <div className='flex flex-row gap-[12px]'>
          <div className='cursor-pointer' onClick={() => onOpen()}>
            <Tooltip content="完成全部待办">
              <Image
                src={checkSvg}
                width={20}
                height={20}
                alt="完成"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              />
            </Tooltip>
          </div>

          <div className='cursor-pointer'>
            <Tooltip content="添加待办">
              <Image
                src={addSvg}
                width={22}
                height={22}
                alt="添加"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              />
            </Tooltip>
          </div>
        </div>

        <div className="h-[16px] w-[1px] bg-[#5B270C]" />

        <div className='cursor-pointer'>
          <Tooltip content="生成报告">
            <Image
              src={expSvg}
              style={{ fill: "#FFFFFF" }}
              width={24}
              height={24}
              alt="完成"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            />
          </Tooltip>
        </div>

        <Modal
          isDismissable={false}
          isKeyboardDismissDisabled={true}
          isOpen={isOpen}
          onOpenChange={onOpenChange}
        >
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col gap-1">{'是否完成所有待办'}</ModalHeader>
                <ModalBody>
                  <div className='flex flex-col gap-[12px]'>
                    <div>
                      {'点击确认后，将完成所有待办事项。'}
                    </div>
                    <div>
                      {'请注意，该操作无法 取消/回退 。'}
                    </div>
                  </div>
                </ModalBody>
                <ModalFooter>
                  <Button color="danger" variant="light" onPress={onClose}>
                    取消
                  </Button>
                  <Button color="primary" onPress={onClose}>
                    确定
                  </Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </div>
  )
}

'use client'
import { ItemsData } from "@/types/items"

import ConstituteItem from "./matter"
import Operation from "./operation"

import React, { useState } from 'react'

export default function App(props: { item: ItemsData[] }) {
  const [showAll, setShowAll] = useState(false)

  return (
    <div className='flex flex-col gap-[20px] py-[20px]'>
      <Operation showAll={showAll} setShowAll={setShowAll} />
      <ConstituteItem showAll={showAll} item={props.item} />
    </div>
  )
}

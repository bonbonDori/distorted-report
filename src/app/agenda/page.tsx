import { ItemsData } from '@/types/items'
import type { Metadata } from "next";

import Constitute from '@/components/Constitute/App';
import Nomean from '@/components/Nomean';
import LiquidGlass from '@/components/Liquid';

export const metadata: Metadata = {
  title: "待办",
  description: "快捷导出待办清单，轻松管理工作事项",
};

export default function Page() {
  const mockData: ItemsData[] = [
    {
      id: 221,
      date: '2022-01-01',
      content: '吃饭吃饭吃饭',
      isDone: false,
      priority: 3,
      remark: '',
      includedInReport: false,
    },
    {
      id: 221,
      date: '2022-01-26',
      content: '读读读读读读读读',
      isDone: false,
      priority: 3,
      remark: '',
      includedInReport: false,
    },
    {
      id: 123,
      date: '2027-08-08',
      content: '睡觉睡觉睡觉',
      isDone: true,
      priority: 1,
      remark: '',
      includedInReport: true,
    },
    {
      id: 456,
      date: '2026-04-07',
      content: '测试长文本测试长文本测试长文本测试长文本测试长文本',
      isDone: true,
      priority: 2,
      remark: '备注信息',
      includedInReport: false,
    },
  ]

  return (
    <div className='grid grid-cols-12'>
      <div className='lg:col-span-8 lg:col-start-3 col-span-10 col-start-2'>
        <Constitute item={mockData} />
        <Nomean />

      </div>

      <LiquidGlass />
    </div>
  )
}

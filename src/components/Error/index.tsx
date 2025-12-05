const errorStyle = {

}

export default function NotFound({ type, message }: { type?: string, message?: string }) {
  let _type = 'notFound'

  if (type) {
    _type = type
  }

  return (
    <div className="not-found flex flex-col items-center justify-center gap-[12px] md:p-[80px] lg:p-[120px]">
      <div className="null-img w-[144px] h-[144px] bg-amber-200 rounded-[120px]" />

      <div className="null-desc text-[16px]">
        {message ?? '页面数据错误，请稍后再试'}
      </div>
    </div>
  )
}

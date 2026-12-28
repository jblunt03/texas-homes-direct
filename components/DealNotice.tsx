/** Preview deal strip. Both lines stay visible; there is no hidden or expired state. */
export default function DealNotice() {
  return (
    <div className="bg-red text-white" role="status">
      <p className="mx-auto m-0 flex max-w-[1240px] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-2.5 text-center text-sm font-semibold sm:text-[15px]">
        <span className="whitespace-nowrap">Stock homes: 18% off</span>
        <span className="hidden text-white/70 sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="whitespace-nowrap">Homes ordered before year end: 12% off</span>
      </p>
    </div>
  )
}

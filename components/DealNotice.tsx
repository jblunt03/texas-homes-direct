/** Evergreen strip. No discount, deadline, or price claim. */
export default function DealNotice() {
  return (
    <div className="bg-red text-white" role="status">
      <p className="mx-auto m-0 flex max-w-[1240px] flex-wrap items-center justify-center gap-x-4 gap-y-1 px-5 py-2.5 text-center text-sm font-semibold sm:text-[15px]">
        <span className="whitespace-nowrap">New homes across Texas</span>
        <span className="hidden text-white/70 sm:inline" aria-hidden="true">
          ·
        </span>
        <a href="tel:+18303811309" className="whitespace-nowrap text-white no-underline hover:underline">
          Call (830) 381-1309
        </a>
      </p>
    </div>
  )
}

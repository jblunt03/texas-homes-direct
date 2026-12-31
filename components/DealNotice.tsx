/** Evergreen strip. No discount, deadline, or price claim. */
export default function DealNotice() {
  return (
    <div className="bg-red text-white" role="status">
      <p className="mx-auto m-0 max-w-[1240px] px-5 py-2.5 text-center text-sm font-semibold sm:text-[15px]">
        Cash price on every home. Delivery anywhere in Texas.{' '}
        <a href="tel:+18303811309" className="whitespace-nowrap text-white underline-offset-2 hover:underline">
          Call (830) 381-1309
        </a>
        .
      </p>
    </div>
  )
}

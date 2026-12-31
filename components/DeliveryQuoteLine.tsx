/** One call line where the calculator and Customize Home used to estimate delivery. */
export default function DeliveryQuoteLine({ className }: { className?: string }) {
  return (
    <p className={className ?? 'mb-0 text-sm text-navy'}>
      Call{' '}
      <a href="tel:+18303811309" className="font-semibold text-navy">
        (830) 381-1309
      </a>{' '}
      for a delivery and setup quote.
    </p>
  )
}

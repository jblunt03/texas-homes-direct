import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_ORIGIN } from '@/lib/launch'
import { LegalSection, LegalText } from '@/components/LegalNeeds'
import {
  PAYMENT_APR,
  PAYMENT_DOWN_PAYMENT_PCT,
  PAYMENT_INSURANCE_MONTHLY,
  PAYMENT_TAX_ESCROW_MONTHLY,
  PAYMENT_TERM_YEARS,
  PAYMENT_ZERO_DOWN_CREDIT,
} from '@/lib/paymentFormula'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms for using the Texas Mobile Home Co website.',
  alternates: { canonical: `${SITE_ORIGIN}/terms` },
  openGraph: {
    title: 'Terms of Service',
    description: 'Terms for using the Texas Mobile Home Co website.',
    url: `${SITE_ORIGIN}/terms`,
  },
}

const APR = `${PAYMENT_APR.toFixed(2)}%`

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-[760px] px-5 py-14 lg:px-8">
      <h1 className="m-0 text-3xl font-bold tracking-tight text-navy">Terms of Service</h1>
      <p className="mt-5 text-base leading-relaxed text-slate-700">
        Effective <LegalText text="[NEEDS: launch date]" />
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        <LegalText text={'This website is operated by [NEEDS: legal entity name] d/b/a Texas Mobile Home Co ("we"). By using it, you agree to these terms.'} />
      </p>

      <LegalSection heading="Listings and prices">
        <p className="m-0">
          Listings, photos, features, availability, and prices can change without notice. Photos and 3D tours may show options or décor that are not included. Listed cash prices are for the home only. Delivery, setup, site preparation, taxes, and fees are quoted separately unless stated otherwise. We try to keep the site accurate but are not responsible for errors, and we may correct them at any time.
        </p>
      </LegalSection>

      <LegalSection heading="Estimated payments">
        <p className="m-0">
          Estimated monthly payments are examples only, not a loan offer or approval. Unless stated otherwise, they assume a {PAYMENT_DOWN_PAYMENT_PCT}% down payment and a {PAYMENT_TERM_YEARS}-year term at {APR} APR on the home&apos;s cash price, plus an estimated ${PAYMENT_INSURANCE_MONTHLY} a month for insurance and ${PAYMENT_TAX_ESCROW_MONTHLY} a month for property tax. They do not include delivery, setup, site work, or fees. A 0% down option may be available to buyers with a credit score of {PAYMENT_ZERO_DOWN_CREDIT} or higher. 0% down examples use the same {PAYMENT_TERM_YEARS}-year term and {APR} APR. Actual rates, terms, and down payment depend on credit approval by the lender, and your payment may differ.
        </p>
      </LegalSection>

      <LegalSection heading="No reservation or sale">
        <p className="m-0">
          Submitting a form, texting, or calling us does not reserve a home, lock a price, or create a sale. A sale happens only when both sides sign written purchase documents. Those documents, not this website, control the terms of any purchase, including any warranty.
        </p>
      </LegalSection>

      <LegalSection heading="Using this site">
        <p className="m-0">
          Don&apos;t misuse the site, submit false information, or try to disrupt it. Site content belongs to us or our licensors and may not be copied for commercial use without permission.
        </p>
      </LegalSection>

      <LegalSection heading="Limitation of liability">
        <p className="m-0">
          The site is provided &quot;as is.&quot; To the extent the law allows, we are not liable for indirect or consequential damages from your use of the site.
        </p>
      </LegalSection>

      <LegalSection heading="Governing law">
        <p className="m-0">
          These terms are governed by Texas law. Any dispute will be handled in the state courts of <LegalText text="[NEEDS: county]" /> County, Texas.
        </p>
      </LegalSection>

      <LegalSection heading="Privacy">
        <p className="m-0">
          See our <Link href="/privacy" className="font-semibold text-navy">Privacy Policy</Link> for how we handle your information.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p className="m-0">
          We may update these terms by posting a new version here.
        </p>
      </LegalSection>

      <LegalSection heading="Contact">
        <p className="m-0">
          Texas Mobile Home Co, (830) 381-1309, Mon–Sat 8–6 CST.
        </p>
      </LegalSection>
    </main>
  )
}

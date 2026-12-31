import type { Metadata } from 'next'
import { SITE_ORIGIN } from '@/lib/launch'
import { LegalSection, LegalText } from '@/components/LegalNeeds'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Texas Mobile Home Co handles information you send when you call or use the contact form.',
  alternates: { canonical: `${SITE_ORIGIN}/privacy` },
  openGraph: {
    title: 'Privacy Policy',
    description: 'How Texas Mobile Home Co handles information you send when you call or use the contact form.',
    url: `${SITE_ORIGIN}/privacy`,
  },
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-[760px] px-5 py-14 lg:px-8">
      <h1 className="m-0 text-3xl font-bold tracking-tight text-navy">Privacy Policy</h1>
      <p className="mt-5 text-base leading-relaxed text-slate-700">
        Effective <LegalText text="[NEEDS: launch date]" />
      </p>
      <p className="mt-4 text-base leading-relaxed text-slate-700">
        <LegalText text={'This policy explains how [NEEDS: legal entity name, e.g. "XYZ LLC"] d/b/a Texas Mobile Home Co ("we") handles information on this website.'} />
      </p>

      <LegalSection heading="What we collect">
        <p className="m-0">
          When you fill out our contact form, we collect your first name and phone number, and anything else you choose to give us: last name, email, the home you&apos;re interested in, whether you own land, and your message. Like most websites, our hosting provider automatically logs basic technical data such as your IP address, browser type, and pages visited. Some listings include embedded 3D tours from a third-party tour provider, which may set its own cookies when you open a tour.
        </p>
      </LegalSection>

      <LegalSection heading="How we use it">
        <p className="m-0">
          We use your information to answer your inquiry, contact you about homes, pricing, and next steps, keep records of our conversations, and run and protect this website.
        </p>
      </LegalSection>

      <LegalSection heading="Text messages">
        <p className="m-0">
          If you check a text-message consent box, we may text you at the number you gave us. The non-marketing box covers texts about your inquiry. The marketing box covers offers and updates. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent to texts is not a condition of buying anything. We do not share or sell your mobile number or text-message consent with third parties or affiliates for their marketing purposes.
        </p>
      </LegalSection>

      <LegalSection heading="Who we share it with">
        <p className="m-0">
          We do not sell your personal information. We share it only with service providers that help us run our business, such as our form and customer-management provider and our website host, and only so they can do that work for us. We may also disclose information if the law requires it or to protect our rights.
        </p>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        <p className="m-0">
          We keep your information as long as we need it to work with you and to meet legal and recordkeeping requirements.
        </p>
      </LegalSection>

      <LegalSection heading="Security">
        <p className="m-0">
          We use reasonable measures to protect your information, but no website or transmission is completely secure.
        </p>
      </LegalSection>

      <LegalSection heading="Children">
        <p className="m-0">
          This site is not intended for children under 13, and we do not knowingly collect their information.
        </p>
      </LegalSection>

      <LegalSection heading="Your choices">
        <p className="m-0">
          To ask what information we have about you, or to have it corrected or deleted, call (830) 381-1309. To stop texts, reply STOP. Our site does not respond to browser &quot;Do Not Track&quot; signals.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p className="m-0">
          If we update this policy, we will post the new version here with a new effective date.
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

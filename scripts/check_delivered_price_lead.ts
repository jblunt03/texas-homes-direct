/**
 * Local check for a delivered-price lead. Builds the webhook payload only.
 * Does not call the lead route or any webhook.
 */
import { buildLeadWebhookPayload } from '../lib/leadPayload'
import { withDeliveredPricePrefix } from '../lib/leadMessage'

const home = 'The Austin'
const typed = 'Need delivery to my land.'
const message = withDeliveredPricePrefix(home, typed)
const payload = buildLeadWebhookPayload({
  firstName: 'Test',
  lastName: 'Buyer',
  phone: '+18303811309',
  email: '',
  home,
  ownLand: 'Yes',
  message,
  consentTransactional: false,
  consentMarketing: false,
  pageUrl: 'https://example.test/homes/austin-texas-4-bed-2-bath-double-wide',
  utmSource: '',
  utmMedium: '',
  utmCampaign: '',
  consentTimestamp: '2026-12-31T00:00:00.000Z',
})

const expectedKeys = [
  'first_name',
  'last_name',
  'phone',
  'email',
  'home_of_interest',
  'own_land',
  'message',
  'consent_transactional_sms',
  'consent_marketing_sms',
  'consent_text',
  'consent_timestamp',
  'page_url',
  'source',
  'utm_source',
  'utm_medium',
  'utm_campaign',
]

const keys = Object.keys(payload)
const missing = expectedKeys.filter((key) => !keys.includes(key))
const extra = keys.filter((key) => !expectedKeys.includes(key))
if (missing.length || extra.length) {
  console.error('payload keys changed', { missing, extra })
  process.exit(1)
}
if (payload.message !== 'Delivered price request for The Austin\nNeed delivery to my land.') {
  console.error('message prefix failed', payload.message)
  process.exit(1)
}
if (payload.home_of_interest !== 'The Austin' || payload.source !== 'TMHC website') {
  console.error('home or source mismatch', payload)
  process.exit(1)
}
if (withDeliveredPricePrefix(home, '') !== 'Delivered price request for The Austin') {
  console.error('empty message prefix failed')
  process.exit(1)
}

console.log(JSON.stringify(payload, null, 2))
console.log('delivered-price payload check passed')

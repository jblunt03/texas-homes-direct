import {
  CONSENT_MARKETING,
  CONSENT_TRANSACTIONAL,
  LEAD_SOURCE,
} from '@/lib/leadConsent'

export type LeadWebhookInput = {
  firstName: string
  lastName: string
  phone: string
  email: string
  home: string
  ownLand: string
  message: string
  consentTransactional: boolean
  consentMarketing: boolean
  pageUrl: string
  utmSource: string
  utmMedium: string
  utmCampaign: string
  consentTimestamp: string
}

/** Same top-level keys the lead webhook already maps. */
export function buildLeadWebhookPayload(input: LeadWebhookInput) {
  const consentText = [
    input.consentTransactional ? CONSENT_TRANSACTIONAL : '',
    input.consentMarketing ? CONSENT_MARKETING : '',
  ].filter(Boolean).join('\n')

  return {
    first_name: input.firstName,
    last_name: input.lastName,
    phone: input.phone,
    email: input.email,
    home_of_interest: input.home,
    own_land: input.ownLand,
    message: input.message,
    consent_transactional_sms: input.consentTransactional,
    consent_marketing_sms: input.consentMarketing,
    consent_text: consentText,
    consent_timestamp: input.consentTimestamp,
    page_url: input.pageUrl,
    source: LEAD_SOURCE,
    utm_source: input.utmSource,
    utm_medium: input.utmMedium,
    utm_campaign: input.utmCampaign,
  }
}

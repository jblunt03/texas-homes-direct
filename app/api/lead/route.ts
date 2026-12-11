import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

/** Forms on this brand are placeholders and do not forward anywhere. */
export async function POST() {
 return NextResponse.json({ ok: false, error: 'Form not configured' }, { status: 501 })
}

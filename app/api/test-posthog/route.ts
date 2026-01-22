import { getPostHogServer } from '@/lib/posthog-server'

export async function POST() {
  const posthog = getPostHogServer()

  posthog.capture({
    distinctId: 'server-test-user',
    event: 'server_test_event',
  })

  return Response.json({ success: true })
}

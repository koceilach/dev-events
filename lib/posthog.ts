import posthog from 'posthog-js'

if (typeof window !== 'undefined') {
  posthog.init(
    process.env.NEXT_PUBLIC_POSTHOG_KEY!,
    {
      api_host: 'https://eu.i.posthog.com',
      autocapture: true,
    }
  )
}

export default posthog

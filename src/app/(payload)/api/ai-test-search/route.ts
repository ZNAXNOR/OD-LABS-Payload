import configPromise from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { answerKnowledgeQuery } from '@/vectorize/rag'

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  const payload = await getPayload({ config: configPromise })
  const { user } = await payload.auth({ headers: request.headers })
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const query = request.nextUrl.searchParams.get('q')

  if (!query) {
    return NextResponse.json(
      { error: 'Missing "q" query parameter' },
      { status: 400 },
    )
  }

  try {
    const results = await answerKnowledgeQuery(query)

    return NextResponse.json(results)
  } catch (error) {
    console.error('AI Search Error', error)

    return NextResponse.json(
      {
        error: 'AI query failed',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}

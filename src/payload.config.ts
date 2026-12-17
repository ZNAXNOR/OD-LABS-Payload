import { postgresAdapter } from '@payloadcms/db-postgres'
import pg from 'pg'
import { resendAdapter } from '@payloadcms/email-resend'

import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { Categories } from './collections/Categories'
import { LegalPages } from './collections/LegalPages'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Posts } from './collections/Posts'
import { Users } from './collections/Users'
import { Footer } from './Footer/config'
import { Header } from './Header/config'
import { ContactSocials } from './ContactSocials/config'
import { defaultLexical } from '@/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'

import { TestDocuments } from './collections/AI_Knowledgebase/TestDocments'
import { vectorIntegration } from './vectorize/config'
import { plugins } from './plugins'
import { sharpTransformer } from '@payloadcms/transformer-sharp'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  email: resendAdapter({
    defaultFromAddress: 'omkar@notifications.odtechlab.com',
    defaultFromName: 'Omkar Dalvi',
    apiKey: process.env.RESEND_API_KEY || '',
  }),
  admin: {
    components: {
      // The `BeforeLogin` component renders a message that you see while logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeLogin: ['@/components/BeforeLogin'],
      // The `BeforeDashboard` component renders the 'welcome' block that you see after logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeDashboard: ['@/components/BeforeDashboard'],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
    livePreview: {
      breakpoints: [
        {
          label: 'Mobile',
          name: 'mobile',
          width: 375,
          height: 667,
        },
        {
          label: 'Tablet',
          name: 'tablet',
          width: 768,
          height: 1024,
        },
        {
          label: 'Desktop',
          name: 'desktop',
          width: 1440,
          height: 900,
        },
      ],
    },
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  storage: [
    s3Storage({
      enabled: Boolean(process.env.AWS_S3_BUCKET),
      collections: { media: true },
      bucket: process.env.AWS_S3_BUCKET!,
      config: {
        endpoint: process.env.AWS_ENDPOINT_URL_S3,
        region: process.env.AWS_REGION,
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
        },
      },
    }),
  ],
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    pg,
    extensions: ['vector'],
    push: false,
    afterSchemaInit: [vectorIntegration.afterSchemaInitHook],
  }),
  collections: [Pages, Posts, LegalPages, Media, Categories, Users, TestDocuments],
  cors: [getServerSideURL()].filter(Boolean),
  globals: [Header, Footer, ContactSocials],
  plugins: [...plugins],
  secret: process.env.PAYLOAD_SECRET,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present in the Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
    tasks: [],
    autoRun: [
      // Vectorize 1.1.0 queues per-collection bulk preparation jobs on the
      // default queue, so keep the default Payload queue runner active too.
      { cron: '0 */8 * * *', limit: 10 },
      { cron: '0 */8 * * *', queue: 'odlabs-vectorize-realtime', limit: 10 },
      { cron: '0 */8 * * *', queue: 'odlabs-vectorize-bulk-prepare', limit: 5 },
      { cron: '0 */8 * * *', queue: 'odlabs-vectorize-bulk-poll', limit: 10 },
    ],
  },
  upload: { transformers: [sharpTransformer({ collections: { media: { formatOptions: {
        format: 'webp',
        options: {
            quality: 82,
        },
    }, variants: [
        {
            name: 'thumbnail',
            width: 300,
        },
        {
            name: 'square',
            width: 500,
            height: 500,
        },
        {
            name: 'small',
            width: 600,
        },
        {
            name: 'medium',
            width: 900,
        },
        {
            name: 'large',
            width: 1400,
        },
        {
            name: 'xlarge',
            width: 1920,
        },
        {
            name: 'og',
            width: 1200,
            height: 630,
            crop: 'center',
        },
    ], focalPoint: true } } })] },
})

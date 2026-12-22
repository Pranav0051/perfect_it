import path from 'path'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { en as adminLanguage } from '@payloadcms/translations/languages/en'
import { buildConfig } from 'payload'
import { Admins } from './collections/Admins'
import { Media } from './collections/Media'
import { Folders } from './collections/Folders'
import { Tags } from './collections/Tags'
import { WorkshopFAQs } from './collections/WorkshopFAQs'
import { WorkshopRegistrations } from './collections/WorkshopRegistrations'

const dirname = path.resolve(process.cwd(), 'src')

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || 'perfect-it-dev-secret',
  editor: lexicalEditor(),
  db: sqliteAdapter({
    client: {
      url:
        process.env.DATABASE_URI ||
        (process.env.VERCEL ? 'file:/tmp/payload.db' : 'file:./payload.db'),
    },
  }),
  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: 'activity', width: 'full' },
        { widgetSlug: 'collections', width: 'full' },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: 'en',
    supportedLanguages: { en: adminLanguage },
  },
  collections: [Admins, Media, Folders, Tags, WorkshopFAQs, WorkshopRegistrations],
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  localization: {
    locales: [{ code: 'en', label: 'English' }],
    fallback: true,
    defaultLocale: 'en',
  },
  plugins: [mcpPlugin({})],
})

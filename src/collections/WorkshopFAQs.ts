import { revalidateTag } from 'next/cache'
import type { CollectionConfig } from 'payload'

const invalidate = () => {
  try { revalidateTag('workshop-faqs', { expire: 0 }) }
  catch (error) {
    // The standalone Payload CLI has no Next.js request cache.
    if (!(error instanceof Error) || !error.message.includes('static generation store missing')) throw error
  }
}
export const WorkshopFAQs: CollectionConfig = {
  slug: 'workshop-faqs',
  admin: { useAsTitle: 'question', group: 'Workshop' },
  orderable: true,
  access: {
    read: () => true,
    create: ({ req }) => req.user?.collection === 'admins',
    update: ({ req }) => req.user?.collection === 'admins',
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
  ],
  hooks: {
    afterChange: [({ doc }) => { invalidate(); return doc }],
    afterDelete: [({ doc }) => { invalidate(); return doc }],
  },
}

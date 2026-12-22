import type { CollectionConfig, Field } from 'payload'
import { courses, mobilePattern } from '../lib/workshop'

const managed = { create: () => false, update: () => false }
const mobile = (name: string): Field => ({
  name, type: 'text', required: true, maxLength: 10,
  validate: (value: unknown) => (typeof value === 'string' && mobilePattern.test(value)) || 'Enter a valid 10-digit Indian mobile number.',
})
export const WorkshopRegistrations: CollectionConfig = {
  slug: 'workshop-registrations',
  admin: { group: 'Workshop', useAsTitle: 'reference', defaultColumns: ['reference', 'fullName', 'status', 'createdAt'] },
  access: {
    create: ({ req }) => req.context?.checkout === true,
    read: ({ req }) => req.user?.collection === 'admins',
    update: () => false,
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    { name: 'fullName', type: 'text', required: true, minLength: 2, maxLength: 100 },
    mobile('mobile'),
    mobile('whatsapp'),
    { name: 'college', type: 'text', required: true, minLength: 2, maxLength: 150 },
    { name: 'course', type: 'select', required: true, options: courses },
    { name: 'reference', type: 'text', unique: true, access: managed, admin: { readOnly: true } },
    { name: 'tokenHash', type: 'text', unique: true, access: managed, admin: { hidden: true } },
    { name: 'orderId', type: 'text', unique: true, access: managed, admin: { readOnly: true } },
    { name: 'paymentId', type: 'text', access: managed, admin: { readOnly: true } },
    { name: 'status', type: 'select', options: ['pending', 'paid'], defaultValue: 'pending', required: true, access: managed, admin: { readOnly: true } },
  ],
  hooks: {
    beforeChange: [({ data, operation, context }) => {
      if (operation === 'create') {
        if (!context.checkout || typeof context.reference !== 'string' ||
            typeof context.tokenHash !== 'string' || typeof context.orderId !== 'string') {
          throw new Error('Registrations must originate from workshop checkout.')
        }
        return { ...data, reference: context.reference, tokenHash: context.tokenHash, orderId: context.orderId, status: 'pending' }
      }
      return data
    }],
  },
}

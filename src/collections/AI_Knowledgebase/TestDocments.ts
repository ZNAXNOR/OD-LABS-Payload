import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'

export const TestDocuments: CollectionConfig = {
  slug: 'test-documents',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'textarea',
      required: true,
    },
  ],
  versions: false,
  authorship: false,
}

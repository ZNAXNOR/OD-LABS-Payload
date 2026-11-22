import type { Field } from 'payload'

/**
 * Block-level fields for the Capabilities layout.
 * Shown in the block settings when layout === 'capabilities'.
 */
export const capabilityBlockFields: Field[] = [
  {
    name: 'defaultMedia',
    type: 'upload',
    relationTo: 'media',
    label: 'Default overview image',
    required: false,
    admin: {
      condition: (_data, _siblingData, { blockData }) =>
        blockData?.layout === 'capabilities',
      description:
        'Optional image displayed in the sticky preview when no capability is hovered. If omitted, the default procedural/overview graphic is shown.',
    },
  },
  {
    name: 'defaultCssPlaceholder',
    type: 'select',
    label: 'Default graphic pattern (if no image)',
    defaultValue: 'overview',
    options: [
      { label: 'Capabilities Overview Emblem', value: 'overview' },
      { label: 'Japanese Cloud (Kumogata Math)', value: 'japanese-cloud' },
      { label: 'Chinese Mountain Scroll (Shan Shui)', value: 'shan-shui' },
      { label: 'Japanese Wave (Seigaiha Curves)', value: 'seigaiha-wave' },
      { label: 'Zen Wind Streamlines (Flow Field)', value: 'flow-field' },
      { label: 'Harmonic Guilloche (Lotus Rosette)', value: 'harmonic-guilloche' },
      { label: 'Cyber Matrix Grid', value: 'matrix-grid' },
    ],
    admin: {
      condition: (_data, _siblingData, { blockData }) =>
        blockData?.layout === 'capabilities',
      description:
        'Default procedural drawing to display when no capability is hovered and no image is uploaded.',
    },
  },
]

/**
 * Optional metadata fields for each item in the shared ContentBlock columns array.
 * These are only shown when the block uses the capabilities layout.
 */
export const capabilityFields: Field[] = [
  {
    name: 'media',
    type: 'upload',
    relationTo: 'media',
    label: 'Capability image',
    required: false,
    admin: {
      condition: (_data, _siblingData, { blockData }) =>
        blockData?.layout === 'capabilities',
      description:
        'Optional image for this capability. If omitted, a mathematical procedural drawing is generated.',
    },
  },
  {
    name: 'cssPlaceholder',
    type: 'select',
    label: 'Mathematical Drawing Pattern (if no image)',
    defaultValue: 'random',
    options: [
      { label: 'Random (Auto-assigned)', value: 'random' },
      { label: 'Japanese Cloud (Kumogata Math)', value: 'japanese-cloud' },
      { label: 'Chinese Mountain Scroll (Shan Shui)', value: 'shan-shui' },
      { label: 'Japanese Wave (Seigaiha Curves)', value: 'seigaiha-wave' },
      { label: 'Zen Wind Streamlines (Flow Field)', value: 'flow-field' },
      { label: 'Harmonic Guilloche (Lotus Rosette)', value: 'harmonic-guilloche' },
      { label: 'Cyber Matrix Grid', value: 'matrix-grid' },
    ],
    admin: {
      condition: (_data, _siblingData, { blockData }) =>
        blockData?.layout === 'capabilities',
      description:
        'Choose an algorithmic drawing generator when no image is uploaded. Defaults to auto-assigned random generator.',
    },
  },
]

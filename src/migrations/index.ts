import * as migration_20260927_171006_ai_vector from './20260927_171006_ai_vector'
import * as migration_20260928_150741_add_vector_source_metadata from './20260928_150741_add_vector_source_metadata'
import * as migration_20261106_233000_add_placeholder_to_form_blocks from './20261106_233000_add_placeholder_to_form_blocks'
import * as migration_20261107_003000_compulsory_preview_step from './20261107_003000_compulsory_preview_step'
import * as migration_20261107_182500_add_object_key_to_media from './20261107_182500_add_object_key_to_media'

import * as migration_20261110_140000_add_megamenu_preview_fields from './20261110_140000_add_megamenu_preview_fields'
import * as migration_20261121_132000_payload_v4_media_and_forms_rels from './20261121_132000_payload_v4_media_and_forms_rels'
import * as migration_20261121_141000_payload_v4_jobs_schema from './20261121_141000_payload_v4_jobs_schema'
import * as migration_20261122_105000_add_content_capability_fields_and_redirects_user_rel from './20261122_105000_add_content_capability_fields_and_redirects_user_rel'
import * as migration_20261122_120500_add_content_default_media_and_capability_fields from './20261122_120500_add_content_default_media_and_capability_fields'

export const migrations = [
  {
    up: migration_20260927_171006_ai_vector.up,
    down: migration_20260927_171006_ai_vector.down,
    name: '20260927_171006_ai_vector',
  },
  {
    up: migration_20260928_150741_add_vector_source_metadata.up,
    down: migration_20260928_150741_add_vector_source_metadata.down,
    name: '20260928_150741_add_vector_source_metadata',
  },
  {
    up: migration_20261106_233000_add_placeholder_to_form_blocks.up,
    down: migration_20261106_233000_add_placeholder_to_form_blocks.down,
    name: '20261106_233000_add_placeholder_to_form_blocks',
  },
  {
    up: migration_20261107_003000_compulsory_preview_step.up,
    down: migration_20261107_003000_compulsory_preview_step.down,
    name: '20261107_003000_compulsory_preview_step',
  },
  {
    up: migration_20261107_182500_add_object_key_to_media.up,
    down: migration_20261107_182500_add_object_key_to_media.down,
    name: '20261107_182500_add_object_key_to_media',
  },
  {
    up: migration_20261110_140000_add_megamenu_preview_fields.up,
    down: migration_20261110_140000_add_megamenu_preview_fields.down,
    name: '20261110_140000_add_megamenu_preview_fields',
  },
  {
    up: migration_20261121_132000_payload_v4_media_and_forms_rels.up,
    down: migration_20261121_132000_payload_v4_media_and_forms_rels.down,
    name: '20261121_132000_payload_v4_media_and_forms_rels',
  },
  {
    up: migration_20261121_141000_payload_v4_jobs_schema.up,
    down: migration_20261121_141000_payload_v4_jobs_schema.down,
    name: '20261121_141000_payload_v4_jobs_schema',
  },
  {
    up: migration_20261122_105000_add_content_capability_fields_and_redirects_user_rel.up,
    down: migration_20261122_105000_add_content_capability_fields_and_redirects_user_rel.down,
    name: '20261122_105000_add_content_capability_fields_and_redirects_user_rel',
  },
  {
    up: migration_20261122_120500_add_content_default_media_and_capability_fields.up,
    down: migration_20261122_120500_add_content_default_media_and_capability_fields.down,
    name: '20261122_120500_add_content_default_media_and_capability_fields',
  },
]

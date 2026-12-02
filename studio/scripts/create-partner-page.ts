/**
 * Creates the "Partner-Seite" singleton with the real copy from PARTNER-HANDOFF.md §4,
 * only if it doesn't exist yet: an existing document (with the club's edits) is never changed.
 * No sponsors, no photo, no dossier (the club uploads those itself).
 *
 *   SANITY_TARGET_DATASET=production npx sanity exec scripts/create-partner-page.ts --with-user-token
 */
import {getCliClient} from 'sanity/cli'
import {partnerPageContent} from './partner-page-content'

const dataset = process.env.SANITY_TARGET_DATASET
if (!dataset) throw new Error('Set SANITY_TARGET_DATASET (e.g. production)')
const client = getCliClient({apiVersion: '2026-11-30'}).withConfig({dataset})

async function main() {
  const existing = await client.fetch<string[]>(`*[_id in ["partnerPage", "drafts.partnerPage"]]._id`)
  if (existing.length) {
    console.log(`Partner-Seite already exists in "${dataset}" (${existing.join(', ')}), nothing changed`)
    return
  }
  await client.createIfNotExists(partnerPageContent)
  console.log(`Created the Partner-Seite in "${dataset}"`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

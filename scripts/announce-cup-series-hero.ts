// Turn the homepage Hero Takeover into a single, static slide announcing the
// 2027 USAIC North American Drytooling Cup Series.
//
// Uploads the series hero photo (public/events/drytooling-cup-2027/) as a
// Sanity asset, with a hotspot on the athlete so the 16:9 crop keeps them in
// frame, then replaces the takeover's copy, image and buttons. The previous
// Team Trials content stays in the document history in Studio.
//
// Run this script with: npx tsx scripts/announce-cup-series-hero.ts
// Make sure SANITY_WRITE_TOKEN is in your .env.local file
import { config } from 'dotenv'
config({ path: '.env.local' })
import { createClient } from '@sanity/client'
import { readFileSync } from 'fs'
import { join } from 'path'

const client = createClient({
  projectId: 'g8gl3bgu',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
})

async function main() {
  const imagePath = join(process.cwd(), 'public/events/drytooling-cup-2027/hero-drytooling.jpg')
  const imageAsset = await client.assets.upload('image', readFileSync(imagePath), {
    filename: 'drytooling-cup-2027-hero.jpg',
  })

  await client
    .patch('homepage')
    .set({
      'heroTakeover.enabled': true,
      'heroTakeover.title': 'USAIC North American Drytooling Cup Series',
      'heroTakeover.subtitle':
        '2027 National Competition Series. Three stops: Longmont, CO on Jan 9, Halfmoon, NY on Feb 6, and Millcreek, UT on Mar 13.',
      'heroTakeover.image': {
        _type: 'image',
        asset: { _type: 'reference', _ref: imageAsset._id },
        // Keep the athlete in frame when the portrait photo is cropped to 16:9
        hotspot: { _type: 'sanity.imageHotspot', x: 0.58, y: 0.5, width: 0.5, height: 0.4 },
        crop: { _type: 'sanity.imageCrop', top: 0, bottom: 0, left: 0, right: 0 },
      },
      'heroTakeover.buttons': [
        { _key: 'cup-series', _type: 'heroButton', text: 'See the Series', link: '/events/drytooling-cup-2027', show: true },
        {
          _key: 'cup-register-stop-1',
          _type: 'heroButton',
          text: 'Register: Stop 01',
          link: 'https://www.zeffy.com/en-US/ticketing/usaic-north-american-drytooling-cup-longmont',
          show: true,
        },
      ],
    })
    .unset([
      'heroTakeover.ctaText',
      'heroTakeover.ctaLink',
      'heroTakeover.secondaryCtaText',
      'heroTakeover.secondaryCtaLink',
    ])
    .commit()

  console.log(`Hero Takeover now announces the Drytooling Cup Series (image ${imageAsset._id}).`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

<script setup lang="ts">
import { site, ui } from '~~/content/site'
import { PARTNER_PAGE_QUERY } from '~/queries/partner'
import type { PARTNER_PAGE_QUERY_RESULT } from '~/types/sanity.types'

// Always prerendered: without sponsors the page is intro + "Partner werden" (the state at launch).
const { data } = await useSanityQuery<PARTNER_PAGE_QUERY_RESULT>(PARTNER_PAGE_QUERY)
const page = computed(() => data.value?.page ?? null)
const sponsors = computed(() => data.value?.sponsors ?? [])

type Sponsor = PARTNER_PAGE_QUERY_RESULT['sponsors'][number]
const byTier = (tier: Sponsor['tier']) => sponsors.value.filter((s) => s.tier === tier)

const mainSponsors = computed(() => byTier('hauptsponsor'))

/** Tiles per tier: columns, tile height and the logo's `sizes` (≈ 70% of a tile). Mobile first. */
const TILE_TIERS = [
  {
    tier: 'gold',
    grid: 'grid-cols-2 md:grid-cols-3',
    tile: 'h-[104px] md:h-40',
    sizes: '(min-width: 1200px) 260px, (min-width: 768px) 22vw, 32vw',
  },
  {
    tier: 'silber',
    grid: 'grid-cols-2 md:grid-cols-4',
    tile: 'h-[88px] md:h-32',
    sizes: '(min-width: 1200px) 190px, (min-width: 768px) 16vw, 32vw',
  },
  {
    tier: 'bronze',
    grid: 'grid-cols-3 md:grid-cols-5',
    tile: 'h-[72px] !p-2.5 md:h-[104px] md:!p-6',
    sizes: '(min-width: 1200px) 150px, (min-width: 768px) 13vw, 20vw',
  },
  // Funding bodies and associations: same tiles as Bronze; name-only entries show the name as text.
  {
    tier: 'weitere',
    grid: 'grid-cols-3 md:grid-cols-5',
    tile: 'h-[72px] !p-2.5 md:h-[104px] md:!p-6',
    sizes: '(min-width: 1200px) 150px, (min-width: 768px) 13vw, 20vw',
  },
] as const

const tileGroups = computed(() =>
  TILE_TIERS.map((t) => ({ ...t, title: ui.partnerPage.tiers[t.tier], sponsors: byTier(t.tier) })).filter(
    (g) => g.sponsors.length > 0,
  ),
)

const benefits = computed(() => (page.value?.benefits ?? []).filter((b) => b.title))
const hasPhoto = computed(() => Boolean(page.value?.photo?.asset))
const photoCredit = computed(() => page.value?.photo?.credit && `${ui.photoCredit}: ${page.value.photo.credit}`)
const requestHref = computed(
  () =>
    `mailto:${page.value?.contactEmail || site.sponsorEmail}?subject=${encodeURIComponent(ui.partnerPage.requestSubject)}`,
)

const { url: imageUrl } = useSanityImage()
const pageUrl = `${site.url}/partner`
const title = `${ui.partnerPage.metaTitle} – ${site.name}`
const description = page.value?.intro || ui.partnerPage.metaDescription
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: pageUrl,
  ogLocale: 'de_CH',
  ogSiteName: site.name,
  ogImage: page.value?.photo?.asset ? imageUrl(page.value.photo, 1200, 1200 / 630) : `${site.url}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
})
useHead({ link: [{ rel: 'canonical', href: pageUrl }] })
</script>

<template>
  <main id="main">
    <!-- 1. Intro; "Partner werden" jumps to the section below (full-width button on mobile) -->
    <UiContainer
      class="flex flex-col gap-5 pb-10 pt-12 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-8 md:pb-[72px] md:pt-24"
    >
      <div class="flex max-w-[720px] flex-col gap-5 md:gap-6">
        <span class="label text-grey">{{ ui.partnerPage.overline }}</span>
        <h1 class="display text-[52px] text-purple md:text-[96px]">{{ ui.partnerPage.title }}</h1>
        <p v-if="page?.intro" class="m-0 md:text-[21px]">{{ page.intro }}</p>
      </div>
      <UiButton href="#partner-werden" class="w-full md:w-auto">{{ ui.partnerPage.become }}</UiButton>
    </UiContainer>

    <!-- 2–6. Sponsors by tier, then "Weitere Partner"; empty tiers are left out -->
    <UiContainer
      v-if="sponsors.length"
      class="flex flex-col gap-12 pb-[72px] md:gap-20 md:pb-28"
    >
      <section
        v-if="mainSponsors.length"
        :aria-labelledby="'tier-hauptsponsor'"
        class="flex flex-col gap-5 md:gap-7"
      >
        <div class="border-b border-silver pb-3">
          <h2 id="tier-hauptsponsor" class="display text-[28px] text-purple md:text-[40px]">
            {{ ui.partnerPage.tiers.hauptsponsor }}
          </h2>
        </div>
        <div
          v-for="sponsor in mainSponsors"
          :key="sponsor._id"
          class="flex flex-col gap-5 md:flex-row md:flex-wrap md:items-center md:gap-10"
        >
          <SiteSponsorTile
            :name="sponsor.name"
            :url="sponsor.url"
            :logo="sponsor.logo"
            sizes="(min-width: 1200px) 480px, 70vw"
            loading="eager"
            class="h-40 md:h-60 md:flex-[1.4_1_480px]"
          />
          <div
            v-if="sponsor.description || sponsor.url"
            class="flex flex-col gap-3 md:flex-[1_1_320px] md:gap-4"
          >
            <p v-if="sponsor.description" class="m-0 text-[16px] text-grey md:text-[20px] md:text-black">
              {{ sponsor.description }}
            </p>
            <a
              v-if="sponsor.url"
              :href="sponsor.url"
              target="_blank"
              rel="sponsored noopener"
              class="label inline-flex min-h-11 items-center gap-2.5 self-start !text-[13px] text-purple no-underline hover:underline md:!text-[14px]"
            >
              {{ ui.partnerPage.toWebsite }} <UiExternalIcon />
              <span class="sr-only">{{ sponsor.name }} {{ ui.partnerPage.newTab }}</span>
            </a>
          </div>
        </div>
      </section>

      <section
        v-for="group in tileGroups"
        :key="group.tier"
        :aria-labelledby="`tier-${group.tier}`"
        class="flex flex-col gap-5 md:gap-7"
      >
        <div class="border-b border-silver pb-3">
          <h2 :id="`tier-${group.tier}`" class="display text-[28px] text-purple md:text-[40px]">{{ group.title }}</h2>
        </div>
        <ul class="m-0 grid list-none gap-3 p-0 md:gap-5" :class="group.grid">
          <li v-for="sponsor in group.sponsors" :key="sponsor._id" class="flex">
            <SiteSponsorTile
              :name="sponsor.name"
              :url="sponsor.url"
              :logo="sponsor.logo"
              :sizes="group.sizes"
              class="w-full"
              :class="group.tile"
            />
          </li>
        </ul>
      </section>
    </UiContainer>

    <!-- 6. Partner werden -->
    <section id="partner-werden" :aria-labelledby="'partner-werden-title'" class="scroll-mt-16 border-t border-silver md:scroll-mt-[84px]">
      <UiContainer class="flex flex-col gap-16 py-14 md:py-28 lg:flex-row lg:items-center">
        <!-- Desktop: 4:5 photo on the left -->
        <figure v-if="hasPhoto" class="m-0 hidden lg:block lg:flex-[1.2_1_480px]">
          <UiPhotoAccent side="left">
            <UiSanityPicture
              :image="page!.photo"
              :aspect="4 / 5"
              sizes="(min-width: 1200px) 580px, 50vw"
              class="aspect-[4/5] w-full rounded-sm"
            />
          </UiPhotoAccent>
          <figcaption v-if="photoCredit" class="pl-8 pt-3 text-[14px] text-grey">{{ photoCredit }}</figcaption>
        </figure>

        <div class="flex flex-col gap-5 md:gap-6" :class="hasPhoto ? 'lg:flex-[1_1_400px]' : 'max-w-[720px]'">
          <UiSectionHeading :overline="ui.partnerPage.sponsoring">
            <span id="partner-werden-title">{{ ui.partnerPage.becomeTitle }}</span>
          </UiSectionHeading>

          <!-- Mobile/tablet: 3:2 photo between heading and text -->
          <figure v-if="hasPhoto" class="m-0 lg:hidden">
            <UiPhotoAccent side="left">
              <UiSanityPicture
                :image="page!.photo"
                :aspect="3 / 2"
                sizes="100vw"
                class="aspect-[3/2] w-full rounded-sm"
              />
            </UiPhotoAccent>
            <figcaption v-if="photoCredit" class="pl-5 pt-3 text-[14px] text-grey md:pl-8">{{ photoCredit }}</figcaption>
          </figure>

          <p v-if="page?.becomePartnerText" class="m-0 md:text-[19px]">{{ page.becomePartnerText }}</p>

          <dl v-if="benefits.length" class="m-0 flex flex-col border-b border-silver">
            <div v-for="benefit in benefits" :key="benefit._key" class="flex flex-col gap-1 border-t border-silver py-3.5">
              <dt class="display text-[20px] !font-bold md:text-[22px]">{{ benefit.title }}</dt>
              <dd class="m-0 text-[16px] leading-normal text-grey">{{ benefit.text }}</dd>
            </div>
          </dl>

          <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <UiButton :href="requestHref">{{ ui.partnerPage.request }}</UiButton>
            <UiButton v-if="page?.dossierUrl" :href="page.dossierUrl" variant="secondary" external>
              {{ ui.partnerPage.dossier }}<span class="sr-only"> {{ ui.partnerPage.newTab }}</span>
            </UiButton>
          </div>
        </div>
      </UiContainer>
    </section>
  </main>
</template>

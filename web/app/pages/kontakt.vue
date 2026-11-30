<script setup lang="ts">
import { site, ui } from '~~/content/site'

const contact = site.contact
const training = contact.training
const stadium = contact.stadium
const mailto = (subject?: string) =>
  `mailto:${site.contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

const title = `${ui.contact.metaTitle} – ${site.name}`
useSeoMeta({
  title,
  description: ui.contact.metaDescription,
  ogTitle: title,
  ogDescription: ui.contact.metaDescription,
  ogType: 'website',
  ogUrl: `${site.url}/kontakt`,
  ogLocale: 'de_CH',
  ogSiteName: site.name,
  ogImage: `${site.url}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
})
useHead({ link: [{ rel: 'canonical', href: `${site.url}/kontakt` }] })
</script>

<template>
  <main id="main">
    <!-- 1. Intro -->
    <UiContainer class="flex flex-col gap-5 pb-10 pt-12 md:gap-7 md:pb-16 md:pt-24">
      <span class="label text-grey">{{ ui.contact.overline }}</span>
      <h1 class="display text-[56px] text-purple md:text-[96px]">{{ ui.contact.title }}</h1>
      <p class="m-0 max-w-[640px] md:text-[21px]">{{ contact.intro }}</p>
      <a
        :href="mailto()"
        class="display self-start border-b-[3px] border-purple pb-1 text-[28px] !text-purple no-underline [font-stretch:75%] [overflow-wrap:anywhere] hover:border-black hover:!text-black md:border-b-4 md:pb-1.5 md:text-[48px]"
      >{{ site.contactEmail }}</a>
    </UiContainer>

    <!-- 2. Topics: open columns, each one mailto link with a prefilled subject -->
    <section :aria-label="ui.contact.topicsLabel" class="pb-16 md:pb-28">
      <UiContainer>
        <ul class="m-0 grid list-none gap-1 p-0 md:grid-cols-2 md:gap-x-10 md:gap-y-8 lg:grid-cols-4">
          <li v-for="topic in contact.topics" :key="topic.subject" class="flex">
            <a
              :href="mailto(topic.subject)"
              class="group flex w-full flex-col gap-2.5 border-t border-silver pb-2 pt-5 !text-black no-underline md:gap-3 md:pb-0 md:pt-6"
            >
              <span class="label !text-[12px] text-grey">{{ topic.label }}</span>
              <h2
                class="display text-[24px] text-purple decoration-2 underline-offset-4 group-hover:underline group-focus-visible:underline md:text-[30px]"
              >
                {{ topic.title }}
              </h2>
              <p class="m-0 text-[16px] leading-normal text-grey">{{ topic.text }}</p>
              <span
                class="label mt-auto inline-flex items-center gap-2.5 pt-2 !text-[13px] text-purple underline-offset-4 group-hover:underline"
              >
                {{ ui.contact.writeUs }} <UiArrowIcon />
              </span>
            </a>
          </li>
        </ul>
      </UiContainer>
    </section>

    <!-- 3. Training: same dark panel as the standings -->
    <section v-if="training" id="training" :aria-label="ui.contact.trainingTitle" class="pb-16 md:pb-28">
      <UiContainer width="wide" class="!px-4 md:!px-10">
        <div
          class="on-dark flex flex-col gap-5 rounded-md bg-black px-5 py-7 md:flex-row md:flex-wrap md:items-start md:gap-x-16 md:gap-y-12 md:p-12"
        >
          <div class="flex flex-col gap-6 md:flex-[1_1_320px]">
            <h2 class="display text-[40px] text-white md:text-[60px]">
              {{ ui.contact.trainingTitle }}<br>
              <span class="text-[24px] text-silver md:text-[36px]">{{ training.season }}</span>
            </h2>
            <p v-if="training.note" class="m-0 hidden max-w-[380px] text-silver md:block">{{ training.note }}</p>
            <div class="hidden md:block">
              <UiButton :href="mailto('Probetraining')" variant="inverse">{{ ui.contact.trialTraining }}</UiButton>
            </div>
          </div>

          <dl class="m-0 flex flex-col md:flex-[1.3_1_420px]">
            <div class="flex flex-col gap-0.5 py-3.5 md:flex-row md:items-center md:justify-between md:gap-4 md:py-[18px]">
              <dt class="label !text-[12px] text-silver">{{ ui.contact.days }}</dt>
              <dd class="display m-0 text-[24px] !font-bold text-white md:text-[30px]">{{ training.days }}</dd>
            </div>
            <div class="flex flex-col gap-0.5 border-t border-grey py-3.5 md:flex-row md:items-center md:justify-between md:gap-4 md:py-[18px]">
              <dt class="label !text-[12px] text-silver">{{ ui.contact.time }}</dt>
              <dd class="display m-0 text-[24px] !font-bold text-white md:text-[30px]">{{ training.time }}</dd>
            </div>
            <div class="flex flex-col gap-0.5 border-t border-grey py-3.5 md:flex-row md:items-center md:justify-between md:gap-4 md:py-[18px]">
              <dt class="label !text-[12px] text-silver">{{ ui.contact.place }}</dt>
              <dd class="m-0 flex flex-col items-start gap-3 md:items-end">
                <span class="display text-[24px] !font-bold text-white md:text-[30px]">{{ training.place }}</span>
                <a
                  v-if="training.mapUrl"
                  :href="training.mapUrl"
                  target="_blank"
                  rel="noopener"
                  class="label inline-flex items-center gap-2 py-1 !text-[12px] no-underline hover:underline"
                >
                  {{ ui.contact.openMap }} <UiExternalIcon /><span class="sr-only">{{ ui.contact.newTab }}</span>
                </a>
              </dd>
            </div>
          </dl>

          <!-- Mobile: note and button below the details -->
          <p v-if="training.note" class="m-0 text-silver md:hidden">{{ training.note }}</p>
          <UiButton :href="mailto('Probetraining')" variant="inverse" class="md:hidden">{{ ui.contact.trialTraining }}</UiButton>
        </div>
      </UiContainer>
    </section>

    <!-- 4. Stadium -->
    <section :aria-label="ui.contact.stadiumLabel" class="border-t border-silver py-14 md:py-28">
      <UiContainer class="flex flex-col gap-5 md:flex-row md:flex-wrap md:items-center md:gap-16">
        <div class="flex flex-col gap-5 md:flex-[1_1_380px] md:gap-6" :class="{ 'max-w-[720px]': !stadium.image }">
          <UiSectionHeading :overline="ui.contact.homeGames">{{ stadium.name }}</UiSectionHeading>

          <UiPhotoAccent v-if="stadium.image" side="right" class="md:hidden">
            <picture>
              <source v-if="stadium.image.srcsetAvif" type="image/avif" :srcset="stadium.image.srcsetAvif" sizes="100vw">
              <img
                :src="stadium.image.src"
                :srcset="stadium.image.srcset"
                sizes="100vw"
                :alt="stadium.image.alt"
                :width="stadium.image.width"
                :height="stadium.image.height"
                loading="lazy"
                class="aspect-[3/2] w-full rounded-sm object-cover"
              >
            </picture>
          </UiPhotoAccent>

          <dl class="m-0 flex flex-col border-b border-silver">
            <div
              v-if="stadium.address"
              class="flex flex-col gap-1 border-t border-silver py-3.5 md:flex-row md:justify-between md:gap-4"
            >
              <dt class="label !text-[11px] text-grey md:!text-[12px]">{{ ui.contact.address }}</dt>
              <dd class="m-0 font-semibold md:text-right">{{ stadium.address }}</dd>
            </div>
            <div
              v-if="stadium.directions"
              class="flex flex-col gap-1 border-t border-silver py-3.5 md:flex-row md:justify-between md:gap-4"
            >
              <dt class="label !text-[11px] text-grey md:!text-[12px]">{{ ui.contact.directions }}</dt>
              <dd class="m-0 font-semibold md:text-right">{{ stadium.directions }}</dd>
            </div>
            <div
              v-if="site.postalAddress.length"
              class="flex flex-col gap-1 border-t border-silver py-3.5 md:flex-row md:justify-between md:gap-4"
            >
              <dt class="label !text-[11px] text-grey md:!text-[12px]">{{ ui.contact.postal }}</dt>
              <dd class="m-0 font-semibold md:text-right">
                <address class="not-italic">
                  <span v-for="line in site.postalAddress" :key="line" class="block">{{ line }}</span>
                </address>
              </dd>
            </div>
          </dl>

          <div class="flex flex-wrap gap-x-7 gap-y-3">
            <a
              :href="stadium.googleMapsUrl"
              target="_blank"
              rel="noopener"
              class="label inline-flex min-h-11 items-center gap-2 !text-[13px] text-purple no-underline hover:underline"
            >
              {{ ui.contact.googleMaps }} <UiExternalIcon /><span class="sr-only">{{ ui.contact.newTab }}</span>
            </a>
          </div>
        </div>

        <UiPhotoAccent v-if="stadium.image" side="right" class="hidden md:block md:flex-[1.4_1_480px]">
          <picture>
            <source
              v-if="stadium.image.srcsetAvif"
              type="image/avif"
              :srcset="stadium.image.srcsetAvif"
              sizes="(min-width: 1200px) 640px, 55vw"
            >
            <img
              :src="stadium.image.src"
              :srcset="stadium.image.srcset"
              sizes="(min-width: 1200px) 640px, 55vw"
              :alt="stadium.image.alt"
              :width="stadium.image.width"
              :height="stadium.image.height"
              loading="lazy"
              class="aspect-[3/2] w-full rounded-sm object-cover"
            >
          </picture>
        </UiPhotoAccent>
      </UiContainer>
    </section>
  </main>
</template>

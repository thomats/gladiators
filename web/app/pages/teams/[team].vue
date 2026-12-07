<script setup lang="ts">
import { site, ui } from '~~/content/site'
import { TEAM_PAGE_QUERY } from '~/queries/teams'
import type { TEAM_PAGE_QUERY_RESULT } from '~/types/sanity.types'

const route = useRoute()
const slug = route.params.team as string

const [{ data: team }, teams] = await Promise.all([
  useSanityQuery<TEAM_PAGE_QUERY_RESULT>(TEAM_PAGE_QUERY, { slug, showHiddenTeams: useShowHiddenTeams() }),
  useTeams(),
])

if (!team.value) {
  throw createError({ statusCode: 404, statusMessage: ui.notFound.metaTitle, fatal: true })
}

const seasonLabel = computed(() => team.value?.season?.label || team.value?.season?.year?.toString() || null)
const overline = computed(() =>
  [team.value?.league, seasonLabel.value && `${ui.teams.season} ${seasonLabel.value}`].filter(Boolean).join(' · '),
)

const units = computed(() => groupByUnit(team.value?.players ?? []))
const playerGroups = computed(() =>
  UNITS.map((unit) => ({ unit, title: ui.teams.groups[unit], players: units.value[unit] })).filter(
    (g) => g.players.length > 0,
  ),
)
const staff = computed(() => team.value?.staff ?? [])
const isEmpty = computed(() => playerGroups.value.length === 0 && staff.value.length === 0)

/** Minors without consent come without last name (query), so they show the initial instead. */
const displayLastName = (p: { lastName: string | null; lastInitial: string | null }) =>
  p.lastName ?? (p.lastInitial ? `${p.lastInitial}.` : '')

const hasPhoto = computed(() => Boolean(team.value?.teamPhoto?.asset))
const photoCredit = computed(() => team.value?.teamPhoto?.credit && `${ui.photoCredit}: ${team.value.teamPhoto.credit}`)

// Social preview: team photo cropped around its hotspot to 1200×630, otherwise the site image.
const { url: imageUrl } = useSanityImage()
const pageUrl = `${site.url}/teams/${slug}`
const title = `${team.value.name} – ${site.name}`
const description = team.value.description ?? ui.teams.metaDescription(team.value.name ?? '')
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: pageUrl,
  ogLocale: 'de_CH',
  ogSiteName: site.name,
  ogImage: team.value.teamPhoto?.asset ? imageUrl(team.value.teamPhoto, 1200, 1200 / 630) : `${site.url}/og-image.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
})
useHead({ link: [{ rel: 'canonical', href: pageUrl }] })
</script>

<template>
  <main v-if="team" id="main">
    <!-- Intro: switcher, team name, description; photo right on desktop -->
    <UiContainer
      class="flex flex-col gap-5 pb-12 pt-10 md:pb-24 md:pt-[72px] lg:flex-row lg:flex-wrap lg:items-center lg:gap-14"
    >
      <div class="flex flex-col gap-5 md:gap-6 lg:flex-[1_1_400px]">
        <SiteTeamSwitcher v-if="teams.length > 1" :teams="teams" :current="slug" />
        <div class="mt-2 flex flex-col gap-2.5 md:mt-4 md:gap-3.5">
          <span v-if="overline" class="label !text-[11px] text-grey md:!text-[13px]">{{ overline }}</span>
          <h1 class="display text-[56px] text-purple [overflow-wrap:anywhere] md:text-[96px]">{{ team.name }}</h1>
        </div>
        <p v-if="team.description" class="m-0 md:max-w-[460px] md:text-[20px]">{{ team.description }}</p>
      </div>

      <figure class="m-0 mt-2 lg:mt-0 lg:flex-[1.2_1_480px]">
        <UiPhotoAccent side="left">
          <!-- No team photo yet: same dark placeholder as the player cards -->
          <div
            v-if="!hasPhoto"
            aria-hidden="true"
            class="photo-placeholder flex aspect-video w-full items-center justify-center rounded-sm"
          >
            <span class="font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-silver/80 md:text-[14px]">
              {{ ui.teamPhotoComingSoon }}
            </span>
          </div>
          <UiSanityPicture
            v-else
            :image="team.teamPhoto"
            :aspect="16 / 9"
            sizes="(min-width: 1200px) 600px, (min-width: 1024px) 50vw, 100vw"
            loading="eager"
            fetchpriority="high"
            class="aspect-video w-full rounded-sm"
          />
        </UiPhotoAccent>
        <figcaption v-if="photoCredit" class="pl-5 pt-3 text-[14px] text-grey md:pl-8">{{ photoCredit }}</figcaption>
      </figure>
    </UiContainer>

    <!-- Roster -->
    <UiContainer class="flex flex-col gap-12 pb-[72px] md:gap-20 md:pb-28">
      <p v-if="isEmpty" class="m-0 border-t border-silver pt-6 md:text-[20px]">
        {{ ui.teams.rosterComing(seasonLabel) }}
      </p>

      <SiteRosterGroup
        v-for="group in playerGroups"
        :key="group.unit"
        :title="group.title"
        :count="ui.teams.players(group.players.length)"
      >
        <SitePlayerCard
          v-for="player in group.players"
          :key="player._id"
          :first-name="player.firstName ?? ''"
          :last-name="displayLastName(player)"
          :detail="player.position ?? ''"
          :number="player.number"
          :photo="player.photo"
        />
      </SiteRosterGroup>

      <SiteRosterGroup v-if="staff.length" :title="ui.teams.groups.staff" :count="ui.teams.people(staff.length)">
        <SitePlayerCard
          v-for="person in staff"
          :key="person._id"
          variant="staff"
          :first-name="splitName(person.name ?? '').first"
          :last-name="splitName(person.name ?? '').last"
          :detail="person.role ?? ''"
          :photo="person.photo"
        />
      </SiteRosterGroup>
    </UiContainer>
  </main>
</template>

<script setup lang="ts">
import { site, ui } from '~~/content/site'

const newsCount = await useNewsCount()

// Ticket buttons go straight to the ticket shop when there is one, otherwise to the section on the landing page.
const ticketsHref = site.tickets.ticketShopUrl ?? '/#tickets'
const ticketsExternal = Boolean(site.tickets.ticketShopUrl)

// Only link to sections/pages that actually exist (no broken links).
const links = computed(() =>
  [
    newsCount.value > 0 && { href: '/news', label: ui.nav.news },
    { href: '/#tabelle', label: ui.nav.standings },
    site.partners.length > 0 && { href: '/#partner', label: ui.nav.partners },
    { href: '/kontakt', label: ui.nav.contact },
  ].filter((l): l is { href: string; label: string } => Boolean(l)),
)

const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (menuOpen.value = false))

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') menuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-silver bg-white" @keydown="onKeydown">
    <UiContainer class="flex h-16 items-center justify-between gap-6 lg:h-[84px]">
      <a href="/" :aria-label="ui.homeLabel" class="shrink-0">
        <img
          src="/logo/gladiators-logo-horizontal.svg"
          alt=""
          width="213"
          height="60"
          class="hidden h-[60px] w-[213px] lg:block"
        >
        <img
          src="/logo/gladiators-shield.svg"
          alt=""
          width="44"
          height="46"
          class="block h-[46px] w-[44px] lg:hidden"
        >
      </a>

      <!-- Desktop -->
      <nav :aria-label="ui.mainNav" class="hidden items-center gap-8 lg:flex">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="label !text-[14px] !text-black no-underline hover:!text-purple"
        >{{ link.label }}</a>
        <a
          :href="ticketsHref"
          :target="ticketsExternal ? '_blank' : undefined"
          :rel="ticketsExternal ? 'noopener' : undefined"
          class="label rounded-sm bg-purple px-6 py-3.5 !text-[14px] !tracking-[0.1em] !text-white no-underline hover:bg-black"
        >{{ ui.nav.tickets }}</a>
      </nav>

      <!-- Mobile -->
      <div class="flex items-center gap-2 lg:hidden">
        <a
          :href="ticketsHref"
          :target="ticketsExternal ? '_blank' : undefined"
          :rel="ticketsExternal ? 'noopener' : undefined"
          class="label rounded-sm bg-purple px-4 py-3 !text-white no-underline hover:bg-black"
        >{{ ui.nav.tickets }}</a>
        <button
          type="button"
          class="flex size-11 items-center justify-center text-black"
          :aria-label="menuOpen ? ui.menuClose : ui.menuOpen"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <svg v-if="!menuOpen" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          <svg v-else aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </UiContainer>

    <!-- Mobile menu (not designed yet: simple full-width list of the same links) -->
    <nav
      v-show="menuOpen"
      id="mobile-menu"
      :aria-label="ui.mainNav"
      class="border-t border-silver bg-white lg:hidden"
    >
      <ul class="m-0 list-none p-0">
        <li v-for="link in links" :key="link.href" class="border-b border-lilac last:border-0">
          <a
            :href="link.href"
            class="label flex min-h-14 items-center px-5 !text-[15px] !text-black no-underline hover:!text-purple"
            @click="menuOpen = false"
          >{{ link.label }}</a>
        </li>
      </ul>
    </nav>
  </header>
</template>

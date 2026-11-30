<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="label sr-only z-50 bg-purple !text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:px-4 focus:py-3"
    >Zum Inhalt springen</a>
    <SiteHeader />
    <div class="flex-1">
      <slot />
    </div>
    <SiteFooter />
  </div>
</template>

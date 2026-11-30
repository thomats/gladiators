<script setup lang="ts">
import { ui, type StandingsRow } from '~~/content/site'

defineProps<{
  title: string
  season: string
  rows: StandingsRow[]
  /** Link to the full table; hidden until /tabelle exists */
  fullTableHref?: string
}>()

const th = 'bg-lilac px-2 py-3 text-left text-[11px] font-semibold tracking-[0.08em] text-black md:px-3.5 md:text-[12px] md:tracking-[0.1em]'
const td = 'border-b border-lilac px-2 py-3 text-[14px] font-semibold md:px-3.5 md:text-[15px]'
</script>

<template>
  <section id="tabelle" class="pb-16 md:pb-28">
    <UiContainer width="wide" class="!px-4 md:!px-10">
      <div
        class="on-dark flex flex-col gap-6 rounded-md bg-black px-3 py-7 md:gap-12 md:p-10 lg:flex-row lg:items-start"
      >
        <div class="flex flex-col gap-6 px-1 lg:order-last lg:px-0">
          <h2 class="display whitespace-nowrap text-[40px] text-white md:text-[60px]">
            {{ title }}<br><span class="text-[26px] text-silver md:text-[60px]">{{ season }}</span>
          </h2>
          <UiArrowLink v-if="fullTableHref" :href="fullTableHref" icon-first class="hidden lg:inline-flex">
            {{ ui.standings.fullTable }}
          </UiArrowLink>
        </div>

        <div class="overflow-x-auto rounded-sm bg-white lg:flex-1">
          <table class="w-full border-collapse font-display uppercase tabular-nums text-black">
            <caption class="sr-only">{{ ui.standings.caption }}</caption>
            <thead>
              <tr>
                <th :class="th" scope="col"><span class="sr-only">{{ ui.standings.rankLong }}</span></th>
                <th :class="th" scope="col">{{ ui.standings.team }}</th>
                <th :class="[th, 'hidden md:table-cell']" scope="col"><abbr :title="ui.standings.playedLong" class="no-underline">{{ ui.standings.played }}</abbr></th>
                <th :class="th" scope="col"><abbr :title="ui.standings.wonLong" class="no-underline">{{ ui.standings.won }}</abbr></th>
                <th :class="th" scope="col"><abbr :title="ui.standings.lostLong" class="no-underline">{{ ui.standings.lost }}</abbr></th>
                <th :class="[th, 'hidden md:table-cell']" scope="col"><abbr :title="ui.standings.pointsForLong" class="no-underline">{{ ui.standings.pointsFor }}</abbr></th>
                <th :class="[th, 'hidden md:table-cell']" scope="col"><abbr :title="ui.standings.pointsAgainstLong" class="no-underline">{{ ui.standings.pointsAgainst }}</abbr></th>
                <th :class="th" scope="col"><abbr :title="ui.standings.pctLong" class="no-underline">{{ ui.standings.pct }}</abbr></th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(row, i) in rows"
                :key="row.team"
                class="[&:last-child>td]:border-b-0"
                :class="row.isUs ? 'bg-lilac font-extrabold text-purple' : ''"
              >
                <td :class="[td, 'md:w-7', row.isUs ? 'text-purple' : 'text-grey']">{{ i + 1 }}</td>
                <th :class="[td, 'text-left']" scope="row" :style="{ fontWeight: row.isUs ? 800 : 600 }">
                  <span class="flex items-center gap-2 whitespace-nowrap md:gap-3">
                    <!-- Fixed 25×26 slot so names line up; logos keep their proportions inside it -->
                    <span class="flex h-[21px] w-5 shrink-0 items-center justify-center md:h-[26px] md:w-[25px]">
                      <img
                        v-if="row.logo"
                        :src="row.logo"
                        alt=""
                        width="25"
                        height="26"
                        loading="lazy"
                        class="max-h-full max-w-full object-contain"
                      >
                    </span>
                    {{ row.team }}
                  </span>
                </th>
                <td :class="[td, 'hidden md:table-cell']">{{ row.played }}</td>
                <td :class="td">{{ row.won }}</td>
                <td :class="td">{{ row.lost }}</td>
                <td :class="[td, 'hidden md:table-cell']">{{ row.pointsFor }}</td>
                <td :class="[td, 'hidden md:table-cell']">{{ row.pointsAgainst }}</td>
                <td :class="td">{{ formatPct(row.won, row.played) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <UiArrowLink v-if="fullTableHref" :href="fullTableHref" icon-first class="px-1 lg:hidden">
          {{ ui.standings.fullTable }}
        </UiArrowLink>
      </div>
    </UiContainer>
  </section>
</template>

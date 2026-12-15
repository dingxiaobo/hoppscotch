<template>
  <header
    data-tauri-drag-region
    class="grid grid-cols-5 grid-rows-1 gap-2 overflow-x-auto overflow-y-hidden p-2"
  >
    <div
      data-tauri-drag-region
      class="col-span-2 flex items-center justify-between space-x-2"
      :style="{
        paddingTop: platform.ui?.appHeader?.paddingTop?.value,
        paddingLeft: platform.ui?.appHeader?.paddingLeft?.value,
      }"
    >
      <HoppButtonSecondary
        class="!font-bold uppercase tracking-wide !text-secondaryDark hover:bg-primaryDark focus-visible:bg-primaryDark"
        :label="t('app.name')"
        to="/"
      />
    </div>
    <div
      data-tauri-drag-region
      class="col-span-1 flex items-center justify-between space-x-2"
    >
      <AppSpotlightSearch />
    </div>
    <div
      data-tauri-drag-region
      class="col-span-2 flex items-center justify-end space-x-2"
    >
      <HoppButtonSecondary
        v-tippy="{ theme: 'tooltip', allowHTML: true }"
        :title="`${t('support.title')} <kbd>?</kbd>`"
        :icon="IconLifeBuoy"
        class="rounded hover:bg-primaryDark focus-visible:bg-primaryDark"
        @click="invokeAction('modals.support.toggle')"
      />
    </div>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from "@composables/i18n"
import { invokeAction } from "@helpers/actions"
import { platform } from "~/platform"
import IconLifeBuoy from "~icons/lucide/life-buoy"

const t = useI18n()
</script>

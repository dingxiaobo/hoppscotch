<template>
  <AppShortcuts :show="showShortcuts" @close="showShortcuts = false" />
  <component
    :is="ResponseInterfaceAsync"
    v-if="isDrawerOpen"
    :show="isDrawerOpen"
    @close="isDrawerOpen = false"
  />
</template>

<script setup lang="ts">
import { defineAsyncComponent, ref } from "vue"
import { defineActionHandler } from "~/helpers/actions"

const ResponseInterfaceAsync = defineAsyncComponent(
  () => import("~/components/http/ResponseInterface.vue")
)

const showShortcuts = ref(false)
const isDrawerOpen = ref(false)

defineActionHandler("flyouts.keybinds.toggle", () => {
  showShortcuts.value = !showShortcuts.value
})

defineActionHandler("response.schema.toggle", () => {
  isDrawerOpen.value = !isDrawerOpen.value
})

// Online-only actions (login, share, instance switching) are disabled in the
// local-only build. Keep no-op handlers so stale shortcuts don't throw.
for (const action of [
  "modals.share.toggle",
  "modals.login.toggle",
  "modals.instance-switcher.toggle",
  "share.request",
] as const) {
  defineActionHandler(action, () => {
    // no-op
  })
}
</script>

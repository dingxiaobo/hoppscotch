<template>
  <div class="flex justify-between bg-primary">
    <div class="flex">
      <HoppButtonSecondary
        v-tippy="{ theme: 'tooltip' }"
        :title="EXPAND_NAVIGATION ? t('hide.sidebar') : t('show.sidebar')"
        :icon="IconSidebar"
        class="transform"
        :class="{ '-rotate-180': !EXPAND_NAVIGATION }"
        @click="EXPAND_NAVIGATION = !EXPAND_NAVIGATION"
      />
      <tippy interactive trigger="click" theme="popover">
        <HoppButtonSecondary
          v-tippy="{ theme: 'tooltip' }"
          :title="t('settings.interceptor')"
          :icon="IconShieldCheck"
        />
        <template #content>
          <AppKernelInterceptor />
        </template>
      </tippy>
    </div>
    <div class="flex">
      <tippy
        interactive
        trigger="click"
        theme="popover"
        :on-shown="() => tippyActions!.focus()"
      >
        <HoppButtonSecondary
          :icon="IconHelpCircle"
          class="!rounded-none"
          :label="`${t('app.help')}`"
        />
        <template #content="{ hide }">
          <div
            ref="tippyActions"
            class="flex flex-col focus:outline-none"
            tabindex="0"
            @keyup.d="documentation!.$el.click()"
            @keyup.s="shortcuts!.$el.click()"
            @keyup.escape="hide()"
          >
            <HoppSmartItem
              ref="documentation"
              :icon="IconBook"
              :label="`${t('app.documentation')}`"
              to="https://docs.hoppscotch.io"
              blank
              :shortcut="['D']"
              @click="hide()"
            />
            <HoppSmartItem
              ref="shortcuts"
              :icon="IconZap"
              :label="`${t('app.keyboard_shortcuts')}`"
              :shortcut="['S']"
              @click="
                () => {
                  invokeAction('flyouts.keybinds.toggle')
                  hide()
                }
              "
            />
            <hr />
            <HoppSmartItem
              :icon="IconGithub"
              :label="`${t('app.github')}`"
              to="https://github.com/hoppscotch/hoppscotch"
              blank
              @click="hide()"
            />
            <HoppSmartItem
              :icon="IconLock"
              :label="`${t('app.terms_and_privacy')}`"
              to="https://docs.hoppscotch.io/support/privacy"
              blank
              @click="hide()"
            />
            <div class="flex px-4 py-2 opacity-50">
              {{ `${t("app.name")} v${version}` }}
            </div>
          </div>
        </template>
      </tippy>
      <HoppButtonSecondary
        v-tippy="{ theme: 'tooltip', allowHTML: true }"
        :title="`${t(
          'app.shortcuts'
        )} <kbd>${getSpecialKey()}</kbd><kbd>/</kbd>`"
        :icon="IconZap"
        @click="invokeAction('flyouts.keybinds.toggle')"
      />
      <HoppButtonSecondary
        v-tippy="{ theme: 'tooltip' }"
        :title="COLUMN_LAYOUT ? t('layout.row') : t('layout.column')"
        :icon="IconColumns"
        class="transform"
        :class="{ 'rotate-90': !COLUMN_LAYOUT }"
        @click="COLUMN_LAYOUT = !COLUMN_LAYOUT"
      />
      <span
        class="transform transition"
        :class="{
          'rotate-180': SIDEBAR_ON_LEFT,
        }"
      >
        <HoppButtonSecondary
          v-tippy="{ theme: 'tooltip' }"
          :title="SIDEBAR ? t('hide.sidebar') : t('show.sidebar')"
          :icon="IconSidebarOpen"
          class="transform"
          :class="{ 'rotate-180': !SIDEBAR }"
          @click="SIDEBAR = !SIDEBAR"
        />
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { version } from "~/../package.json"
import IconSidebar from "~icons/lucide/sidebar"
import IconZap from "~icons/lucide/zap"
import IconColumns from "~icons/lucide/columns"
import IconSidebarOpen from "~icons/lucide/sidebar-open"
import IconShieldCheck from "~icons/lucide/shield-check"
import IconBook from "~icons/lucide/book"
import IconGithub from "~icons/lucide/github"
import IconLock from "~icons/lucide/lock"
import IconHelpCircle from "~icons/lucide/help-circle"
import { useSetting } from "@composables/settings"
import { useI18n } from "@composables/i18n"
import { TippyComponent } from "vue-tippy"
import { getPlatformSpecialKey as getSpecialKey } from "~/helpers/platformutils"
import { invokeAction } from "@helpers/actions"
import { HoppSmartItem } from "@hoppscotch/ui"

const t = useI18n()

const EXPAND_NAVIGATION = useSetting("EXPAND_NAVIGATION")
const SIDEBAR = useSetting("SIDEBAR")
const COLUMN_LAYOUT = useSetting("COLUMN_LAYOUT")
const SIDEBAR_ON_LEFT = useSetting("SIDEBAR_ON_LEFT")

// Template refs
const tippyActions = ref<TippyComponent | null>(null)
const documentation = ref<typeof HoppSmartItem>()
const shortcuts = ref<typeof HoppSmartItem>()
</script>

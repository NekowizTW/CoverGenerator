<script setup>
import { computed, ref, shallowRef } from 'vue'
import CoverCanvas from './components/CoverCanvas.vue'
import CoverSettings from './components/CoverSettings.vue'
import { COPYRIGHT, DEFAULT_COVER, LAYOUTS } from './layouts.js'

const menuOpen = ref(false)
const layoutId = ref('bahamut')
const layout = computed(() => LAYOUTS.find(({ id }) => id === layoutId.value))
const cover = shallowRef(DEFAULT_COVER)
</script>

<template>
  <div
    id="layout"
    :class="{ active: menuOpen }"
  >
    <a
      href="#menu"
      class="menu-link"
      @click.prevent="menuOpen = !menuOpen"
    ><span /></a>
    <nav id="menu">
      <div class="pure-menu">
        <a
          href="https://nekowiztw.github.io/"
          class="pure-menu-heading"
        >NekowizTW</a>
        <ul class="pure-menu-list">
          <li class="pure-menu-item">
            <a
              href="https://nekowiz.fandom.com/zh"
              class="pure-menu-link"
            >黑貓wikia</a>
          </li>
          <li class="pure-menu-item">
            <a
              href="https://github.com/NekowizTW/CoverGenerator"
              class="pure-menu-link"
            >專案地址</a>
          </li>
        </ul>
      </div>
    </nav>
    <main>
      <header class="header">
        <h1>黑貓封面生產器</h1>
      </header>
      <div class="content">
        <div
          class="tabs"
          role="tablist"
        >
          <button
            v-for="{ id, title } in LAYOUTS"
            :key="id"
            type="button"
            role="tab"
            class="tabs__item"
            :aria-selected="id === layoutId"
            @click="layoutId = id"
          >
            {{ title }}
          </button>
        </div>
        <CoverCanvas
          :key="layout.id"
          :layout="layout"
          :cover="cover"
        />
        <CoverSettings @preview="cover = $event" />
      </div>
      <footer class="footer">
        <p>{{ COPYRIGHT }}</p>
        <p>Project created by OtomeSound</p>
      </footer>
    </main>
  </div>
</template>

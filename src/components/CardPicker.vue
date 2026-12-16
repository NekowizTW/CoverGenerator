<script setup>
import { computed, ref, watch } from 'vue'

const MAX_RESULTS = 50

const card = defineModel({ type: Object, default: null })
const props = defineProps({
  cards: { type: Array, required: true },
  disabled: { type: Boolean, default: false },
  placeholder: { type: String, default: '' },
})

const query = ref(card.value?.label ?? '')
const open = ref(false)
const highlight = ref(0)

watch(card, (value) => { query.value = value?.label ?? '' })

const results = computed(() => {
  const needle = query.value.trim().toLowerCase()
  if (!needle) return []
  const found = []
  for (const candidate of props.cards) {
    if (!candidate.label.toLowerCase().includes(needle)) continue
    found.push(candidate)
    if (found.length === MAX_RESULTS) break
  }
  return found
})

function onInput() {
  open.value = true
  highlight.value = 0
}

function pick(candidate) {
  card.value = candidate
  query.value = candidate.label
  open.value = false
}

function clear() {
  card.value = null
  query.value = ''
  open.value = false
}

function onKeydown(event) {
  const count = results.value.length
  if (event.key === 'Escape') {
    open.value = false
  } else if (!open.value || count === 0) {
    return
  } else if (event.key === 'ArrowDown') {
    highlight.value = (highlight.value + 1) % count
  } else if (event.key === 'ArrowUp') {
    highlight.value = (highlight.value - 1 + count) % count
  } else if (event.key === 'Enter') {
    pick(results.value[highlight.value])
  } else {
    return
  }
  event.preventDefault()
}

function onBlur() {
  open.value = false
  query.value = card.value?.label ?? ''
}
</script>

<template>
  <div class="card-picker">
    <input
      v-model="query"
      type="text"
      role="combobox"
      :aria-expanded="open && results.length > 0"
      :disabled="disabled"
      :placeholder="placeholder"
      @input="onInput"
      @keydown="onKeydown"
      @blur="onBlur"
    >
    <button
      v-if="query"
      type="button"
      class="card-picker__clear"
      aria-label="清除"
      @mousedown.prevent
      @click="clear"
    >
      ×
    </button>
    <ul
      v-if="open && results.length"
      class="card-picker__list"
      role="listbox"
    >
      <li
        v-for="(candidate, idx) in results"
        :key="candidate.id"
        role="option"
        :aria-selected="idx === highlight"
        :class="{ 'is-active': idx === highlight }"
        @mousedown.prevent="pick(candidate)"
        @mouseenter="highlight = idx"
      >
        {{ candidate.label }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.card-picker {
  position: relative;
  display: inline-block;
  width: 217px;
  margin-right: 2em;
}
.card-picker input {
  width: 100%;
  padding-right: 2em;
}
.card-picker__clear {
  position: absolute;
  top: 50%;
  right: 0.5em;
  transform: translateY(-50%);
  border: none;
  background: none;
  color: #999;
  font-size: 1.2em;
  cursor: pointer;
}
.card-picker__list {
  position: absolute;
  z-index: 10;
  left: 0;
  right: 0;
  bottom: 100%;
  max-height: 18em;
  margin: 0;
  padding: 0;
  overflow-y: auto;
  list-style: none;
  background: #fff;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}
.card-picker__list li {
  padding: 0.4em 0.7em;
  line-height: 1.4;
  cursor: pointer;
}
.card-picker__list li.is-active {
  background: #eef6fc;
  color: #333;
}
</style>

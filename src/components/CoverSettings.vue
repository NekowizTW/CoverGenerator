<script setup>
import { onMounted, reactive, ref, shallowRef } from 'vue'
import CardPicker from './CardPicker.vue'
import { cardImageUrl, fetchCards } from '../cards.js'
import { CARD_SLOTS, FRONT_LOGOS } from '../layouts.js'

const emit = defineEmits(['preview'])

const cardList = shallowRef([])
const cardStatus = ref('loading')

const form = reactive({
  frontLogo: FRONT_LOGOS[0],
  name: '',
  code: '',
  cards: Array(CARD_SLOTS).fill(null),
})

const PLACEHOLDERS = {
  loading: '卡片資料載入中…',
  ready: '請輸入卡片名稱或卡片代號',
  error: '卡片資料載入失敗',
}

onMounted(async () => {
  try {
    cardList.value = await fetchCards()
    cardStatus.value = 'ready'
  } catch (error) {
    console.error(error)
    cardStatus.value = 'error'
  }
})

function preview() {
  emit('preview', { ...form, cards: [...form.cards] })
}

function clearCards() {
  form.cards.fill(null)
}
</script>

<template>
  <form
    class="pure-form pure-form-aligned"
    @submit.prevent="preview"
  >
    <h3 class="content-subtitle">
      設定選項
    </h3>
    <fieldset>
      <div class="pure-control-group">
        <label for="frontLogo">封面人物</label>
        <select
          id="frontLogo"
          v-model="form.frontLogo"
        >
          <option
            v-for="logo in FRONT_LOGOS"
            :key="logo.name"
            :value="logo"
          >
            {{ logo.name }}
          </option>
        </select>
      </div>
      <div class="pure-control-group">
        <label for="name">遊戲ID</label>
        <input
          id="name"
          v-model="form.name"
          type="text"
          placeholder="請輸入你的遊戲ID"
        >
      </div>
      <div class="pure-control-group">
        <label for="code">邀請碼</label>
        <input
          id="code"
          v-model="form.code"
          type="text"
          placeholder="請輸入你的邀請碼"
        >
      </div>
      <div
        v-for="(card, idx) in form.cards"
        :key="idx"
        class="pure-control-group"
      >
        <label>常駐卡片{{ idx + 1 }}</label>
        <CardPicker
          v-model="form.cards[idx]"
          :cards="cardList"
          :disabled="cardStatus !== 'ready'"
          :placeholder="PLACEHOLDERS[cardStatus]"
        />
        <img
          class="card-img"
          :src="cardImageUrl(card?.file)"
          alt=""
        >
      </div>
      <div class="pure-controls pure-button-group">
        <button
          type="submit"
          class="pure-button pure-button-primary"
        >
          產生預覽
        </button>
        <button
          type="button"
          class="pure-button button-error"
          @click="clearCards"
        >
          清除精靈
        </button>
      </div>
    </fieldset>
  </form>
</template>

<style scoped>
select {
  height: 2.3em;
}
.card-img {
  width: 48px;
  vertical-align: middle;
}
</style>

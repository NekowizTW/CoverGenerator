<script setup>
import { onBeforeUnmount, onMounted, useTemplateRef, watch } from 'vue'
import { Canvas, FabricImage, Textbox } from 'fabric'
import magicCircle from '../assets/magicCircle.png'
import gameLogo from '../assets/gameLogo.png'
import { cardImageUrl } from '../cards.js'
import { COPYRIGHT, FONT_FAMILY } from '../layouts.js'

const props = defineProps({
  layout: { type: Object, required: true },
  cover: { type: Object, required: true },
})

const canvasEl = useTemplateRef('canvasEl')
let canvas = null
let drawId = 0

const CONTROL_STYLE = {
  cornerStyle: 'circle',
  cornerColor: '#ffffff',
  cornerStrokeColor: '#888888',
  transparentCorners: false,
  borderColor: '#b4b4b4',
}

async function loadImage(src, { x, y, w, h }) {
  try {
    const img = await FabricImage.fromURL(src, { crossOrigin: 'anonymous' })
    img.set({ left: x, top: y, scaleX: w / img.width, scaleY: h / img.height, ...CONTROL_STYLE })
    img.setControlsVisibility({ mt: false, mb: false })
    return img
  } catch {
    return null
  }
}

function createText(text, { left, top, width, fontSize }) {
  return new Textbox(text, {
    left,
    top,
    width,
    fontSize,
    originX: 'left',
    originY: 'top',
    fill: '#ffffff',
    fontFamily: FONT_FAMILY,
    ...CONTROL_STYLE,
  })
}

async function draw() {
  const id = ++drawId
  const { layout, cover } = props
  const slot = layout.cards
  const images = await Promise.all([
    loadImage(magicCircle, layout.magicCircle),
    loadImage(gameLogo, layout.gameLogo),
    loadImage(cover.frontLogo.src, layout.frontLogo),
    ...cover.cards.map((card, idx) => loadImage(cardImageUrl(card?.file), {
      x: slot.x + slot.step * idx,
      y: slot.y,
      w: slot.size,
      h: slot.size,
    })),
  ])
  if (id !== drawId) return
  canvas.clear()
  canvas.backgroundColor = '#191919'
  canvas.add(
    ...images.filter(Boolean),
    createText(cover.name, layout.name),
    createText(cover.code, layout.code),
    createText(COPYRIGHT, layout.copyright),
  )
}

function download() {
  const link = document.createElement('a')
  link.href = canvas.toDataURL({ format: 'jpeg', quality: 1, multiplier: 1 })
  link.download = `${props.layout.id}Cover${Date.now()}.jpg`
  link.click()
}

onMounted(() => {
  canvas = new Canvas(canvasEl.value, {
    width: props.layout.width,
    height: props.layout.height,
    preserveObjectStacking: true,
  })
  draw()
})

watch(() => props.cover, draw)

onBeforeUnmount(() => {
  drawId++
  canvas.dispose()
})
</script>

<template>
  <div
    class="canvas-wrapper"
    :style="{ width: `${layout.width}px` }"
  >
    <canvas ref="canvasEl" />
    <button
      class="pure-button button-success"
      @click="download"
    >
      下載封面
    </button>
  </div>
</template>

<style scoped>
.canvas-wrapper {
  margin: 0 auto;
  text-align: center;
}
.canvas-wrapper :deep(.canvas-container) {
  border: 1px solid #888;
}
</style>

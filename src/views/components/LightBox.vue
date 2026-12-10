<script setup>
const props = defineProps({
  lightSwitch: {
    default: false,
    type: Boolean,
  },
  isDarkType: {
    default: false,
    type: Boolean,
  },
  tallGap: {
    default: false,
    type: Boolean,
  },
});
</script>

<template>
  <div
    class="lightBox"
    :class="{ focus: lightSwitch, dark: isDarkType, tallGap: tallGap }"
  >
    <div class="lightMain"><slot name="main"></slot></div>
  </div>
</template>

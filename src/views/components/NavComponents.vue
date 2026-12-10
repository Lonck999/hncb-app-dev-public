<script setup>
const props = defineProps({
  navData: {
    default: {},
    type: Object,
  },
});
</script>

<template>
  <nav v-if="navData?.name">
    <router-link
      v-if="navData?.hasBack"
      :to="{
        name: navData?.backTo,
      }"
      class="backBtn"
    >
      <img src="@/assets/images/all/backBtn.svg" alt="" />
    </router-link>
    <p class="navTitle">{{ navData?.name }}</p>
  </nav>
</template>

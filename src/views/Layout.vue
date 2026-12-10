<script setup>
import { ref, onMounted, computed } from "vue";
import { RouterView, useRoute } from "vue-router";
import NavComponents from "@/views/components/NavComponents.vue";

const route = useRoute();

const navData = ref({
  name: computed(() => route.meta?.name) ?? "",
  hasBack: computed(() => route.meta?.hasBack ?? false),
  backTo: computed(() => route.meta?.backTo) ?? "",
});
onMounted(() => {});
</script>

<template>
  <header>
    <img src="@/assets/images/all/bg.svg" alt="" />
  </header>

  <NavComponents :navData="navData" />

  <main>
    <RouterView></RouterView>
  </main>
</template>

<!-- 切板時使用的檔案 -->
<!-- <style src="@/assets/styles/_tailwind.css"></style> -->

<!-- Layout.css為打包過後的檔案，切板時請勿直接改動 -->
<style src="@/assets/styles/Layout.css"></style>
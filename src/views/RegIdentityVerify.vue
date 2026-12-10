<script setup>
import LightBox from "@/views/components/LightBox.vue";
</script>

<template>
  <section class="authConfirmPage full">
    <LightBox :lightSwitch="true" :isDarkType="true">
      <template #main>
        <img src="@/assets/images/unit/finger_print.svg" width="35" alt="" />
        <p class="lightTitle">Touch ID for “身分驗證”</p>
        <p class="lightText">
          XX FIDO requests users to provide
          <br />
          Touch ID verification permission, which
          <br />
          will only be used for identity
          <br />
          verification purposes.
        </p>
        <div class="btnBox">
          <a href="javascript:;" class="btn">Cancel</a>
        </div>
      </template>
    </LightBox>
    <div class="termsArea device">
      <div class="deviceBox">
        <img src="@/assets/images/unit/smartPhone.svg" alt="" />
        <div class="info">
          <p class="title">您的設備資訊</p>
          <p class="text">iPhone 16</p>
        </div>
      </div>
      <p class="deviceText">請確認是否在此裝置申請XX身分認證。</p>
    </div>
    <div class="btnBox">
      <a href="javascript:;" class="btn white"> 不同意 </a>
      <a href="javascript:;" class="btn"> 同意 </a>
    </div>
  </section>
</template>

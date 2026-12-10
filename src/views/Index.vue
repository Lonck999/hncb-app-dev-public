<script setup>
import LightBox from "@/views/components/LightBox.vue";
import { onMounted, ref } from "vue";

//驗證通知彈窗狀態
const comfirmVerificationStatusDictionary = {
  linkUsed : 0,
  linkExpired: 1,
  comfirmFastId: 2,
  dataAuth: 3,
  fail: 4
}
const comfirmVerificationStatus = ref(comfirmVerificationStatusDictionary.linkUsed);

onMounted(() => {});
</script>

<template>
  <section class="indexPage">
    <div class="userInfoArea card">
      <div class="t-block">
        <div class="flex justify-between items-start">
          <div class="flex flex-col">
            <span class="text-20 font-600 text-dark">王O翔</span>
            <b class="text-dark text-15 font-400">iOS 18.1</b>
          </div>
          <a href="javascript:;" class="flex items-center">
            <div class="flex flex-col text-brown text-13 font-600 leading-[18px] mr-[6px]">
              <span>帳戶詳情</span>
              <span>/待驗證列表</span>
            </div>            
            <img src="@/assets/images/all/polygon_brown.svg" alt="" />
          </a>
        </div>        
      </div>
      <div class="b-block">
        <ul>
          <li>
            <p class="title">註冊銀行別</p>
            <p class="text">ＯＯ金控</p>
          </li>
          <li>
            <p class="title">註冊日</p>
            <p class="text">2025/02/10</p>
          </li>
        </ul>
      </div>
      <div class="btnBox">
        <a href="javascript:;" class="btn">
          <img src="@/assets/images/all/verify.svg" alt="" />
          認證交易
        </a>
      </div>
    </div>
    <p class="pageTitle">最新消息</p>
    <ul class="listCard">
      <li>
        <a href="javascript:;">
          <div class="infoBox">
            <p class="title">
              <span class="tag top"></span>
              <b
                >系統維護通知：計劃性停機維護，請提前做好準備系統維護通知：計劃性停機維護，請提前做好準備</b
              >
            </p>
            <p class="time">2025-2-1&emsp;09:07:09</p>
          </div>
          <img src="@/assets/images/all/arrow_lined_right.svg" alt="" />
        </a>
      </li>
      <li>
        <a href="javascript:;">
          <div class="infoBox">
            <p class="title">
              <b>系統優化與資料庫升級公告，服務將短暫中斷</b>
            </p>
            <p class="time">2025-2-1&emsp;09:07:09</p>
          </div>
          <img src="@/assets/images/all/arrow_lined_right.svg" alt="" />
        </a>
      </li>
      <li>
        <a href="javascript:;">
          <div class="infoBox">
            <p class="title">
              <b>系統版本更新與硬體升級維護，請注意影響範圍</b>
            </p>
            <p class="time">2025-2-1&emsp;09:07:09</p>
          </div>
          <img src="@/assets/images/all/arrow_lined_right.svg" alt="" />
        </a>
      </li>
      <li>
        <a href="javascript:;">
          <div class="infoBox">
            <p class="title">
              <b>系統版本更新與硬體升級維護，請注意影響範圍</b>
            </p>
            <p class="time">2025-2-1&emsp;09:07:09</p>
          </div>
          <img src="@/assets/images/all/arrow_lined_right.svg" alt="" />
        </a>
      </li>
    </ul>
  </section>

  <LightBox :lightSwitch="true">
      <template #main>
        <p class="lightTitle">驗證通知</p>
        <template v-if="comfirmVerificationStatus === comfirmVerificationStatusDictionary.linkUsed">
          <p class="lightText">此驗證連結已使用，請改用其他驗證連結。</p>
          <div class="btnBox">
            <a href="javascript:;" class="btn">關閉</a>
          </div>
        </template>
        <template v-else-if="comfirmVerificationStatus === comfirmVerificationStatusDictionary.linkExpired">
          <p class="lightText">此驗證連結已過期，請改用其他驗證連結。</p>
          <div class="btnBox">
            <a href="javascript:;" class="btn">關閉</a>
          </div>
        </template>
        <template v-else-if="comfirmVerificationStatus === comfirmVerificationStatusDictionary.comfirmFastId">
          <p class="lightText">是否要進行華南金融Fast-ID驗證？</p>
          <div class="btnBox">
            <a href="javascript:;" class="btn white"> 不同意 </a>
            <a href="javascript:;" class="btn"> 同意 </a>
          </div>
        </template>
        <template v-else-if="comfirmVerificationStatus === comfirmVerificationStatusDictionary.dataAuth">
          <p class="lightText">認證完成，接續資料授權請求</p>
          <div class="btnBox">
            <a href="javascript:;" class="btn white"> 不同意 </a>
            <a href="javascript:;" class="btn"> 同意 </a>
          </div>
        </template>
        <template v-else-if="comfirmVerificationStatus === comfirmVerificationStatusDictionary.fail">
          <p class="lightText">驗證未通過，請重新驗證或洽詢客服人員。</p>
          <div class="btnBox">
            <a href="javascript:;" class="btn">關閉</a>
          </div>
        </template>
                
      </template>
  </LightBox>

</template>

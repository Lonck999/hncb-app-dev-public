<script setup>
import { ref } from "vue";
import 'animate.css';

const infoSwitch = ref(false);
</script>

<template>
  <section class="registerPage">
    <div class="registerArea">
      <div class="registerBox">
        <p class="animate__animated animate__fadeInLeft">
          歡迎使用
          <br />
          華南金融Fast-ID
        </p>
        <img src="@/assets/images/unit/register_01.png" alt="" />
      </div>
      <div class="btnBox">
        <a href="javascript:;" class="btn"> 註冊 </a>
      </div>
    </div>
    <a href="javascript:;" class="remindInfo">
      <img src="@/assets/images/unit/register_02.png" alt="" />
      <p class="info">
        <b class="title">如何註冊金融 Fast-ID？</b>
      </p>
    </a>
    <p class="pageTitle">最新消息</p>
    <ul class="listCard">
      <li>
        <a
          href="javascript:;"
          :class="{ focus: infoSwitch }"
          @click="infoSwitch = !infoSwitch"
        >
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
        <div class="textContent">
          <ul>
            <li>親愛的使用者們，</li>
            <li>
              感謝您們對我們系統的支持與信任。為了提供更好的服務品質，我們將進行系統維護工作。以下是具體的維護安排和相關注意事項：
            </li>
            <li>維護時間及影響範圍：</li>
            <li>
              本次系統維護將於 日期 開始，預計於 時間
              完成。在此期間，系統將處於暫時性的停機狀態，將無法正常使用。請您提前做好準備，避免在維護期間進行重要操作。
            </li>
            <li>維護內容：</li>
            <li>這次維護將包括但不限於：</li>
            <li>硬體設備檢修與更新</li>
            <li>軟體系統版本升級</li>
            <li>數據庫優化與清理</li>
            <li>
              這些工作將有助於提升系統的穩定性、安全性和效能，以及改進使用者的整體體驗。
            </li>
            <li>維護期間的建議與準備：</li>
            <li>為了減少維護期間對您業務的影響，建議您：</li>
            <li>提前安排好業務計劃，避免在維護期間進行重要操作。</li>
            <li>在維護開始前保存好任何重要數據或文件，以防萬一。</li>
            <li>維護完成後的服務恢復：</li>
            <li>
              我們將竭盡所能在維護完成後盡快恢復系統服務。如果您在維護結束後遇到任何問題或需要協助，請立即聯繫我們的客戶支援團隊。我們將隨時為您提供支持。
            </li>
            <li>感謝理解與配合：</li>
            <li>
              最後，我們衷心感謝您的理解和耐心。我們的目標是提供一個穩定、安全且高效的系統，以支持您的業務和需求。如果您有任何疑問或需要進一步的信息，請隨時與我們聯繫。
            </li>
            <li>再次感謝您的支持與合作。</li>
            <li>祝您一切順利！</li>
            <li>此致，</li>
            <li>系統維護團隊</li>
          </ul>
        </div>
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
</template>

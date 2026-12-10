<script setup>
import LightBox from "@/views/components/LightBox.vue";
</script>

<template>
  <section class="indexPage">
    <LightBox :lightSwitch="true" :isDarkType="true">
      <template #main>
        <img src="@/assets/images/unit/finger_print.svg" width="35" alt="" />
        <p class="lightTitle">Touch ID for “XX身分驗證”</p>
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
    <div class="userInfoArea card">
      <div class="t-block">
        <p>
          王O翔
          <a href="javascript:;">
            帳戶詳情
            <img src="@/assets/images/all/polygon_brown.svg" alt="" />
          </a>
        </p>
        <b>iOS 18.1</b>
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
    <a href="javascript:;" class="remindInfo">
      <img src="@/assets/images/index/mascot_01.png" alt="" />
      <p class="info">
        <b class="title">金融 Fast-ID 認證</b>
        <b class="text">想知道如何註冊和使用嗎？</b>
      </p>
    </a>
    <p class="pageTitle">最新消息</p>
    <ul class="listCard">
      <li>
        <a href="javascript:;">
          <div class="infoBox">
            <p class="title"><span class="tag top"></span>系統維護公告</p>
            <p class="time">2025-2-1&emsp;09:07:09</p>
          </div>
          <img src="@/assets/images/all/arrow_lined_right.svg" alt="" />
        </a>
      </li>
      <li>
        <a href="javascript:;">
          <div class="infoBox">
            <p class="title">系統維護公告</p>
            <p class="time">2025-2-1&emsp;09:07:09</p>
          </div>
          <img src="@/assets/images/all/arrow_lined_right.svg" alt="" />
        </a>
      </li>
      <li>
        <a href="javascript:;">
          <div class="infoBox">
            <p class="title">系統維護公告</p>
            <p class="time">2025-2-1&emsp;09:07:09</p>
          </div>
          <img src="@/assets/images/all/arrow_lined_right.svg" alt="" />
        </a>
      </li>
      <li>
        <a href="javascript:;">
          <div class="infoBox">
            <p class="title">系統維護公告</p>
            <p class="time">2025-2-1&emsp;09:07:09</p>
          </div>
          <img src="@/assets/images/all/arrow_lined_right.svg" alt="" />
        </a>
      </li>
    </ul>
  </section>
</template>

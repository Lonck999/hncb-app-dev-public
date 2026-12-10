<script setup>
import RequestRecord from "@/views/components/Account/RequestRecord.vue";
import ChevronUp from '@/views/components/icons/ChevronUp.vue';
import { ref, watch } from "vue";

const tabSelectDictionary = {
  useRecord: 0,
  accountInfo: 1,
  pendingList: 2
}
const tabSelect = ref(tabSelectDictionary.useRecord);
const isOpenRequests = ref(true); //請求紀錄收合
const isOpenPendingRequests = ref(true); //待確認請求收合

watch(tabSelect, (value)=>{
  let navTitle = "";
  const navTitleElement = document.querySelector(".navTitle");
  switch(value){
    case tabSelectDictionary.useRecord:
      navTitle = "使用紀錄";
      break;
    case tabSelectDictionary.accountInfo:
      navTitle = "帳戶詳情";
      break;
    case tabSelectDictionary.pendingList:
      navTitle = "待驗證列表";
      break;
  }
  navTitleElement.innerText = navTitle;
},{immediate: true})

</script>

<template>
  <section class="accountDetailsPage">
    <div class="tabBox">
      <a
        href="javascript:;"
        :class="{ focus: tabSelect === 1 }"
        @click="tabSelect = 1"
        >帳戶資訊</a
      >
      <a
        href="javascript:;"
        :class="{ focus: tabSelect === 0 }"
        @click="tabSelect = 0"
        >使用紀錄</a
      >
      <a
        href="javascript:;"
        :class="{ focus: tabSelect === 2 }"
        @click="tabSelect = 2"
        >待驗證列表</a
      >
    </div>

    <!--使用紀錄區塊-->
    <template v-if="tabSelect === tabSelectDictionary.useRecord">
      <div class="py-2">
        <p class="text-muted text-14 font-400 mb-4">※顯示近三個月內之資料</p>
        <div class="flex justify-between items-center mb-4">
          <h1 class="text-20 font-700">請求紀錄</h1>
          <ChevronUp class="text-red w-6 cursor-pointer" style="transition: all .5s ease;"
            :class="{'rotate-180' : !isOpenRequests}" 
            @click="isOpenRequests = !isOpenRequests">
          </ChevronUp>
        </div>
        <div class="grid" style="transition: all .5s ease;" :style="{'grid-template-rows' : isOpenRequests ? '1fr': '0fr'}">
          <div class="flex flex-col gap-y-4 overflow-hidden -mx-4 px-4" :class="{'-my-4': isOpenRequests, 'py-4': isOpenRequests}">
            <RequestRecord :verification-status="1" v-for="index in 5"></RequestRecord>
          </div>          
        </div>
      </div>
    </template>

    <!--帳戶資訊區塊-->
    <template v-if="tabSelect === tabSelectDictionary.accountInfo">
      <div class="card">
        <ul class="infoList">
          <li>
            <p class="title">姓名</p>
            <p class="text">王O翔</p>
          </li>
          <li>
            <p class="title">手機號碼</p>
            <p class="text">0988-***-123</p>
          </li>
          <li>
            <p class="title">手機版本</p>
            <p class="text">16.0.1</p>
          </li>
          <li>
            <p class="title">裝置名稱</p>
            <p class="text">IPHONE_0907</p>
          </li>
        </ul>

        <div class="btnBox">
          <a href="javascript:;" class="btn line img-20">
            <img src="@/assets/images/all/archive.svg" alt="" />
            註銷服務
          </a>
        </div>
      </div>
    </template>

    <!--待驗證列表區塊-->
    <template v-if="tabSelect === tabSelectDictionary.pendingList">
      <div class="py-2">
        <p class="text-muted text-14 font-400 mb-4">※顯示近三個月內之資料</p>
        <div class="flex justify-between items-center mb-4">
          <h1 class="text-20 font-700">待確認請求</h1>
          <ChevronUp class="text-red w-6 cursor-pointer"
            :class="{'rotate-180' : !isOpenPendingRequests}" 
            @click="isOpenPendingRequests = !isOpenPendingRequests">
          </ChevronUp>
        </div>
        <div class="grid" style="transition: all .5s ease;" :style="{'grid-template-rows' : isOpenPendingRequests ? '1fr': '0fr'}">
          <div class="flex flex-col gap-y-4 overflow-hidden -mx-4 px-4" :class="{'-my-4': isOpenPendingRequests, 'py-4': isOpenPendingRequests}">
            <RequestRecord :verification-status="0" :allow-collapse="false" v-for="index in 5"></RequestRecord>
          </div>          
        </div>
      </div>
    </template>
  </section>
</template>

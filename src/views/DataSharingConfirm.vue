<script setup>
import ChevronsDown from '@/views/components/icons/ChevronsDown.vue';
import { ref } from 'vue';

const isOpenTerms = ref(false);
const termsBlockEl = ref(null);
const termsBlockOriginalHeight = 154;
const termsBlockHeight = ref(termsBlockOriginalHeight);
const openTerms = () => {
    const termsBlockElement = termsBlockEl.value;
    const scrollHeight = termsBlockElement.scrollHeight;
    const triggerElementHeight = 32;
    termsBlockElement.style.transition = "height .2s";
    termsBlockHeight.value = scrollHeight + triggerElementHeight;
    
    isOpenTerms.value = true;
}
const closeTerms = () => {
    termsBlockHeight.value = termsBlockOriginalHeight;
    isOpenTerms.value = false;
}
const toggleTerms = () =>{
    if(isOpenTerms.value){
        closeTerms();
    }
    else{
        openTerms();
    }
}
</script>

<template>
    <section>
        <div class="bg-white px-5 py-6 rounded-[16px] shadow mb-6">
            <div class="mb-4">
                <h2 class=" text-gold font-600 text-16 mb-4">是否確認使用 金融Fast-ID 驗證以下服務？</h2>
                <h3 class="text-dark font-600 text-16 mb-4 underline">群益證券申辦線上開戶</h3>
                <p class="text-dark font-400 text-14 ">申請驗證時間：2024/10/16 10:00:00</p>
            </div>

            <hr class="mb-4 text-light">

            <p class="text-dark text-16 font-400 mb-4">本服務將提供您的資料及驗證結果予 <span class="font-600">群益證券</span></p>
            <div class=" p-4 bg-muted/10 rounded-[8px] mb-4">
                <div class="grid grid-cols-[auto_1fr] gap-x-[42px] gap-y-[10px]">
                    <div class="text-14 font-500">Name</div>
                    <div class="text-14 font-400 break-all">Alice</div>

                    <div class="text-14 font-500">行動電話</div>
                    <div class="text-14 font-400 break-all">0900-000-000</div>

                    <div class="text-14 font-500">電子郵件</div>
                    <div class="text-14 font-400 break-all">user@example.com</div>

                    <div class="text-14 font-500">地址</div>
                    <div class="text-14 font-400 break-all">台北市台北市松山區南京東路五段161號</div>
                </div>
            </div>

            <div class="relative p-4 rounded-[8px] border border-muted mb-4 overflow-hidden" 
                :style="{height: `${termsBlockHeight}px`}"
                ref="termsBlockEl">
                <h3 class="text-center text-14 font-500 mb-[10px]">「華南銀行金融FIDO服務約定條款」</h3>
                <p class="text-14 font-400" style="line-height: 160%;">我們致力於保護您的隱私與資料安全。請注意使用我們的服務及表示您同意遵守以下條款：您需對使用本服務所有活動負責，不得違反任合適用的法律法規，並承諾不會從事任何非法、詐欺或侵犯他人權力的行
                    為。我們尊重並保護您的個人資料，約定條款文字內容條款文字內容條款文字內容條款文字內容調</p>
                <div class="absolute w-full left-0 bottom-0">
                    <div class="w-full pb-2 pt-10 flex justify-center" :class="{bg_linear: !isOpenTerms}">
                        <ChevronsDown class="w-[16.5px] cursor-pointer transition-transform"
                            :class="{'rotate-180': isOpenTerms}" 
                            @click="toggleTerms">
                        </ChevronsDown>
                    </div>                    
                </div>
            </div>

            <label class="checkBox">
                <input type="checkbox" />
                <b></b>
                <p class="font-400 text-14 !text-dark">本人已詳閱華南銀行金融Fast-ID 服務約定事項</p>
            </label>
        </div>
        <div class="btnBox">
            <a href="javascript:;" class="btn white"> 不同意 </a>
            <router-link  :to="{ name: 'DataSharingConfirmResult'}" class="btn"> 同意 </router-link>
        </div>
    </section>
</template>

<style scoped>
.bg_linear{
    background-image: linear-gradient(0deg, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 30%, rgba(255,255,255,.6) 80% ,rgba(255,255,255,0) 100%);
}
</style>
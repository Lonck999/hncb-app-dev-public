<script setup>
import ChevronsDown from '@/views/components/icons/ChevronsDown.vue';
import { ref } from 'vue';

 const verificationStatusDictionary = {
    pending: 0,
    expired: 1
}

const props = defineProps({
    //認證狀態
    verificationStatus :{
        type: Number
    },
    //是否有收合功能
    allowCollapse : {
        type: Boolean,
        default: true
    }
})

const isOpen = ref(!props.allowCollapse);
const open = () => {
    isOpen.value = true;
}
const close = () => {
    isOpen.value = false;
}
const toggle = () => {
    if(isOpen.value){
        close();
    }
    else{
        open();
    }
}
</script>

<template>
    <div class="card relative !mt-0" :class="{'!pb-10': allowCollapse}">
        <ul class="infoList">
          <li>
            <p class="title flex-4/10">時間</p>
            <p class="text flex-6/10 text-right">2024/12/01 16:30:00</p>
          </li>
          <li>
            <p class="title flex-4/10">申請機構</p>
            <p class="text flex-6/10 text-right">XX 證券</p>
          </li>
          <li>
            <p class="title flex-4/10">申請服務</p>
            <p class="text flex-6/10 text-right">申請線上開戶</p>
          </li>
          <div class="grid" style="transition: all .5s ease;" :style="{'grid-template-rows' : isOpen ? '1fr': '0fr'}">
            <ul class="infoList overflow-hidden" style="padding-bottom: 2px;margin-bottom: -2px;">
                <li>
                    <p class="title flex-4/10">申請逾期時間</p>
                    <p class="text flex-6/10 text-right">2024/12/01 17:30:00</p>
                </li>
                <li>
                    <p class="title flex-4/10">是否有資料共享</p>
                    <p class="text flex-6/10 text-right">是</p>
                </li>
                <li>
                    <p class="title flex-4/10">共享內容</p>
                    <p class="text flex-6/10 text-right">
                        <span class="text-nowrap">姓名</span>、
                        <span class="text-nowrap">姓名</span>、
                        <span class="text-nowrap">姓名</span>、
                        <span class="text-nowrap">姓名</span>、
                        <span class="text-nowrap">姓名</span>、
                        <span class="text-nowrap">姓名</span>、
                        <span class="text-nowrap">Email</span>、
                        <span class="text-nowrap">生日</span>、
                        <span class="text-nowrap">手機號碼</span>
                    </p>
                </li>
                <li>
                    <p class="title flex-4/10">認證狀態</p>
                    <p class="text flex-6/10 text-right">
                        <div class="text-error font-400 text-16 border-error border rounded-sm inline" style="padding: .125rem 1rem;"
                            v-if="verificationStatus === verificationStatusDictionary.pending">
                            待驗證
                        </div>
                        <span class="text-error font-400 text-16"
                            v-if="verificationStatus === verificationStatusDictionary.expired">
                            已逾期
                        </span>                        
                    </p>
                </li>
            </ul>
          </div>
          
        </ul>
        <div class="absolute left-0 bottom-0 w-full h-10 flex justify-center items-center" v-if="allowCollapse">
            <ChevronsDown class="w-[16.5px]" style="transition: all .5s ease;" 
                :class="{'rotate-180': isOpen}"
                @click="toggle">
            </ChevronsDown>
        </div>
    </div>
</template>
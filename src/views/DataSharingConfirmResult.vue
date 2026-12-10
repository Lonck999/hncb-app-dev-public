<script setup>
import CheckCircleLongShadow from '@/views/components/icons/CheckCircleLongShadow.vue';
</script>

<template>
    <section class="minHeightFull flex flex-col">
        <div class="bg-white px-5 py-6 rounded-[16px] shadow mb-6 grow">
            <div class="flex flex-col items-center mb-4">
                <CheckCircleLongShadow class="w-[100px] mb-4"></CheckCircleLongShadow>
                <h2 class="text-success text-16 font-400">驗證成功</h2>
            </div>
            <p class="text-16 font-400 text-center mb-4">
                您已完成金融Fast-ID驗證<br>並同意提供以下資料予 <span class="text-gold">群益證券</span>
            </p>
            <p class="text-14 font-400 text-center mb-4">驗證完成時間：2024/10/16 10:00:00</p>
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
            <p class="text-16 font-400 text-center">請依照 群益證券 指示進行後續流程</p>
        </div>
        <div class="btnBox">
            <a href="javascript:;" class="btn"> 確定 </a>
        </div>
    </section>
</template>
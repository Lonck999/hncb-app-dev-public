<script setup>
import LightBox from "@/views/components/LightBox.vue";
</script>

<template>
  <section class="authConfirmPage full">
    <LightBox :lightSwitch="true" class="ais">
      <template #main>
        <p class="lightTitle">身分證字號</p>
        <form>
          <div class="textBox">
            <label>
              <input type="text" placeholder="請輸入身分證字號" />
            </label>
          </div>
        </form>
        <div class="btnBox">
          <a href="javascript:;" class="btn white">不同意</a>
          <a href="javascript:;" class="btn">同意</a>
        </div>
      </template>
    </LightBox>
    <div class="termsArea">
      <ul>
        <li>敬請小心細閱本條款及條件並確保閣下明白本條款及條件。</li>
        <li>1 ．定義</li>
        <li>1 . 1
        在本條款及條件中，除文意另有所指外，以下用語應具有以下涵義：「賬戶」指客戶在銀行之香港地區分行所持有並在客戶作出適當申請後已獲銀行同意，應可藉著使用櫃員機卡而操作的任何賬戶；
        「自動櫃員機」指在銀行網絡以及銀行不時公布的其他網絡內操作的任何自動櫃員機；</li>
        <li>「自動櫃員機服務」指可藉著在自動櫃員機或透過自動櫃員機使用櫃員機卡而可探用不時由銀行決定的任何以下一項或多項服務：</li>
      </ul>
    </div>
    <div class="btnBox">
      <a href="javascript:;" class="btn white"> 不同意 </a>
      <a href="javascript:;" class="btn"> 同意 </a>
    </div>
  </section>
</template>

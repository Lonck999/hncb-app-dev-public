<script setup></script>

<template>
  <section class="authConfirmPage full">
    <div class="termsArea inputCode">
      <p class="infoText">
        簡訊驗證碼已發送至 <b>0910-***-489</b>
        <br />
        簡訊頁面驗證序號 <strong>1234</strong>
      </p>
      <p class="inputTitle">請輸入6位數字簡訊驗證碼</p>
      <form>
        <div class="textBox">
          <label>
            <input type="text" value="0" />
          </label>
        </div>
        <div class="textBox">
          <label>
            <input type="text" value="9" />
          </label>
        </div>
        <div class="textBox">
          <label>
            <input type="text" value="7" />
          </label>
        </div>
        <div class="textBox">
          <label>
            <input type="text" value="7" />
          </label>
        </div>
        <div class="textBox">
          <label>
            <input type="text" value="9" />
          </label>
        </div>
        <div class="textBox">
          <label>
            <input type="text" value="0" />
          </label>
        </div>
      </form>
      <p class="remindText">簡訊有效時間尚餘 <b>300</b> 秒</p>
      <div class="btnBox">
        <a href="javascript:;" class="btn round gray"> 重新發送驗證碼 </a>
      </div>
    </div>
    <div class="btnBox">
      <a href="javascript:;" class="btn white"> 不同意 </a>
      <a href="javascript:;" class="btn"> 同意 </a>
    </div>
  </section>
</template>

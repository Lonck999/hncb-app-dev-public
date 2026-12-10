import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/Layout",
      name: "Layout",
      component: () => import("@/views/Layout.vue"),
      children: [
        {
          path: "/",
          name: "Index",
          component: () => import("@/views/Index.vue"),
        },
        {
          path: "/Register",
          name: "Register",
          component: () => import("@/views/Register.vue"),
        },
        {
          path: "/LogoPage",
          name: "LogoPage",
          component: () => import("@/views/LogoPage.vue"),
        },
        {
          path: "/Teach",
          name: "Teach",
          component: () => import("@/views/Teach.vue"),
        },
        {
          path: "/ScanResults",
          name: "ScanResults",
          meta: {
            name: "認證同意確認",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/ScanResults.vue"),
        },
        {
          path: "/AccountDetails",
          name: "AccountDetails",
          meta: {
            name: "帳戶詳情",
            hasBack: true,
            backTo: "Index",
          },
          component: () => import("@/views/AccountDetails.vue"),
        },
        {
          path: "/AuthConfirm",
          name: "AuthConfirm",
          meta: {
            name: "認證同意確認",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/AuthConfirm.vue"),
        },
        {
          path: "/FingerprintAuth",
          name: "FingerprintAuth",
          meta: {
            name: "帳戶詳細",
            hasBack: true,
            backTo: "Index",
          },
          component: () => import("@/views/FingerprintAuth.vue"),
        },
        {
          path: "/FaceidAuth",
          name: "FaceidAuth",
          component: () => import("@/views/FaceidAuth.vue"),
        },
        {
          path: "/AccountCancelBtn",
          name: "AccountCancelBtn",
          meta: {
            name: "帳戶詳細",
            hasBack: true,
            backTo: "Index",
          },
          component: () => import("@/views/AccountCancelBtn.vue"),
        },
        {
          path: "/CancelComplete",
          name: "CancelComplete",
          meta: {
            name: "帳戶詳細",
            hasBack: true,
            backTo: "Index",
          },
          component: () => import("@/views/CancelComplete.vue"),
        },
        {
          path: "/CardVerify",
          name: "CardVerify",
          meta: {
            name: "帳戶詳細",
            hasBack: true,
            backTo: "Index",
          },
          component: () => import("@/views/CardVerify.vue"),
        },
        {
          path: "/AuthSuccess",
          name: "AuthSuccess",
          meta: {
            name: "認證同意確認",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/AuthSuccess.vue"),
        },
        {
          path: "/FidoAuth",
          name: "FidoAuth",
          meta: {
            name: "FIDO驗證",
            hasBack: true,
            backTo: "Index",
          },
          component: () => import("@/views/FidoAuth.vue"),
        },
        {
          path: "/QrRegister",
          name: "QrRegister",
          meta: {
            name: "",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/QrRegister.vue"),
        },
        {
          path: "/ServiceTerms",
          name: "ServiceTerms",
          meta: {
            name: "服務約定條款",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/ServiceTerms.vue"),
        },
        {
          path: "/IdInput",
          name: "IdInput",
          meta: {
            name: "服務約定條款",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/IdInput.vue"),
        },
        {
          path: "/AccountRegister",
          name: "AccountRegister",
          meta: {
            name: "帳戶詳細",
            hasBack: true,
            backTo: "Index",
          },
          component: () => import("@/views/AccountRegister.vue"),
        },
        {
          path: "/AlertModal",
          name: "AlertModal",
          meta: {
            name: "服務約定條款",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/AlertModal.vue"),
        },
        {
          path: "/MobileSafeCode",
          name: "MobileSafeCode",
          meta: {
            name: "申請行動安全碼",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/MobileSafeCode.vue"),
        },
        {
          path: "/RegConfirmInfo",
          name: "RegConfirmInfo",
          meta: {
            name: "註冊確認說明",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/RegConfirmInfo.vue"),
        },
        {
          path: "/RegIdentityVerify",
          name: "RegIdentityVerify",
          meta: {
            name: "註冊確認說明",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/RegIdentityVerify.vue"),
        },
        {
          path: "/BindSuccess",
          name: "BindSuccess",
          meta: {
            name: "註冊確認說明",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/BindSuccess.vue"),
        },
        {
          path: "/AccessRightsDeclaration",
          name: "AccessRightsDeclaration",
          meta: {
            name: "存取權限宣告",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/AccessRightsDeclaration.vue"),
        },
        {
          path: "/DataSharingConfirm",
          name: "DataSharingConfirm",
          meta: {
            name: "資料共享確認",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/DataSharingConfirm.vue"),
        },
        {
          path: "/DataSharingConfirmResult",
          name: "DataSharingConfirmResult",
          meta: {
            name: "驗證完成",
            hasBack: false,
            backTo: "",
          },
          component: () => import("@/views/DataSharingConfirmResult.vue"),
        },
      ],
    },
  ],
  scrollBehavior(to, from) {
    if (to.fullPath === from.fullPath) {
      return;
    } else {
      return {
        top: 0,
      };
    }
  },
});

export default router;

const app = Vue.createApp({
  data: () => ({
    message: "メッセージ",
    htmlMessage: "<span style='color:red'>htmlレンダリング</span>",
  }),
});
app.mount("#app");

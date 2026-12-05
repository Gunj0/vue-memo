const app = Vue.createApp({
  data: () => ({}),
});

// my-component を作成して登録
app.component("my-component", {
  template: "<p>hello</p>",
});

app.mount("#app");

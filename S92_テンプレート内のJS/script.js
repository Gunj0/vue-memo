const app = Vue.createApp({
  data() {
    return {
      message: "Hello Vue!",
      number: 42,
      isActive: true,
    };
  },
});
app.mount("#app");

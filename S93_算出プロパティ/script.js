const app = Vue.createApp({
  data() {
    return {
      message: "Hello Vue!",
    };
  },
  // 算出プロパティ
  computed: {
    reversedMessage() {
      return this.message.split("").reverse().join("");
    },
  },
});
app.mount("#app");

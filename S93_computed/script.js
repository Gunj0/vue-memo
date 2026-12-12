const app = Vue.createApp({
  data() {
    return {
      message: "Hello Vue!",
    };
  },
  // 算出プロパティ
  // methodsと違いキャッシュされるため、依存するデータが変わらない限り再計算されない
  computed: {
    reversedMessage() {
      return this.message.split("").reverse().join("");
    },
  },
});
app.mount("#app");

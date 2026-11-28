// Vue テンプレートの作成
const app = Vue.createApp({
  data: () => ({
    message: "Hello Vue!",
    count: 0,
    user: {
      name: "John Doe",
      age: 30,
    },
  }),
});
// HTML タグにマウント
app.mount("#app");

// コンソールに Vue のバージョンを表示
console.log(Vue.version);

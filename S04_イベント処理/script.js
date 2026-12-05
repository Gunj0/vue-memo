const app = Vue.createApp({
  data: () => ({
    nowDateTime: "",
  }),
  methods: {
    handleClick() {
      alert("クリックされました！");
      this.nowDateTime = new Date().toLocaleString();
    },
  },
});
app.mount("#app");

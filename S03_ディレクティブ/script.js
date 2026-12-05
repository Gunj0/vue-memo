const app = Vue.createApp({
  data: () => ({
    message: "Hello Vue!",
    showMessage: true,
    items: ["Item 1", "Item 2", "Item 3"],
    user: {
      name: "John Doe",
      age: 30,
    },
  }),
});
app.mount("#app");

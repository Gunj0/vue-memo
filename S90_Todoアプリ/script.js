const app = Vue.createApp({
  // データ定義
  data: () => ({
    newTodo: "",
    todos: [],
  }),
  // イベント用のメソッド定義
  methods: {
    addItem() {
      // 未入力の場合は処理終了
      if (!this.newTodo) return;
      // 新しいTodoオブジェクトを作成
      let todo = {
        // 入力値を格納
        item: this.newTodo,
        // 完了状態を初期化
        isDone: false,
      };
      // Todoを配列に追加
      this.todos.push(todo);
      // 入力欄を空にする
      this.newTodo = "";
    },
    removeItem(index) {
      // 指定されたインデックスのTodoを削除
      this.todos.splice(index, 1);
    },
  },
});
// Vueアプリをマウントする
app.mount("#app");

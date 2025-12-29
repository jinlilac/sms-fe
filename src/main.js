import { createApp } from "vue";
import App from "./App.vue";
import "./main.css";
import router from "./router";

createApp(App).use(router).mount("#app");

// 가장 먼저 실행되는 자바스크립트 파일
// App이 루트 컴포넌트

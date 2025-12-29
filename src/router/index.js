import { createRouter, createWebHistory } from "vue-router";
import Box from "../components/Box.vue";
import SmsForm from "../components/SmsForm.vue";

const routes = [
  {
    path: "/",
    component: Box,
  },
  {
    path: "/send",
    component: SmsForm,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

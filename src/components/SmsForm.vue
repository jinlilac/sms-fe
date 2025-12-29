<template>
  <!-- 리팩토링: UI와 기능 분리 -->
  <div class="min-h-screen flex items-center justify-center bg-white">
    <div class="w-full max-w-4xl px-6">
      <h1 class="text-3xl md:text-4xl font-bold mb-10 flex items-center gap-3">
        <span class="text-3xl">📱</span>
        <span>Twilio SMS 테스트</span>
      </h1>

      <!-- 카드 -->
      <div class="border border-gray-300 rounded-md p-6 md:p-8">
        <!-- 이름 -->
        <div class="mb-6">
          <input
            v-model="form.name"
            type="text"
            placeholder="테스트유저"
            class="w-full border border-gray-400 rounded-md px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <!-- 전화번호 -->
        <div class="mb-2">
          <input
            v-model="form.phone"
            type="tel"
            placeholder="+18777804236"
            class="w-full border border-gray-400 rounded-md px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <p class="text-sm text-gray-600 mb-6">
          트라이얼 계정은 Twilio에서 인증된 번호만 가능
        </p>

        <!-- 메시지 -->
        <div class="mb-8">
          <textarea
            v-model="form.message"
            rows="4"
            placeholder="웹에서 온 테스트 SMS입니다!"
            class="w-full border border-gray-400 rounded-md px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <!-- 전송 버튼 -->
        <button
          class="inline-flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white text-lg font-semibold py-3 px-8 rounded-md transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          :disabled="isLoading || !isFormValid"
          @click="handleSend"
        >
          <span v-if="isLoading">⏳ 전송 중...</span>
          <span v-else>🚀 SMS 전송 테스트</span>
        </button>

        <!-- 결과 메시지 -->
        <div v-if="result.message" class="mt-6">
          <div
            :class="[
              'px-4 py-3 rounded-md text-sm',
              result.type === 'success' &&
                'bg-green-100 text-green-800 border border-green-200',
              result.type === 'error' &&
                'bg-red-100 text-red-800 border border-red-200',
              result.type === 'info' &&
                'bg-blue-100 text-blue-800 border border-blue-200',
            ]"
          >
            {{ result.message }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 컴포지션 API 방식
import { reactive, ref, computed } from "vue";

const form = reactive({
  name: "테스트유저",
  phone: "+18575242512",
  message: "웹에서 온 테스트 SMS입니다!",
});

const isLoading = ref(false);
const result = ref({ message: "", type: "" });

// 전화번호 + 메시지 둘 다 채워져야 전송 가능
const isFormValid = computed(() => {
  return form.phone.trim() !== "" && form.message.trim() !== "";
});

const showResult = (message, type) => {
  result.value = { message, type }; // type: 'success' | 'error' | 'info'
};

// 버튼 클릭 시 실행
const handleSend = async () => {
  if (!isFormValid.value) {
    showResult("전화번호와 메시지는 필수입니다.", "error");
    return;
  }

  isLoading.value = true;
  showResult("전송 중입니다...", "info");

  try {
    const response = await fetch("http://localhost:8383/api/send-sms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        phone: form.phone,
        message: form.message,
      }),
    });

    const data = await response.json();

    if (data.success) {
      showResult("✅ SMS 전송 성공! (Twilio에서 확인)", "success");
    } else {
      showResult(`❌ 실패: ${data.error}`, "error");
    }
  } catch (err) {
    showResult(`❌ 네트워크 에러: ${err.message}`, "error");
  } finally {
    isLoading.value = false;
  }
};
</script>

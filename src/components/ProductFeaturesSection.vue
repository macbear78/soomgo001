<template>
  <section
    ref="rootRef"
    class="relative overflow-hidden bg-gradient-to-b from-[#E3F2FD]/80 via-white to-sky-50/90 py-20 md:py-28"
    aria-labelledby="product-features-heading"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_50%_at_50%_-10%,rgba(79,195,247,0.12),transparent_50%)]"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        :class="[
          'mx-auto max-w-3xl text-center transition-all duration-700 ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
        ]"
      >
        <p
          class="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 md:text-sm"
        >
          프리미엄 수산물의 기준
        </p>
        <p class="mt-2 text-sm text-slate-600 md:text-base">
          왜 많은 분들이 선택할까요?
        </p>
        <h2
          id="product-features-heading"
          class="mt-4 text-balance text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl md:text-4xl"
        >
          직접 선별하고, 직접 가공합니다
        </h2>
      </div>

      <div
        class="mt-12 grid gap-6 md:mt-14 md:grid-cols-3 md:gap-8"
        role="list"
      >
        <!-- 1: 장인 선별 -->
        <article
          :class="[
            'group flex flex-col items-center rounded-2xl border border-sky-100 bg-white px-6 py-8 text-center shadow-card transition-all duration-500 ease-out md:px-7 md:py-10',
            'hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '80ms' : '0ms' }"
          role="listitem"
        >
          <div
            class="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <svg
              class="h-9 w-9"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M24 10c-4 0-7 2.5-8.5 6l-4-2v8l4-2c1.5 3.5 4.5 6 8.5 6 5 0 9-4 9-9s-4-9-9-9z"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linejoin="round"
              />
              <circle
                cx="28"
                cy="16"
                r="1.5"
                fill="currentColor"
              />
              <path
                d="M14 32c2-4 6-6 10-6s8 2 10 6"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
              />
              <path
                d="M32 34l3 3 6-6"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <h3 class="text-lg font-bold tracking-tight text-[#0F172A] md:text-xl">
            30년 장인의 선별
          </h3>
          <p class="mt-3 whitespace-pre-line text-pretty text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-relaxed">
            30년 경력의 수산 전문가가
            매일 직접 고르고 손질합니다
          </p>
        </article>

        <!-- 2: 고급 원물 -->
        <article
          :class="[
            'group flex flex-col items-center rounded-2xl border border-sky-100 bg-white px-6 py-8 text-center shadow-card transition-all duration-500 ease-out md:px-7 md:py-10',
            'hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '180ms' : '0ms' }"
          role="listitem"
        >
          <div
            class="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <svg
              class="h-9 w-9"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 24c6-8 18-10 26-4l4-3v14l-4-3c-8 6-20 4-26-4z"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linejoin="round"
              />
              <circle
                cx="28"
                cy="22"
                r="2"
                fill="currentColor"
              />
              <path
                d="M36 8l1.2 3.5h3.8l-3 2.2 1.1 3.5L36 15.5l-3.1 2.7 1.1-3.5-3-2.2h3.8L36 8z"
                fill="currentColor"
                opacity="0.85"
              />
            </svg>
          </div>
          <h3 class="text-lg font-bold tracking-tight text-[#0F172A] md:text-xl">
            고급 수산물만 사용
          </h3>
          <p class="mt-3 whitespace-pre-line text-pretty text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-relaxed">
            대형 유통에 납품되는 수준의
            프리미엄 원물만 선별합니다
          </p>
        </article>

        <!-- 3: 위생 포장 -->
        <article
          :class="[
            'group flex flex-col items-center rounded-2xl border border-sky-100 bg-white px-6 py-8 text-center shadow-card transition-all duration-500 ease-out md:px-7 md:py-10',
            'hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '280ms' : '0ms' }"
          role="listitem"
        >
          <div
            class="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <svg
              class="h-9 w-9"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="12"
                y="16"
                width="24"
                height="22"
                rx="2"
                stroke="currentColor"
                stroke-width="1.75"
              />
              <path
                d="M16 16V12a4 4 0 018 0v4M24 16h8"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linecap="round"
              />
              <path
                d="M24 28c0-3 2.5-5.5 5.5-5.5S35 25 35 28c0 4-5.5 8-5.5 8S24 32 24 28z"
                stroke="currentColor"
                stroke-width="1.75"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <h3 class="text-lg font-bold tracking-tight text-[#0F172A] md:text-xl">
            위생적인 포장
          </h3>
          <p class="mt-3 whitespace-pre-line text-pretty text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-relaxed">
            철저한 위생 기준으로
            안전하게 포장하여 배송됩니다
          </p>
        </article>
      </div>

      <p
        :class="[
          'mx-auto mt-12 max-w-2xl text-center text-base font-medium leading-relaxed text-[#0F172A] md:mt-14 md:text-lg',
          'transition-all duration-700 ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '400ms' : '0ms' }"
      >
        회원에게만 최상의 상태로 전달됩니다
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const rootRef = ref(null)
const visible = ref(false)

let observer

onMounted(() => {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    visible.value = true
    return
  }
  const el = rootRef.value
  if (!el || typeof IntersectionObserver === 'undefined') {
    visible.value = true
    return
  }
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
        observer.disconnect()
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  )
  observer.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

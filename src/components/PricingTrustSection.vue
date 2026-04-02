<template>
  <section
    ref="rootRef"
    class="relative overflow-hidden bg-gradient-to-b from-sky-50/90 via-white to-[#E3F2FD]/40 py-20 md:py-28"
    aria-labelledby="pricing-trust-heading"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(79,195,247,0.18),transparent)]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute bottom-0 left-1/2 h-px w-[min(100%,720px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-200/80 to-transparent"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        :class="[
          'text-center transition-all duration-700 ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        ]"
      >
        <p
          class="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 md:text-sm"
        >
          Price structure
        </p>
        <h2
          id="pricing-trust-heading"
          class="text-balance text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl md:text-4xl"
        >
          왜 이렇게 싸게 가능한가요?
        </h2>
        <p class="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-slate-600 md:text-base md:leading-relaxed">
          가격은 구조에서 결정됩니다. 중간 비용을 줄이고, 묶어서 주문하고, 구성을 단순화했습니다.
        </p>
      </div>

      <div
        class="mt-12 grid gap-6 md:grid-cols-3 md:gap-8"
        role="list"
      >
        <article
          :class="[
            'group flex flex-col rounded-2xl border border-sky-100 bg-white p-6 shadow-card transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-lg md:p-8',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '90ms' : '0ms' }"
          role="listitem"
        >
          <div
            class="mb-5 flex h-14 w-14 items-center justify-center gap-1 rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100"
            aria-hidden="true"
          >
            <svg
              class="h-7 w-7 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 18h5l1-4V9h-4M14 18H9m5 0a2 2 0 11-4 0m4 0a2 2 0 104 0M9 18H5V6h7v12"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg
              class="h-6 w-6 shrink-0 opacity-90"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 12h3M13 12h3M10 8l-2 2M14 16l2-2"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
              <path
                d="M4 4l16 16"
                stroke="currentColor"
                stroke-width="1.4"
                stroke-linecap="round"
                opacity="0.55"
              />
            </svg>
          </div>
          <h3 class="text-lg font-bold tracking-tight text-[#0F172A] md:text-xl">
            중간 유통 제거
          </h3>
          <p class="mt-3 flex-1 text-pretty text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-relaxed">
            도매상, 유통업체, 플랫폼 수수료 없이<br>
            공장에서 바로 고객에게 배송합니다<br>
            그래서 불필요한 가격이 빠집니다
          </p>
        </article>

        <article
          :class="[
            'relative flex flex-col overflow-hidden rounded-2xl border border-sky-200/80 bg-gradient-to-b from-white to-sky-50/50 p-6 shadow-card transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-lg md:p-8',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '180ms' : '0ms' }"
          role="listitem"
        >
          <div
            class="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sky-200/30 blur-2xl"
            aria-hidden="true"
          />
          <div
            class="relative mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF6A00]/10 text-[#FF6A00] ring-1 ring-orange-200/60"
            aria-hidden="true"
          >
            <svg
              class="h-8 w-8"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="11"
                cy="12"
                r="4"
                stroke="currentColor"
                stroke-width="1.5"
              />
              <circle
                cx="21"
                cy="12"
                r="4"
                stroke="currentColor"
                stroke-width="1.5"
              />
              <path
                d="M6 24c1.2-3 3.8-5 7-5s5.8 2 7 5M12 24c1.2-2.2 3.2-3.5 5.5-3.5s4.3 1.3 5.5 3.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
            <span
              class="absolute -bottom-1 -right-1 rounded-md bg-[#FF6A00] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white shadow-sm"
            >1,000</span>
          </div>
          <h3 class="relative text-lg font-bold tracking-tight text-[#0F172A] md:text-xl">
            1,000명 공동구매
          </h3>
          <p class="relative mt-3 text-pretty text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-relaxed">
            개별 주문이 아닌 1,000명을 모아서<br>
            한 번에 생산·배송합니다<br>
            대량 주문으로 단가가 낮아집니다
          </p>
          <p
            class="relative mt-5 rounded-xl border border-sky-100 bg-sky-50/80 px-4 py-3 text-center text-sm font-semibold leading-snug text-sky-800"
          >
            혼자 사면 비싸고, 같이 사면 싸집니다
          </p>
        </article>

        <article
          :class="[
            'flex flex-col rounded-2xl border border-sky-100 bg-white p-6 shadow-card transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-lg md:p-8',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '270ms' : '0ms' }"
          role="listitem"
        >
          <div
            class="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100"
            aria-hidden="true"
          >
            <svg
              class="h-8 w-8"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="6"
                y="9"
                width="20"
                height="18"
                rx="2"
                stroke="currentColor"
                stroke-width="1.5"
              />
              <path
                d="M6 15h20M12 9V6a2 2 0 012-2h4a2 2 0 012 2v3"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
              <path
                d="M11 20h4M17 20h4"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                opacity="0.7"
              />
            </svg>
          </div>
          <h3 class="text-lg font-bold tracking-tight text-[#0F172A] md:text-xl">
            세트 구성 효율화
          </h3>
          <p class="mt-3 flex-1 text-pretty text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-relaxed">
            매달 5~8가지 구성으로<br>
            재고에 맞춰 효율적으로 제작됩니다<br>
            한 번에 작업하여 비용이 줄어듭니다
          </p>
        </article>
      </div>

      <div
        :class="[
          'mx-auto mt-12 max-w-3xl rounded-2xl border border-sky-100 bg-white p-8 text-center shadow-emphasis md:mt-14 md:p-10',
          'transition-all duration-700 ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '360ms' : '0ms' }"
      >
        <p class="text-pretty text-base font-medium leading-relaxed text-[#0F172A] md:text-lg md:leading-relaxed">
          유통을 줄이고,<br class="sm:hidden">
          사람을 모으고,<br class="sm:hidden">
          구성을 단순화했습니다
        </p>
        <div
          class="mx-auto my-6 h-px w-16 bg-gradient-to-r from-transparent via-sky-300 to-transparent"
          aria-hidden="true"
        />
        <p class="text-lg font-semibold tracking-tight text-sky-700 md:text-xl">
          그래서 가격이 내려갑니다
        </p>
      </div>

      <div
        :class="[
          'mt-10 flex justify-center transition-all duration-700 ease-out md:mt-12',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '450ms' : '0ms' }"
      >
        <button
          type="button"
          class="motion-safe:animate-cta-pulse group inline-flex min-h-[52px] w-full max-w-md items-center justify-center rounded-2xl bg-[#ff6a00] px-8 py-4 text-base font-bold text-white shadow-md shadow-orange-200/60 transition hover:scale-105 hover:bg-[#ff8533] hover:shadow-xl hover:shadow-orange-300/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:scale-[0.99] sm:w-auto"
        >
          회원 전용 혜택 확인하기
          <svg
            class="ml-2 h-5 w-5 transition-transform group-hover:translate-x-0.5"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fill-rule="evenodd"
              d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
      </div>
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

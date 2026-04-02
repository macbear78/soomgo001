<template>
  <section
    ref="rootRef"
    class="relative overflow-hidden bg-gradient-to-b from-white via-[#E3F2FD]/60 to-sky-50 py-20 md:py-28"
    aria-labelledby="member-exclusive-heading"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(79,195,247,0.15),transparent_55%)]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_100%,rgba(227,242,253,0.9),transparent_50%)]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/80 to-transparent"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- 한정 배지 + 제목 -->
      <div
        :class="[
          'text-center transition-all duration-700 ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        ]"
      >
        <p
          class="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200/95 shadow-[0_0_24px_rgba(251,191,36,0.12)] md:text-xs"
        >
          <svg
            class="h-3.5 w-3.5 text-amber-300"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fill-rule="evenodd"
              d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z"
              clip-rule="evenodd"
            />
          </svg>
          1차 1,000명 한정
        </p>
        <p
          class="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-sky-600 md:text-sm"
        >
          Members only
        </p>
        <h2
          id="member-exclusive-heading"
          class="text-balance text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl md:text-4xl"
        >
          이 가격, 아무나 볼 수 없습니다
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-pretty text-sm font-medium leading-relaxed text-slate-600 md:text-base md:leading-relaxed">
          회원에게만 공개되는 특별한 구조입니다
        </p>
      </div>

      <!-- 3단 카드 -->
      <div
        class="mt-12 grid gap-5 md:grid-cols-3 md:gap-6"
        role="list"
      >
        <!-- 1: 회원 전용 직배송 -->
        <article
          :class="[
            'group relative flex flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white p-6 shadow-card transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-lg md:p-8',
            'hover:border-sky-200',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '80ms' : '0ms' }"
          role="listitem"
        >
          <div
            class="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-sky-200/40 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />
          <div
            class="relative mb-5 flex h-16 min-w-[4.5rem] items-center justify-center gap-2 rounded-2xl bg-sky-50 px-3 text-sky-600 ring-1 ring-sky-100"
            aria-hidden="true"
          >
            <!-- 자물쇠 -->
            <svg
              class="h-8 w-8 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 11V8a4 4 0 118 0v3M8 11h8v9a1 1 0 01-1 1H9a1 1 0 01-1-1v-9z"
                stroke="currentColor"
                stroke-width="1.65"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle
                cx="12"
                cy="14"
                r="1.5"
                fill="currentColor"
              />
            </svg>
            <!-- 트럭 -->
            <svg
              class="h-7 w-7 shrink-0 text-sky-500"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M14 18h5l1-4V9h-4M14 18H9m5 0a2 2 0 11-4 0m4 0a2 2 0 104 0M9 18H5V6h7v12"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <h3 class="relative text-lg font-bold tracking-tight text-[#0F172A] md:text-xl">
            회원 전용 직배송
          </h3>
          <p class="relative mt-3 flex-1 text-pretty text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-relaxed">
            중간 유통 없이<br>
            회원에게만 직접 배송됩니다<br>
            외부에는 공개되지 않는 가격 구조입니다
          </p>
        </article>

        <!-- 2: 1,000명 한정 공동구매 -->
        <article
          :class="[
            'group relative flex flex-col overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-b from-white to-sky-50/40 p-6 shadow-card transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-lg md:p-8',
            'hover:border-sky-300',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '170ms' : '0ms' }"
          role="listitem"
        >
          <div
            class="pointer-events-none absolute -left-8 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-orange-100/50 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />
          <div
            class="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FF6A00]/10 text-[#FF6A00] ring-1 ring-orange-200/70"
            aria-hidden="true"
          >
            <svg
              class="h-9 w-9"
              viewBox="0 0 32 32"
              fill="none"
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
              class="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border border-orange-200 bg-white text-[10px] font-bold text-[#FF6A00] shadow-md"
            >!</span>
          </div>
          <h3 class="relative text-lg font-bold tracking-tight text-[#0F172A] md:text-xl">
            1,000명 한정 공동구매
          </h3>
          <p class="relative mt-3 text-pretty text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-relaxed">
            정해진 인원만 참여 가능한 구조<br>
            모인 인원만큼만 생산하여<br>
            도매 단가로 제공합니다
          </p>
          <p
            class="relative mt-5 rounded-xl border border-orange-100 bg-orange-50/80 px-4 py-3 text-center text-sm font-semibold leading-snug text-orange-900"
          >
            정해진 인원만 이 가격을 받을 수 있습니다
          </p>
        </article>

        <!-- 3: 회원 전용 구성 세트 -->
        <article
          :class="[
            'group relative flex flex-col overflow-hidden rounded-2xl border border-sky-100 bg-white p-6 shadow-card transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-lg md:p-8',
            'hover:border-sky-200',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '260ms' : '0ms' }"
          role="listitem"
        >
          <div
            class="pointer-events-none absolute bottom-0 right-0 h-28 w-28 rounded-full bg-sky-200/40 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />
          <div
            class="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100"
            aria-hidden="true"
          >
            <svg
              class="h-9 w-9"
              viewBox="0 0 24 24"
              fill="none"
            >
              <rect
                x="5"
                y="8"
                width="14"
                height="13"
                rx="1.5"
                stroke="currentColor"
                stroke-width="1.6"
              />
              <path
                d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
            <svg
              class="absolute bottom-1 right-1 h-6 w-6 text-sky-400"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M8 11V8a4 4 0 018 0v3M8 11h8v9a1 1 0 01-1 1H9a1 1 0 01-1-1v-9z"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <circle
                cx="12"
                cy="14"
                r="1.2"
                fill="currentColor"
              />
            </svg>
          </div>
          <h3 class="relative text-lg font-bold tracking-tight text-[#0F172A] md:text-xl">
            회원 전용 구성 세트
          </h3>
          <p class="relative mt-3 flex-1 text-pretty text-sm leading-relaxed text-slate-600 md:text-[15px] md:leading-relaxed">
            매달 5~8가지 구성은<br>
            회원에게만 공개됩니다<br>
            재고 기반으로 가장 효율적인 구성만 제공합니다
          </p>
        </article>
      </div>

      <!-- 중앙 강조 박스 -->
      <div
        :class="[
          'relative mx-auto mt-12 max-w-2xl overflow-hidden rounded-2xl border border-sky-100 bg-white p-8 text-center shadow-emphasis transition-all duration-700 ease-out md:mt-14 md:p-10',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '340ms' : '0ms' }"
      >
        <div
          class="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(227,242,253,0.5)_0%,transparent_50%,rgba(79,195,247,0.08)_100%)]"
          aria-hidden="true"
        />
        <div
          class="pointer-events-none absolute -right-16 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-sky-200/50 blur-3xl"
          aria-hidden="true"
        />
        <p class="relative text-pretty text-base font-medium leading-relaxed text-white md:text-lg">
          이 구조는 회원에게만 공개됩니다
        </p>
        <p class="relative mt-6 text-sm font-medium uppercase tracking-[0.35em] text-slate-400">
          그래서
        </p>
        <p class="relative mt-3 text-xl font-bold tracking-tight text-indigo-100 md:text-2xl">
          아는 사람만 싸게 삽니다
        </p>
      </div>

      <!-- CTA -->
      <div
        :class="[
          'mt-10 flex flex-col items-center justify-center gap-4 transition-all duration-700 ease-out md:mt-12',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '430ms' : '0ms' }"
      >
        <button
          type="button"
          class="motion-safe:animate-cta-pulse group relative inline-flex min-h-[56px] w-full max-w-lg items-center justify-center overflow-hidden rounded-2xl bg-[#ff6a00] px-8 py-4 text-base font-bold text-white shadow-md shadow-orange-200/60 transition hover:scale-105 hover:bg-[#ff8533] hover:shadow-xl hover:shadow-orange-300/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:scale-[0.99] sm:min-w-[320px]"
        >
          <span
            class="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/20 to-transparent opacity-0 transition group-hover:opacity-100"
            aria-hidden="true"
          />
          <span class="relative">가입하고 도매가 확인하기</span>
          <svg
            class="relative ml-2 h-5 w-5 transition group-hover:translate-x-1"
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
        <p class="text-center text-[11px] font-medium tracking-wide text-slate-500 md:text-xs md:leading-relaxed">
          승인 후 회원 전용 가격·구성을 확인할 수 있습니다
        </p>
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
    { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
  )
  observer.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

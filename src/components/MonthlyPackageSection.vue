<template>
  <section
    ref="rootRef"
    class="relative overflow-hidden bg-gradient-to-b from-white via-[#E3F2FD]/50 to-sky-50/80 py-20 md:py-28"
    aria-labelledby="monthly-package-heading"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(79,195,247,0.15),transparent_55%)]"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-200/60 to-transparent"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- 단일 상품: 제목 · 서브 -->
      <div
        :class="[
          'text-center transition-all duration-700 ease-out md:text-left',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        ]"
      >
        <p
          class="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-600 md:text-xs"
        >
          4월 · THIS MONTH&apos;S PRODUCT
        </p>
        <h2
          id="monthly-package-heading"
          class="mt-3 text-balance text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl md:text-4xl"
        >
          4월 프리미엄 해산물 패키지
        </h2>
        <p class="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600 md:mx-0 md:text-lg">
          이달에만 제공되는 구성
        </p>
      </div>

      <!-- 심리 유도 · 한정 안내 -->
      <div
        :class="[
          'mt-8 flex flex-wrap justify-center gap-2 transition-all duration-700 ease-out md:justify-start',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '60ms' : '0ms' }"
      >
        <span
          class="inline-flex items-center rounded-full border border-sky-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-sky-800 shadow-sm md:text-xs"
        >
          이번 달 한정 구성
        </span>
        <span
          class="inline-flex items-center rounded-full border border-sky-100 bg-sky-50/90 px-3 py-1.5 text-[11px] font-medium text-slate-700 md:text-xs"
        >
          재고 기반 구성으로 매달 변경됩니다
        </span>
        <span
          class="inline-flex items-center rounded-full border border-orange-100 bg-orange-50/90 px-3 py-1.5 text-[11px] font-semibold text-[#c2410c] md:text-xs"
        >
          동일 구성 재구매 불가
        </span>
      </div>

      <!-- 단일 상품 카드 -->
      <div
        :class="[
          'mt-10 transition-all duration-700 ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '120ms' : '0ms' }"
      >
        <article
          class="group overflow-hidden rounded-2xl border border-sky-100/90 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-xl md:hover:-translate-y-1.5"
        >
          <div class="grid md:grid-cols-12 md:gap-0">
            <!-- 시각 영역 (하나) -->
            <div
              class="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-slate-700/85 via-sky-900/40 to-cyan-950/90 md:col-span-5 md:aspect-auto md:min-h-[min(100%,360px)]"
            >
              <div
                class="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(227,242,253,0.35)_100%)] transition-opacity duration-300 group-hover:opacity-80"
              />
              <div
                class="absolute inset-0 flex items-center justify-center p-10 transition duration-300 group-hover:scale-[1.02]"
              >
                <div
                  class="blur-[2px] opacity-80 transition duration-300 group-hover:blur-[1px] group-hover:opacity-95"
                  aria-hidden="true"
                >
                  <svg
                    class="h-28 w-28 text-sky-200/90 sm:h-32 sm:w-32"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M44 32c0-8-6-14-14-14-4 0-8 1.5-11 4l-8-6v24l8-6c3 2.5 7 4 11 4 8 0 14-6 14-14z"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linejoin="round"
                    />
                    <circle
                      cx="38"
                      cy="30"
                      r="2"
                      fill="currentColor"
                    />
                  </svg>
                </div>
              </div>
              <div
                class="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-white/30 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#FF6A00] shadow-md backdrop-blur-sm"
              >
                <span aria-hidden="true">🔒</span>
                회원 전용
              </div>
              <div
                class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sky-950/50 to-transparent px-4 py-3"
              >
                <p class="text-[11px] font-medium uppercase tracking-wider text-white/95">
                  단일 상품 · 비교 없이 이 구성만
                </p>
              </div>
            </div>

            <!-- 포함 내용 · 강조 -->
            <div class="flex flex-col justify-center border-t border-sky-100 p-6 sm:p-8 md:col-span-7 md:border-l md:border-t-0 md:p-10">
              <p class="text-xs font-bold uppercase tracking-[0.2em] text-sky-600">
                포함 내용
              </p>
              <ul
                class="mt-4 grid gap-2.5 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-2.5"
                role="list"
              >
                <li
                  v-for="name in includedNames"
                  :key="name"
                  class="flex items-center gap-2.5 text-[15px] font-medium text-[#0F172A] md:text-base"
                  role="listitem"
                >
                  <span
                    class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs text-sky-700"
                    aria-hidden="true"
                  >✔</span>
                  {{ name }}
                </li>
              </ul>

              <div
                class="mt-8 rounded-xl border border-orange-200/80 bg-gradient-to-br from-orange-50/95 to-amber-50/80 p-4 shadow-sm md:p-5"
              >
                <p class="text-center text-sm font-semibold leading-relaxed text-[#0F172A] md:text-left md:text-[15px]">
                  이 구성은 매달 변경됩니다
                </p>
                <p class="mt-2 text-center text-sm font-semibold leading-relaxed text-[#c2410c] md:text-left md:text-[15px]">
                  지금 아니면 같은 구성을 받을 수 없습니다
                </p>
              </div>

              <p class="mt-6 text-sm leading-relaxed text-slate-600 md:text-[15px]">
                가격·중량 등 상세는 회원 로그인 후에만 확인할 수 있습니다.
              </p>
            </div>
          </div>
        </article>
      </div>

      <!-- CTA -->
      <div
        :class="[
          'mt-10 flex flex-col items-center justify-center gap-3 transition-all duration-700 ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '220ms' : '0ms' }"
      >
        <a
          href="#"
          class="motion-safe:animate-cta-pulse group inline-flex min-h-[52px] w-full max-w-md items-center justify-center gap-2 rounded-2xl bg-[#ff6a00] px-8 py-3.5 text-base font-bold text-white shadow-md shadow-orange-200/60 transition hover:scale-105 hover:bg-[#ff8533] hover:shadow-xl hover:shadow-orange-300/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:scale-[0.99] sm:w-auto"
        >
          이달의 패키지 가격 확인하기
          <span
            class="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >→</span>
        </a>
        <p class="text-center text-xs text-slate-500 md:text-sm">
          이 구성, 얼마인지 확인하기 — 회원 가입 후 공개
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const rootRef = ref(null)
const visible = ref(false)

const includedNames = ['삼치', '가자미', '홍합', '동태', '새우', '고등어']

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
    { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
  )
  observer.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

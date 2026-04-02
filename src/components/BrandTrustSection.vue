<template>
  <section
    ref="rootRef"
    class="relative overflow-hidden bg-gradient-to-b from-white via-[#E3F2FD]/70 to-sky-50/80 py-20 md:py-28"
    aria-labelledby="brand-trust-heading"
  >
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(79,195,247,0.12),transparent_55%)]"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        class="grid gap-12 lg:grid-cols-12 lg:gap-14 lg:items-start"
      >
        <!-- 좌측: 텍스트 -->
        <div
          :class="[
            'lg:col-span-7',
            'transition-all duration-700 ease-out',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          ]"
        >
          <p
            class="text-xs font-semibold uppercase tracking-[0.22em] text-sky-600 md:text-sm"
          >
            About Us · 우리가 직접 만듭니다
          </p>
          <h2
            id="brand-trust-heading"
            class="mt-3 text-balance text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl md:text-[2rem] md:leading-snug"
          >
            유통을 바꾸기 위해 시작했습니다
          </h2>

          <div
            class="mt-8 max-w-prose space-y-6 text-[15px] leading-relaxed text-slate-600 md:text-base md:leading-relaxed"
          >
            <p>
              <strong class="font-semibold text-[#0F172A]">2013년 설립</strong>된 수산식품 전문 가공회사로<br>
              여성친화 일촌기업으로<br>
              대기업, 홈쇼핑 등에 판매되는 상품의<br>
              수산물을 가공 처리하여 도매로 공급해왔습니다
            </p>
            <p>
              현재 경기 악화와 더불어 환율 상승으로<br>
              수산물 가격이 급등하면서<br>
              소비자 가격 또한 크게 올라가고 있습니다
            </p>
            <p>
              <strong class="font-semibold text-[#0F172A]">옥이푸드</strong>는 이러한 구조를 바꾸기 위해<br>
              <strong class="font-semibold text-[#0F172A]">불필요한 유통 마진을 제거</strong>하고<br>
              소비자에게 도매 가격으로 제공하기 위해<br>
              <strong class="font-semibold text-[#0F172A]">전문 폐쇄몰</strong>을 운영합니다
            </p>
            <p class="font-medium text-[#0F172A]">
              그래서 우리는 이 구조를<br>
              회원에게만 공개합니다
            </p>
          </div>

          <!-- 핵심 요약 박스 -->
          <div
            :class="[
              'mt-10 rounded-2xl border border-sky-100 bg-white p-6 shadow-card md:p-8',
              'transition-all duration-700 ease-out',
              visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
            ]"
            :style="{ transitionDelay: visible ? '120ms' : '0ms' }"
          >
            <p class="text-pretty text-base font-medium leading-relaxed text-[#0F172A] md:text-lg md:leading-relaxed">
              우리는 중간 유통을 없애고<br>
              직접 가공한 수산물을<br>
              <span class="font-bold text-sky-600">합리적인 가격으로 제공합니다</span>
            </p>
          </div>

          <!-- 신뢰 요소 -->
          <ul
            :class="[
              'mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5',
              'transition-all duration-700 ease-out',
              visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
            ]"
            :style="{ transitionDelay: visible ? '200ms' : '0ms' }"
            role="list"
          >
            <li
              class="flex flex-col items-center rounded-xl border border-sky-100 bg-white px-3 py-4 text-center shadow-sm"
              role="listitem"
            >
              <span
                class="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-sky-50 text-sky-600"
                aria-hidden="true"
              >
                <svg
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5a2.25 2.25 0 002.25-2.25m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5a2.25 2.25 0 012.25 2.25v7.5"
                  />
                </svg>
              </span>
              <span class="text-xs font-semibold leading-snug text-[#0F172A] md:text-[13px]">2013년 설립</span>
            </li>
            <li
              class="flex flex-col items-center rounded-xl border border-sky-100 bg-white px-3 py-4 text-center shadow-sm"
              role="listitem"
            >
              <span
                class="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-sky-50 text-sky-600"
                aria-hidden="true"
              >
                <svg
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </span>
              <span class="text-xs font-semibold leading-snug text-[#0F172A] md:text-[13px]">수산물 가공 전문</span>
            </li>
            <li
              class="flex flex-col items-center rounded-xl border border-sky-100 bg-white px-3 py-4 text-center shadow-sm"
              role="listitem"
            >
              <span
                class="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-sky-50 text-sky-600"
                aria-hidden="true"
              >
                <svg
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 3.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12 0V5.89c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m-12 0 0H9.19m-1.384 0a1.125 1.125 0 01-1.106-1.106V5.25m0 0a1.125 1.125 0 011.106-1.106h2.672a1.125 1.125 0 011.106 1.106v7.635m0 0-1.384 0a1.125 1.125 0 01-1.106-1.106"
                  />
                </svg>
              </span>
              <span class="text-xs font-semibold leading-snug text-[#0F172A] md:text-[13px]">B2B 납품 경험</span>
            </li>
            <li
              class="flex flex-col items-center rounded-xl border border-sky-100 bg-white px-3 py-4 text-center shadow-sm"
              role="listitem"
            >
              <span
                class="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-sky-50 text-sky-600"
                aria-hidden="true"
              >
                <svg
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
                  />
                </svg>
              </span>
              <span class="text-xs font-semibold leading-snug text-[#0F172A] md:text-[13px]">직접 생산 및 공급</span>
            </li>
          </ul>

          <!-- 마무리 CTA -->
          <div
            :class="[
              'mt-12 border-t border-slate-200/90 pt-10 text-center sm:text-left',
              'transition-all duration-700 ease-out',
              visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
            ]"
            :style="{ transitionDelay: visible ? '280ms' : '0ms' }"
          >
            <p class="text-lg font-medium text-[#0F172A] md:text-xl">
              이제 직접 경험해보세요
            </p>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 md:text-base">
              회원만의 혜택을 확인해보세요
            </p>
            <div class="mt-6 flex justify-center sm:justify-start">
              <a
                href="#"
                class="motion-safe:animate-cta-pulse inline-flex min-h-[52px] w-full max-w-xs items-center justify-center rounded-2xl bg-[#ff6a00] px-8 py-3.5 text-base font-bold text-white shadow-md shadow-orange-200/60 transition hover:scale-105 hover:bg-[#ff8533] hover:shadow-xl hover:shadow-orange-300/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:scale-[0.99] sm:w-auto"
              >
                회원만 보는 가격 확인하기
              </a>
            </div>
          </div>
        </div>

        <!-- 우측: 이미지 영역 -->
        <div
          :class="[
            'lg:col-span-5',
            'transition-all duration-700 ease-out',
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
          ]"
          :style="{ transitionDelay: visible ? '80ms' : '0ms' }"
        >
          <div
            class="relative overflow-hidden rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-[#E3F2FD] shadow-card"
          >
            <div class="aspect-[4/5] w-full md:aspect-[3/4]">
              <div
                class="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center"
              >
                <div
                  class="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-600"
                  aria-hidden="true"
                >
                  <svg
                    class="h-9 w-9"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
                    />
                  </svg>
                </div>
                <p class="text-sm font-semibold text-[#0F172A]">
                  직접 가공 · 직접 운영
                </p>
                <p class="max-w-[220px] text-xs leading-relaxed text-slate-600">
                  수산물 가공 전문 회사가 운영하는 회원 전용몰입니다.
                </p>
              </div>
            </div>
            <div
              class="absolute inset-x-0 bottom-0 border-t border-sky-100 bg-white/90 px-4 py-3 backdrop-blur-sm"
            >
              <p class="text-center text-[11px] font-medium tracking-wide text-slate-500">
                가공 현장 · 품질 관리
              </p>
            </div>
          </div>
        </div>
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
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
  )
  observer.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

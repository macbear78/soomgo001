<template>
  <section
    class="relative isolate min-h-screen overflow-hidden bg-gradient-to-b from-sky-100 via-[#E3F2FD] to-white"
    aria-roledescription="carousel"
    aria-label="메인 프로모션"
    @mouseenter="pause"
    @mouseleave="resume"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <!-- 배경 슬라이드: 밝은 바다 느낌 -->
    <div
      class="absolute inset-0"
      aria-hidden="true"
    >
      <div
        v-for="(slide, i) in slides"
        :key="'bg-' + i"
        class="absolute inset-0 bg-cover bg-center transition-opacity duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        :class="i === current ? 'z-[1] opacity-100' : 'z-0 opacity-0'"
        :style="{ backgroundImage: `url(${slide.image})` }"
      />
      <!-- 매우 약한 오버레이: 시원한 톤 유지 -->
      <div
        class="absolute inset-0 z-[2] bg-gradient-to-br from-[#E3F2FD]/85 via-white/50 to-sky-50/40"
      />
      <div class="absolute inset-0 z-[2] bg-gradient-to-r from-white/70 via-transparent to-sky-100/30" />
    </div>

    <div
      class="relative z-10 flex min-h-screen flex-col justify-center px-4 pb-32 pt-24 sm:px-6 sm:pb-36 sm:pt-28 md:px-10 lg:px-16"
    >
      <div class="mx-auto w-full max-w-7xl">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div class="max-w-xl lg:col-span-7">
            <Transition
              name="hero-text"
              mode="out-in"
            >
              <div
                :key="current"
                class="text-left"
              >
                <h1
                  class="whitespace-pre-line text-balance text-3xl font-bold leading-[1.2] tracking-tight text-[#0F172A] sm:text-4xl md:text-5xl lg:text-6xl"
                >
                  {{ slides[current].headline }}
                </h1>
                <p
                  class="mt-3 text-sm font-medium text-sky-700 md:text-[15px]"
                >
                  이 가격은 회원에게만 공개됩니다
                </p>
                <p
                  class="mt-5 whitespace-pre-line text-lg leading-relaxed text-slate-600 sm:text-xl md:mt-6"
                >
                  {{ slides[current].sub }}
                </p>
                <p
                  v-if="slides[current].extra"
                  class="mt-4 whitespace-pre-line text-base leading-relaxed text-slate-600 sm:text-lg"
                >
                  {{ slides[current].extra }}
                </p>
                <p
                  v-if="slides[current].emphasis"
                  class="mt-5 text-lg font-semibold text-[#FF6A00] sm:text-xl"
                >
                  {{ slides[current].emphasis }}
                </p>
                <div class="mt-8 md:mt-10">
                  <p class="mb-2 text-xs font-semibold tracking-wide text-[#FF6A00] md:text-sm">
                    회원만 확인 가능
                  </p>
                  <a
                    :href="slides[current].ctaHref || '#'"
                    class="motion-safe:animate-cta-pulse inline-flex min-h-[52px] min-w-[220px] items-center justify-center rounded-2xl bg-[#ff6a00] px-8 py-3.5 text-base font-bold text-white transition duration-200 hover:scale-105 hover:bg-[#ff8533] hover:shadow-xl hover:shadow-orange-300/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 active:scale-[0.98]"
                  >
                    {{ slides[current].cta }}
                  </a>
                  <p class="mt-3 max-w-md text-xs leading-relaxed text-slate-500 md:text-sm">
                    ※ 1,000명 마감 시 다음 기수 대기
                  </p>
                </div>
              </div>
            </Transition>
          </div>
          <div
            class="hidden min-h-[120px] lg:col-span-5 lg:block"
            aria-hidden="true"
          />
        </div>

        <!-- 희소성: 눈에 띄게 작은 배지 -->
        <div
          class="mt-10 flex flex-wrap items-center gap-2 sm:mt-12"
        >
          <span
            class="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[11px] font-bold text-[#FF6A00] shadow-sm md:text-xs"
          >
            선착순 1,000명 한정 운영
          </span>
          <span
            class="text-[11px] font-medium text-slate-600 md:text-xs"
          >
            이미 일부 인원은 마감되었습니다
          </span>
        </div>
      </div>
    </div>

    <div
      class="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-2 sm:bottom-10"
      role="tablist"
      aria-label="슬라이드 선택"
    >
      <button
        v-for="(_, i) in slides"
        :key="'dot-' + i"
        type="button"
        role="tab"
        :aria-selected="i === current"
        :aria-label="`슬라이드 ${i + 1}`"
        class="h-2.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
        :class="
          i === current
            ? 'w-8 bg-[#4FC3F7]'
            : 'w-2.5 bg-sky-300/80 hover:bg-sky-400'
        "
        @click="goTo(i)"
      />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const AUTO_MS = 4500

const slides = [
  {
    headline: '인증된 회원만을 위한\n프리미엄 수산물 전문 폐쇄몰',
    sub: '아는 사람만 이용하는\n특별한 구매 구조',
    cta: '회원 전용 혜택 확인하기',
    ctaHref: '#',
    image:
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1920&q=85',
  },
  {
    headline: '수산물은 왜 비쌀까?',
    sub: '유통 마진 없이\n직접 가공한 수산물을 제공합니다',
    extra: '얼마나 저렴한지는\n회원가입 후 확인하세요',
    cta: '회원만 보는 가격 확인하기',
    ctaHref: '#',
    image:
      'https://images.unsplash.com/photo-1439405326854-014607f694d7?auto=format&fit=crop&w=1920&q=85',
  },
  {
    headline: '1차 회원 1,000명 한정',
    sub: '모집 즉시 바로 시작됩니다\n놓치면 다음 기수를 기다려야 합니다',
    emphasis: '늦으면 못 들어옵니다',
    cta: '가입하고 도매가 확인하기',
    ctaHref: '#',
    image:
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1920&q=85',
  },
]

const current = ref(0)
let timerId = null
const paused = ref(false)
const reduceMotion = ref(false)

let touchStartX = 0

function clearTimer() {
  if (timerId != null) {
    clearInterval(timerId)
    timerId = null
  }
}

function nextSlide() {
  current.value = (current.value + 1) % slides.length
}

function prevSlide() {
  current.value = (current.value - 1 + slides.length) % slides.length
}

function startTimer() {
  clearTimer()
  if (paused.value || reduceMotion.value) return
  timerId = window.setInterval(nextSlide, AUTO_MS)
}

function pause() {
  paused.value = true
  clearTimer()
}

function resume() {
  paused.value = false
  startTimer()
}

function goTo(i) {
  current.value = i
  startTimer()
}

function onTouchStart(e) {
  touchStartX = e.changedTouches[0].screenX
}

function onTouchEnd(e) {
  const x = e.changedTouches[0].screenX
  const dx = x - touchStartX
  const threshold = 45
  if (dx > threshold) {
    prevSlide()
    startTimer()
  } else if (dx < -threshold) {
    nextSlide()
    startTimer()
  }
}

onMounted(() => {
  reduceMotion.value =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  startTimer()
})

onUnmounted(() => {
  clearTimer()
})
</script>

<style scoped>
.hero-text-enter-active,
.hero-text-leave-active {
  transition:
    opacity 0.5s ease,
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.hero-text-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.hero-text-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .hero-text-enter-active,
  .hero-text-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>

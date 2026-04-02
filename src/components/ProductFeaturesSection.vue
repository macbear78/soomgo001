<template>
  <section
    ref="rootRef"
    class="relative overflow-hidden bg-gradient-to-b from-[#E3F2FD]/90 via-white to-sky-50/95 py-24 md:py-36"
    aria-labelledby="brand-essence-heading"
  >
    <!-- 부드러운 광원 -->
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_20%,rgba(79,195,247,0.14),transparent_55%)]"
      aria-hidden="true"
    />

    <!-- 배경 타이포: 섹션 안에서 레이어로 고정 (워터마크) -->
    <div
      class="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center overflow-hidden px-2"
      aria-hidden="true"
    >
      <p
        class="max-w-[100vw] text-center font-bold uppercase leading-[0.85] tracking-tighter text-[#0f172a] opacity-[0.08] [text-shadow:none] text-[clamp(2.75rem,12vw,9rem)] sm:text-[clamp(3.25rem,11vw,10rem)] md:text-[clamp(4rem,10vw,11rem)]"
      >
        <span class="block">PREMIUM</span>
        <span class="block">SEAFOOD</span>
      </p>
    </div>

    <div
      class="relative z-10 mx-auto max-w-2xl px-5 sm:px-6"
    >
      <div
        :class="[
          'text-center transition-all duration-[850ms] ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0',
        ]"
      >
        <h2
          id="brand-essence-heading"
          class="text-balance text-2xl font-semibold leading-snug tracking-tight text-[#1a1a1a] sm:text-3xl md:text-[2rem] md:leading-tight"
        >
          직접 선별하고, 직접 가공합니다
        </h2>

        <p
          class="mx-auto mt-8 max-w-xl text-pretty text-base leading-[1.85] text-[#6b7280] md:text-lg md:leading-[1.9]"
        >
          30년 장인의 기준으로<br>
          매일 가장 좋은 수산물을 고르고 손질합니다
        </p>
      </div>

      <ul
        :class="[
          'mx-auto mt-14 max-w-md space-y-5 border-t border-sky-100/90 pt-12 text-center transition-all duration-[850ms] ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '140ms' : '0ms' }"
        role="list"
      >
        <li
          class="text-[15px] font-medium leading-relaxed tracking-wide text-[#1a1a1a] md:text-base"
          role="listitem"
        >
          30년 장인의 선별
        </li>
        <li
          class="text-[15px] font-medium leading-relaxed tracking-wide text-[#1a1a1a] md:text-base"
          role="listitem"
        >
          고급 수산물만 사용
        </li>
        <li
          class="text-[15px] font-medium leading-relaxed tracking-wide text-[#1a1a1a] md:text-base"
          role="listitem"
        >
          위생적인 포장
        </li>
      </ul>

      <p
        :class="[
          'mx-auto mt-14 max-w-xl text-center text-base font-medium leading-relaxed text-[#1a1a1a] md:text-lg md:leading-relaxed',
          'transition-all duration-[850ms] ease-out',
          visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        ]"
        :style="{ transitionDelay: visible ? '300ms' : '0ms' }"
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
    { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
  )
  observer.observe(el)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

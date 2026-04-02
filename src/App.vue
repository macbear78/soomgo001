<template>
  <div class="bada-wrap">

    <!-- ① 상단 공지 바 -->
    <div class="top-bar">
      <span class="top-bar__icon">✦</span>
      첫 구독 3,000원 할인 쿠폰 자동 지급
    </div>

    <!-- ② 네비게이션 -->
    <header class="nav">
      <div class="nav__inner">
        <div class="nav__logo">바다를 담은 식탁</div>
        <nav class="nav__links">
          <a href="#">정기구독</a>
          <a href="#">이용안내</a>
        </nav>
        <button
          type="button"
          class="nav__cta"
        >
          회원 전용 혜택 확인하기
        </button>
      </div>
    </header>

    <!-- ③ 히어로 슬라이드 (Tailwind) -->
    <HeroCarousel />

    <!-- ④ 이달의 패키지 (Tailwind) -->
    <MonthlyPackageSection />

    <!-- ⑤ 제품 특징 (Tailwind) -->
    <ProductFeaturesSection />

    <!-- ⑥ 가격 구조 · 신뢰 섹션 (Tailwind) -->
    <PricingTrustSection />



    <!-- ⑧ 브랜드 스토리 · 신뢰 (Tailwind) -->
    <BrandTrustSection />

    <!-- ⑨ 푸터 -->
    <footer class="footer">
      <div class="footer__inner">
        <div class="footer__left">
          <div class="footer__logo-wrap">
            <div class="footer__logo-circle">바다</div>
            <span class="footer__brand">바다를 담은 식탁</span>
          </div>
          <p class="footer__owner">고재년이</p>
          <p class="footer__contact">사도를 배쁘언뭐 02-4558-3326</p>
        </div>
        <div class="footer__right">
          <div class="footer__links">
            <a href="#">회원이</a>
            <a href="#">자환선행</a>
            <a href="#">교용신합</a>
            <a href="#">SMS</a>
          </div>
          <div class="footer__biz">
            <p>상호명 바다를 담은 식탁 | 사전제품특특번도 000:00-00000</p>
            <p>판손담내런 0000-사석-0000 상사 · 사관묄놔-1 오음 식무 묻성원</p>
            <p>장약허담 혜관 200-가혜급린오띡 홍선도합 1</p>
          </div>
        </div>
      </div>
      <div class="footer__copy">
        © 2026 바다를 담은 식탁. All Rights Reserved.
      </div>
    </footer>

  </div>
</template>

<script setup>
import HeroCarousel from './components/HeroCarousel.vue'
import MonthlyPackageSection from './components/MonthlyPackageSection.vue'
import ProductFeaturesSection from './components/ProductFeaturesSection.vue'
import PricingTrustSection from './components/PricingTrustSection.vue'
import BrandTrustSection from './components/BrandTrustSection.vue'
</script>

<style scoped>
/* ── 공통 변수 (밝은 하늘 톤) ── */
.bada-wrap {
  --color-main: #4fc3f7;
  --color-main-light: #81d4fa;
  --color-main-dark: #0288d1;
  --color-teal: #29b6f6;
  --color-accent: #e3f2fd;
  --color-bg: #e3f2fd;
  --color-bg-section: #ffffff;
  --color-text: #0f172a;
  --color-text-mid: #475569;
  --color-white: #ffffff;
  --color-cta: #ff6a00;

  font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif;
  color: var(--color-text);
  background: linear-gradient(180deg, #e3f2fd 0%, #ffffff 38%, #f8fafc 100%);
}

/* ── 상단 공지 바 ── */
.top-bar {
  background: linear-gradient(90deg, #4fc3f7 0%, #29b6f6 100%);
  color: #ffffff;
  text-align: center;
  font-size: 13px;
  padding: 10px 16px;
  letter-spacing: 0.3px;
}
.top-bar__icon {
  margin-right: 6px;
}

/* ── 네비게이션 ── */
.nav {
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(79, 195, 247, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
}
.nav__inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 40px;
  height: 64px;
  display: flex;
  align-items: center;
  gap: 40px;
}
.nav__logo {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.3px;
  white-space: nowrap;
}
.nav__links {
  display: flex;
  gap: 32px;
  flex: 1;
}
.nav__links a {
  font-size: 14px;
  color: #475569;
  text-decoration: none;
  transition: color 0.2s;
}
.nav__links a:hover {
  color: #0288d1;
}
.nav__cta {
  background: var(--color-cta);
  color: var(--color-white);
  border: none;
  border-radius: 12px;
  padding: 8px 12px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.25;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s, filter 0.2s;
  max-width: min(52vw, 200px);
  text-align: center;
  box-shadow: 0 4px 14px rgba(255, 106, 0, 0.35);
}
@media (min-width: 640px) {
  .nav__cta {
    padding: 10px 18px;
    font-size: 13px;
    max-width: none;
    white-space: nowrap;
  }
}
@media (min-width: 900px) {
  .nav__cta {
    padding: 10px 22px;
    font-size: 14px;
  }
}
.nav__cta:hover {
  background: #ff8533;
  transform: scale(1.05);
  filter: brightness(1.05);
  box-shadow: 0 6px 20px rgba(255, 106, 0, 0.4);
}

/* ── 승인 안내 ── */
.approve {
  background: var(--color-white);
  padding: 64px 40px;
  text-align: center;
  border-bottom: 1px solid #EEE;
}
.approve__inner {
  max-width: 640px;
  margin: 0 auto;
}
.approve__quote {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-main-dark);
  line-height: 1.5;
  margin-bottom: 12px;
  font-style: normal;
  border: none;
}
.approve__desc {
  font-size: 13px;
  color: var(--color-text-mid);
  margin-bottom: 16px;
}
.approve__link {
  font-size: 13px;
  color: var(--color-main);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1.5px solid var(--color-main);
  padding-bottom: 2px;
}

/* ── 장인 스토리 ── */
.story {
  background: var(--color-main);
  padding: 64px 40px;
}
.story__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 60px;
}
.story__content {
  flex: 1;
}
.story__tag {
  font-size: 11px;
  font-weight: 600;
  color: var(--color-accent);
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin-bottom: 14px;
}
.story__title {
  font-size: 32px;
  font-weight: 700;
  color: var(--color-white);
  line-height: 1.4;
  letter-spacing: -0.5px;
  margin-bottom: 14px;
}
.story__desc {
  font-size: 13px;
  color: rgba(255,255,255,0.7);
  line-height: 1.8;
  margin-bottom: 20px;
}
.story__link {
  display: inline-block;
  font-size: 13px;
  color: var(--color-accent);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1.5px solid var(--color-accent);
  padding-bottom: 2px;
  margin-bottom: 28px;
}
.story__quote-box {
  background: rgba(255,255,255,0.08);
  border-left: 3px solid var(--color-accent);
  border-radius: 0 6px 6px 0;
  padding: 16px 20px;
}
.story__quote-box p {
  font-size: 12.5px;
  color: rgba(255,255,255,0.75);
  line-height: 1.85;
}
.story__image-wrap {
  flex: 1;
  display: flex;
  justify-content: center;
}
.story__image-placeholder {
  width: 100%;
  max-width: 380px;
  aspect-ratio: 4/3;
  background: rgba(255,255,255,0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255,255,255,0.5);
  font-size: 13px;
  border: 1px solid rgba(255,255,255,0.15);
}

/* ── 가격 철학 ── */
.philosophy {
  background: var(--color-bg-section);
  padding: 72px 40px;
  text-align: center;
}
.philosophy__inner {
  max-width: 700px;
  margin: 0 auto;
}
.philosophy__title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-main-dark);
  line-height: 1.5;
  margin-bottom: 20px;
  letter-spacing: -0.3px;
}
.philosophy__desc {
  font-size: 14px;
  color: var(--color-text-mid);
  line-height: 1.9;
}

/* ── 상품 섹션 ── */
.products {
  background: var(--color-white);
  padding: 72px 40px;
}
.products__inner {
  max-width: 1100px;
  margin: 0 auto;
}
.products__header {
  text-align: center;
  margin-bottom: 36px;
}
.products__title {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-main-dark);
  margin-bottom: 14px;
}
.products__item-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}
.products__chip {
  background: #E8F5F1;
  color: var(--color-main);
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
}
.products__card {
  background: var(--color-bg);
  border-radius: 12px;
  overflow: hidden;
  max-width: 520px;
  margin: 0 auto;
}
.products__image-wrap {
  width: 100%;
}
.products__image-placeholder {
  width: 100%;
  aspect-ratio: 4/3;
  background: #D5EDE8;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-mid);
  font-size: 13px;
}
.products__info {
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.products__month {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-main-dark);
}
.products__cta {
  font-size: 13px;
  color: var(--color-main);
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1.5px solid var(--color-main);
  padding-bottom: 2px;
}

/* ── 푸터 ── */
.footer {
  background: linear-gradient(180deg, #f0f9ff 0%, #e3f2fd 50%, #ffffff 100%);
  padding: 56px 40px 0;
  border-top: 1px solid rgba(79, 195, 247, 0.25);
}
.footer__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.08);
}
.footer__logo-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}
.footer__logo-circle {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4fc3f7 0%, #29b6f6 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-white);
  font-size: 12px;
  font-weight: 700;
}
.footer__brand {
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}
.footer__owner,
.footer__contact {
  font-size: 12px;
  color: #64748b;
  margin-top: 4px;
}
.footer__links {
  display: flex;
  gap: 20px;
  margin-bottom: 14px;
}
.footer__links a {
  font-size: 12px;
  color: #475569;
  text-decoration: none;
}
.footer__links a:hover {
  color: #0288d1;
}
.footer__biz p {
  font-size: 11px;
  color: #94a3b8;
  line-height: 1.8;
}
.footer__copy {
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px 0;
  font-size: 11px;
  color: #94a3b8;
  text-align: center;
}

/* ── 반응형 ── */
@media (max-width: 768px) {
  .nav__inner {
    padding: 0 20px;
    gap: 20px;
  }
  .nav__links {
    display: none;
  }
  .story__inner {
    flex-direction: column;
    padding: 40px 20px;
  }
  .story__title {
    font-size: 24px;
  }
  .philosophy,
  .products,
  .approve {
    padding: 48px 20px;
  }
  .footer__inner {
    flex-direction: column;
    padding: 32px 20px 32px;
  }
}
</style>

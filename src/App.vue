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
        <button class="nav__cta">구독신청</button>
      </div>
    </header>

    <!-- ③ 히어로 섹션 -->
    <section class="hero">
      <div class="hero__inner">
        <div class="hero__content">
          <p class="hero__label">회원 승인제 · 한정 수량</p>
          <h1 class="hero__title">
            30년 장인이<br>
            직접 손질한<br>
            <em>바다의 신선함</em>
          </h1>
          <p class="hero__sub">
            [바다를 담은 식탁] 사속인 직접 직료 빛으 안 내력 최신함을<br>
            산지에서 당신의 식탁까지 유통 마진 없이 전달합니다.
          </p>
          <button class="hero__btn">지금 구독하기</button>
        </div>
        <div class="hero__image-wrap">
          <div class="hero__image-placeholder">
            <span>제품 이미지</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ④ 승인 안내 섹션 -->
    <section class="approve">
      <div class="approve__inner">
        <blockquote class="approve__quote">
          "오직 승인된 회원에게만 허락된 바다의 신선함"
        </blockquote>
        <p class="approve__desc">[바다를 담은 식탁] 가입 최칙 승인 및 정기구독 편내</p>
        <a href="#" class="approve__link">지세혀 보기 →</a>
      </div>
    </section>

    <!-- ⑤ 장인 스토리 섹션 (다크) -->
    <section class="story">
      <div class="story__inner">
        <div class="story__content">
          <p class="story__tag">오직 손인휘</p>
          <h2 class="story__title">
            회원에게만 혀락된<br>바더의 신선함
          </h2>
          <p class="story__desc">
            [바다를 담은 식머] 지메리 직접 잠을 바든 횡기 규탁 편내
          </p>
          <a href="#" class="story__link">지세혀 보기</a>
          <div class="story__quote-box">
            <p>
              "30년 수식을 용마른 직북닌0가 없는 가임 쉽들 됩됩토 먹이며 쉽90에,
              쥐섬들 획닌없어도 직면에서 바다 마음엔 양됩을 시타님있거 지관니는 최각낭
              냉토대왕 넣은 이서 쉽은 하기 귀감은 쉽겠으 소작운 뭐쟁쪽 뿐알쟁."
            </p>
          </div>
        </div>
        <div class="story__image-wrap">
          <div class="story__image-placeholder">
            <span>장인 사진</span>
          </div>
        </div>
      </div>
    </section>

    <!-- ⑥ 가격 철학 섹션 -->
    <section class="philosophy">
      <div class="philosophy__inner">
        <h2 class="philosophy__title">
          유통 마진을 뺀 정직한 가격, 직접 가공하거 가능합니다
        </h2>
        <p class="philosophy__desc">
          "30년 수산을 장인의 지부심으로 매임 아침 넥쪽 콜라 손칩합니다.
          오직 회원빌돔들래핸 최싱의 산도를 악악눈두리는 [바다를 담은 닭은 식탁]입니다."
        </p>
      </div>
    </section>

    <!-- ⑦ 상품 섹션 -->
    <section class="products">
      <div class="products__inner">
        <div class="products__header">
          <h2 class="products__title">[회원 전용] 이달의 수산물 7종 세트</h2>
          <div class="products__item-list">
            <span
              v-for="(item, i) in productItems"
              :key="i"
              class="products__chip"
            >{{ item }}</span>
          </div>
        </div>
        <div class="products__card">
          <div class="products__image-wrap">
            <div class="products__image-placeholder">
              <span>제품 박스 이미지</span>
            </div>
          </div>
          <div class="products__info">
            <p class="products__month">2026년 3월 수산물 7종 세트</p>
            <a href="#" class="products__cta">바로 구독하기 →</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ⑧ 푸터 -->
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
import { ref } from 'vue'

const productItems = ref([
  '제주 은갈치',
  '완도 전복',
  '여수 돌게장',
  '남해 멍게',
  '통영 굴',
  '서해 꽃게',
  '동해 오징어',
])
</script>

<style scoped>
/* ── 공통 변수 ── */
.bada-wrap {
  --color-main: #2E4442;
  --color-main-light: #3B5855;
  --color-main-dark: #1C2E2C;
  --color-teal: #497C81;
  --color-accent: #7CD2DB;
  --color-bg: #F5F2EC;
  --color-bg-section: #EEEAE2;
  --color-text: #1A1A1A;
  --color-text-mid: #5A6A62;
  --color-white: #FFFFFF;

  font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif;
  color: var(--color-text);
  background: var(--color-white);
}

/* ── 상단 공지 바 ── */
.top-bar {
  background: var(--color-main);
  color: var(--color-accent);
  text-align: center;
  font-size: 13px;
  padding: 8px 16px;
  letter-spacing: 0.3px;
}
.top-bar__icon {
  margin-right: 6px;
}

/* ── 네비게이션 ── */
.nav {
  background: var(--color-white);
  border-bottom: 1px solid #E8E2D9;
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
  color: var(--color-main);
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
  color: #3A3A3A;
  text-decoration: none;
  transition: color 0.2s;
}
.nav__links a:hover {
  color: var(--color-main);
}
.nav__cta {
  background: var(--color-main);
  color: var(--color-white);
  border: none;
  border-radius: 4px;
  padding: 10px 22px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  white-space: nowrap;
}
.nav__cta:hover {
  background: var(--color-main-light);
}

/* ── 히어로 ── */
.hero {
  background: var(--color-bg);
  min-height: 480px;
  display: flex;
  align-items: center;
}
.hero__inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 60px 40px;
  display: flex;
  align-items: center;
  gap: 60px;
  width: 100%;
}
.hero__content {
  flex: 1;
}
.hero__label {
  display: inline-block;
  background: rgba(46, 68, 66, 0.12);
  color: var(--color-main);
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  margin-bottom: 18px;
  letter-spacing: 0.5px;
}
.hero__title {
  font-size: 42px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-main-dark);
  letter-spacing: -0.8px;
  margin-bottom: 16px;
}
.hero__title em {
  color: var(--color-teal);
  font-style: normal;
}
.hero__sub {
  font-size: 14px;
  color: var(--color-text-mid);
  line-height: 1.8;
  margin-bottom: 28px;
}
.hero__btn {
  background: var(--color-main);
  color: var(--color-white);
  border: none;
  border-radius: 4px;
  padding: 14px 28px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}
.hero__btn:hover {
  background: var(--color-main-light);
}
.hero__image-wrap {
  flex: 1;
  display: flex;
  justify-content: center;
}
.hero__image-placeholder {
  width: 100%;
  max-width: 460px;
  aspect-ratio: 4/3;
  background: #D5EDE8;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-mid);
  font-size: 13px;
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
  background: var(--color-main-dark);
  padding: 48px 40px 0;
}
.footer__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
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
  background: var(--color-teal);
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
  color: var(--color-white);
}
.footer__owner,
.footer__contact {
  font-size: 12px;
  color: rgba(255,255,255,0.45);
  margin-top: 4px;
}
.footer__links {
  display: flex;
  gap: 20px;
  margin-bottom: 14px;
}
.footer__links a {
  font-size: 12px;
  color: rgba(255,255,255,0.6);
  text-decoration: none;
}
.footer__links a:hover {
  color: var(--color-white);
}
.footer__biz p {
  font-size: 11px;
  color: rgba(255,255,255,0.35);
  line-height: 1.8;
}
.footer__copy {
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px 0;
  font-size: 11px;
  color: rgba(255,255,255,0.25);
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
  .hero__inner {
    flex-direction: column;
    padding: 40px 20px;
    gap: 36px;
  }
  .hero__title {
    font-size: 30px;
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

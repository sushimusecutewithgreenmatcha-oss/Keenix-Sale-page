<script setup lang="ts">
type Billing = 'semi' | 'annual'
const billing = ref<Billing>('semi')
const isAnnual = computed(() => billing.value === 'annual')

const plans = computed(() => [
  {
    id: 'starter',
    name: 'Starter',
    badge: 'แนะนำ',
    popular: false,
    priceMonthly: '900',
    priceAnnual: '720',
    period: '/เดือน',
    subline: isAnnual.value ? 'ยอดรวม ฿8,640 / ปี' : 'ซื้อขั้นต่ำ 1,000 OPD',
    cta: 'เลือกแพ็กเกจนี้',
    features: [
      'จำนวนผู้ใช้งาน (Admin) 2 บัญชี',
      'ใช้งาน 1 สาขา',
      'พื้นที่จัดเก็บข้อมูล 20 GB',
      'บันทึกข้อมูลลูกค้า 1,000 OPD',
      'รายงานมาตรฐาน',
      'ซัพพอร์ตผ่านอีเมล',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    badge: null,
    popular: false,
    priceMonthly: '1,990',
    priceAnnual: '1,592',
    period: '/เดือน',
    subline: isAnnual.value ? 'ยอดรวม ฿19,104 / ปี' : 'ซื้อขั้นต่ำ 6 เดือน · ยอดรวม ฿11,940',
    cta: 'เลือกแพ็กเกจนี้',
    features: [
      'จำนวนผู้ใช้งาน (Admin) 6 บัญชี',
      'ใช้งานหลายสาขา สูงสุด 3 สาขา',
      'พื้นที่จัดเก็บข้อมูล 100 GB',
      'บันทึกข้อมูลลูกค้า 5,000 OPD',
      'คอร์สและแพ็กเกจ',
      'ระบบกระเป๋าเงิน',
      'รายงานเชิงลึก',
      'ซัพพอร์ต LINE & อีเมล',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'ยอดนิยม',
    popular: true,
    priceMonthly: '2,990',
    priceAnnual: '2,392',
    period: '/เดือน',
    subline: isAnnual.value ? 'ยอดรวม ฿28,704 / ปี' : 'ซื้อขั้นต่ำ 6 เดือน · ยอดรวม ฿17,940',
    cta: 'เลือกแพ็กเกจนี้',
    features: [
      'จำนวนผู้ใช้งาน (Admin) ไม่จำกัดบัญชี',
      'ใช้งานหลายสาขา ไม่จำกัด สาขา',
      'พื้นที่จัดเก็บข้อมูล 200 GB',
      'บันทึกข้อมูลลูกค้า ไม่จำกัด OPD',
      'API Integration',
      'Custom Report',
      'Dedicated Account Manager',
      'ซัพพอร์ตตลอด 24/7',
    ],
  },
])

const displayPrice = (plan: ReturnType<typeof plans.value>[0]) =>
  isAnnual.value ? plan.priceAnnual : plan.priceMonthly
</script>

<template>
  <section id="pricing" class="section-py bg-white relative overflow-hidden">
    <!-- Ambient background -->
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,_#ecfeff,_transparent)] pointer-events-none" />
    <div class="absolute top-0 right-0 w-[700px] h-[500px] bg-brand-50/40 rounded-full blur-[120px] pointer-events-none -translate-y-1/4 translate-x-1/3" />

    <UContainer class="relative">
      <!-- Header -->
      <div class="text-center max-w-2xl mx-auto mb-14 reveal">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/70 text-brand-700 text-xs font-semibold mb-5">
          <UIcon name="i-heroicons-tag-20-solid" class="w-3.5 h-3.5" />
          ราคา
        </div>
        <h2 class="font-display text-3xl md:text-4xl lg:text-[48px] font-black text-slate-900 tracking-tight leading-snug mb-4">
          เลือกแพ็กเกจที่เหมาะ<span class="block mt-3 pb-3 text-gradient" style="line-height:1.4">กับคลินิกของคุณ</span>
        </h2>
        <p class="text-base md:text-lg text-slate-500 leading-relaxed">
          เลือกแบบใช้งานระยะสั้น 6 เดือน หรือเลือกความคุ้มค่าแบบรายปี<br class="hidden md:block">
          เพื่อรับส่วนลดสูงสุด 20%
        </p>
      </div>

      <!-- Billing toggle -->
      <div class="flex justify-center mb-10 reveal">
        <div class="inline-flex items-center gap-0.5 bg-slate-100 rounded-full p-1 border border-slate-200/70 shadow-inner">
          <button
            class="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
            :class="!isAnnual
              ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80'
              : 'text-slate-500 hover:text-slate-700'"
            @click="billing = 'semi'"
          >
            6 เดือน
          </button>
          <button
            class="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center gap-2"
            :class="isAnnual
              ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80'
              : 'text-slate-500 hover:text-slate-700'"
            @click="billing = 'annual'"
          >
            รายปี
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold"
              :class="isAnnual ? 'bg-emerald-500 text-white' : 'bg-emerald-100 text-emerald-700'"
            >
              ประหยัดสูงสุด 20%
            </span>
          </button>
        </div>
      </div>

      <!-- Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
        <div
          v-for="(plan, i) in plans"
          :key="plan.id"
          class="relative flex flex-col rounded-2xl transition-all duration-300 reveal"
          :class="[
            `reveal-delay-${i + 1}`,
            plan.popular
              ? 'scale-[1.03] md:-my-2 animate-border-glow'
              : 'bg-white border border-slate-200 hover:border-brand-200 hover:shadow-card-hover shadow-card cursor-default',
          ]"
        >
          <!-- Pro card background -->
          <template v-if="plan.popular">
            <div class="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-800 via-brand-600 to-brand-500 shadow-[0_24px_48px_-8px_rgb(8_145_178/0.35)]" />
            <div class="absolute inset-0 rounded-2xl overflow-hidden">
              <div class="absolute -top-16 -right-16 w-56 h-56 bg-white/5 rounded-full blur-md" />
              <div class="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-md" />
            </div>
          </template>

          <!-- Badge -->
          <div
            v-if="plan.badge"
            class="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold shadow whitespace-nowrap z-10 flex items-center gap-1"
            :class="plan.popular
              ? 'bg-amber-400 text-amber-900'
              : 'bg-brand-100 text-brand-700 border border-brand-200'"
          >
            <span v-if="plan.popular">⭐</span>
            {{ plan.badge }}
          </div>

          <!-- Card content -->
          <div class="relative z-10 flex flex-col flex-1 p-7">
            <!-- Plan name -->
            <h3
              class="text-xl font-extrabold mb-5 tracking-tight"
              :class="plan.popular ? 'text-white' : 'text-slate-900'"
            >
              {{ plan.name }}
            </h3>

            <!-- Price -->
            <div class="mb-1">
              <div class="flex items-baseline gap-1">
                <span class="text-base font-semibold" :class="plan.popular ? 'text-brand-200' : 'text-slate-400'">฿</span>
                <Transition name="price" mode="out-in">
                  <span
                    :key="displayPrice(plan)"
                    class="text-[42px] font-black tracking-tight tabular-nums leading-none"
                    :class="plan.popular ? 'text-white' : 'text-slate-900'"
                  >
                    {{ displayPrice(plan) }}
                  </span>
                </Transition>
                <span class="text-sm font-medium" :class="plan.popular ? 'text-brand-200' : 'text-slate-500'">{{ plan.period }}</span>
              </div>
            </div>

            <!-- Subline -->
            <Transition name="fade" mode="out-in">
              <p
                :key="plan.subline"
                class="text-[11px] font-medium mb-6"
                :class="plan.popular ? 'text-brand-200' : 'text-slate-400'"
              >
                {{ plan.subline }}
              </p>
            </Transition>

            <!-- CTA -->
            <UButton
              :label="plan.cta"
              block
              size="md"
              class="mb-6 font-semibold rounded-xl"
              :variant="plan.popular ? 'solid' : 'outline'"
              :color="plan.popular ? 'white' : 'primary'"
              :class="plan.popular ? 'text-brand-700 hover:bg-brand-50' : ''"
            />

            <!-- Divider -->
            <div class="border-t mb-5" :class="plan.popular ? 'border-white/15' : 'border-slate-100'" />

            <!-- Features list -->
            <ul class="space-y-3 flex-1">
              <li
                v-for="feat in plan.features"
                :key="feat"
                class="flex items-start gap-2.5 text-sm leading-snug"
                :class="plan.popular ? 'text-brand-50' : 'text-slate-600'"
              >
                <span
                  class="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                  :class="plan.popular ? 'bg-white/15 text-white' : 'bg-brand-50 text-brand-600'"
                >
                  <UIcon name="i-heroicons-check-20-solid" class="w-2.5 h-2.5" />
                </span>
                {{ feat }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Bottom link -->
      <div class="mt-10 text-center reveal">
        <a
          href="#"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors group"
        >
          ราคาเต็มและเปรียบเทียบฟีเจอร์
          <UIcon name="i-heroicons-arrow-right-20-solid" class="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </UContainer>
  </section>
</template>

<style scoped>
.price-enter-active, .price-leave-active { transition: all 0.18s ease; }
.price-enter-from { opacity: 0; transform: translateY(-5px); }
.price-leave-to   { opacity: 0; transform: translateY(5px); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.18s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>

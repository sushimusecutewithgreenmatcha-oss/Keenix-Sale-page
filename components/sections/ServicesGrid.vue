<script setup lang="ts">
const features = [
  {
    icon: 'i-heroicons-sparkles-20-solid',
    title: 'คอร์สและบริการ',
    description: 'จัดการคอร์สความงาม แพ็กเกจบริการ และรายการราคาครบครัน พร้อมระบบแลกใช้คะแนนและติดตามการใช้งานของลูกค้าแต่ละราย',
    iconGradient: 'from-cyan-400 to-brand-600',
    topBg: 'from-cyan-50 to-sky-100',
  },
  {
    icon: 'i-heroicons-calendar-days-20-solid',
    title: 'การนัดหมาย',
    description: 'ปฏิทินนัดหมาย Drag & Drop รายวัน/สัปดาห์/เดือน แจ้งเตือนอัตโนมัติผ่าน LINE และรองรับการจองออนไลน์ตลอด 24 ชั่วโมง',
    iconGradient: 'from-sky-400 to-blue-600',
    topBg: 'from-sky-50 to-blue-100',
  },
  {
    icon: 'i-heroicons-banknotes-20-solid',
    title: 'การเงิน & บันทึกรายรับ',
    description: 'บันทึกรายรับ-รายจ่าย ออกใบเสร็จอิเล็กทรอนิกส์ รองรับ QR Code บัตรเครดิต และเงินสด ครบทุก Payment Method',
    iconGradient: 'from-emerald-400 to-green-600',
    topBg: 'from-emerald-50 to-green-100',
  },
  {
    icon: 'i-heroicons-user-circle-20-solid',
    title: 'ข้อมูลลูกค้า',
    description: 'Electronic Medical Record ครบวงจร บันทึกประวัติการรักษา ยา อาการ และเอกสารดิจิทัล เข้าถึงได้ทุกที่ทุกเวลา',
    iconGradient: 'from-teal-400 to-mint-600',
    topBg: 'from-teal-50 to-mint-100',
  },
  {
    icon: 'i-heroicons-wallet-20-solid',
    title: 'Wallet',
    description: 'ระบบกระเป๋าเงินดิจิทัล สะสมเครดิต ชำระด้วยยอดคงเหลือ เพิ่ม Loyalty ลูกค้าประจำ ลดขั้นตอนการชำระเงิน',
    iconGradient: 'from-blue-400 to-cyan-600',
    topBg: 'from-blue-50 to-cyan-100',
  },
  {
    icon: 'i-heroicons-archive-box-20-solid',
    title: 'สต๊อกสินค้า',
    description: 'ติดตามสินค้าคงคลัง Real-time แจ้งเตือนเมื่อสินค้าใกล้หมด รองรับหลายสาขาในระบบเดียว ลดปัญหาสินค้าขาดมือ',
    iconGradient: 'from-amber-400 to-orange-500',
    topBg: 'from-amber-50 to-orange-100',
  },
  {
    icon: 'i-heroicons-currency-dollar-20-solid',
    title: 'ค่าตอบแทนทีมงาน',
    description: 'คำนวณค่าคอมมิชชั่นและค่าตอบแทนตาม KPI อัตโนมัติ รองรับหลายสูตรคำนวณ สรุปยอดทุกสิ้นเดือนแม่นยำ 100%',
    iconGradient: 'from-teal-400 to-sky-600',
    topBg: 'from-teal-50 to-sky-100',
  },
  {
    icon: 'i-heroicons-chart-bar-square-20-solid',
    title: 'รายงานธุรกิจ',
    description: 'Dashboard วิเคราะห์รายได้ ยอดขาย ประสิทธิภาพทีมงาน และแนวโน้มธุรกิจ มองเห็นภาพรวมคลินิกแบบ Real-time',
    iconGradient: 'from-brand-400 to-cyan-600',
    topBg: 'from-brand-50 to-cyan-100',
  },
]
</script>

<template>
  <section id="services" class="section-py bg-slate-50 relative overflow-hidden">
    <!-- Subtle grid backdrop -->
    <div class="absolute inset-0 bg-grid-brand opacity-[0.35] pointer-events-none" />
    <!-- Top & bottom dividers -->
    <div class="absolute top-0 inset-x-0 h-px section-divider" />
    <div class="absolute bottom-0 inset-x-0 h-px section-divider" />

    <UContainer class="relative">

      <!-- ── Section header ────────────────────────────────────── -->
      <div class="text-center max-w-2xl mx-auto mb-16 reveal">
        <!-- Label pill -->
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-100 border border-brand-200/80 text-brand-700 text-xs font-semibold tracking-wide mb-6">
          <UIcon name="i-heroicons-squares-2x2-20-solid" class="w-3.5 h-3.5" />
          ฟีเจอร์หลัก
        </div>

        <h2 class="font-display font-black text-slate-900 tracking-tight leading-tight text-3xl md:text-4xl lg:text-[2.625rem]">
          8 ฟีเจอร์สำคัญ
          <span class="text-gradient mt-3 block">เครื่องมือที่คลินิกใช้จริงทุกวัน</span>
        </h2>
      </div>

      <!-- ── 4-column feature grid ──────────────────────────────── -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
        <div
          v-for="(feature, i) in features"
          :key="feature.title"
          class="group flex flex-col bg-white rounded-2xl border border-slate-100/80 shadow-card
                 hover:shadow-card-hover hover:-translate-y-2 hover:scale-[1.015] hover:border-brand-100
                 transition-all duration-300 ease-smooth overflow-hidden reveal cursor-default transform-gpu"
          :class="`reveal-delay-${(i % 4) + 1}`"
        >

          <!-- Top image area -->
          <div
            class="relative h-40 flex items-center justify-center overflow-hidden bg-gradient-to-br shrink-0"
            :class="feature.topBg"
          >
            <!-- Dot texture -->
            <div
              class="absolute inset-0 opacity-25"
              style="background-image: radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px); background-size: 14px 14px;"
            />
            <!-- Decorative accent circles -->
            <div class="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-white/50" />
            <div class="absolute -bottom-8 -left-8 w-20 h-20 rounded-full bg-white/40" />
            <!-- Soft radial glow -->
            <div class="absolute w-24 h-24 rounded-full bg-white/60 blur-2xl" />

            <!-- Icon pill -->
            <div
              class="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br flex items-center justify-center
                     shadow-md transition-all duration-300
                     group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-lg"
              :class="feature.iconGradient"
            >
              <UIcon :name="feature.icon" class="w-8 h-8 text-white drop-shadow-sm" />
            </div>
          </div>

          <!-- Card body -->
          <div class="flex flex-col flex-1 p-6">
            <h3 class="font-display text-[15px] font-bold text-slate-900 mb-2.5 leading-snug">
              {{ feature.title }}
            </h3>
            <p class="text-xs text-slate-500 leading-relaxed flex-1">
              {{ feature.description }}
            </p>

            <!-- Per-card CTA -->
            <div class="mt-5 pt-4 border-t border-slate-100">
              <button
                class="group/cta inline-flex items-center gap-1.5 text-xs font-semibold
                       text-brand-600 hover:text-brand-700 transition-colors duration-200"
              >
                <span>ดูรายละเอียด</span>
                <UIcon
                  name="i-heroicons-arrow-right-20-solid"
                  class="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ── Bottom CTA ─────────────────────────────────────────── -->
      <div class="text-center reveal">
        <UButton
          color="primary"
          variant="solid"
          label="ดูฟีเจอร์ทั้งหมด"
          icon="i-heroicons-arrow-right-20-solid"
          trailing
          size="lg"
          class="font-semibold rounded-full px-9 shadow-md"
        />
      </div>

    </UContainer>
  </section>
</template>

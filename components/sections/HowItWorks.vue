<script setup lang="ts">
const steps = [
  {
    step: '01',
    icon: 'i-heroicons-user-plus-20-solid',
    title: 'รับคนไข้',
    description: 'ลงทะเบียนคนไข้ใหม่หรือค้นหาประวัติเดิมในไม่กี่วินาที บันทึกข้อมูลและอาการเบื้องต้นได้ทันที',
    bg: 'bg-sky-500',
    glow: 'shadow-sky-200',
    badge: 'เริ่มต้น',
    badgeColor: 'sky',
  },
  {
    step: '02',
    icon: 'i-heroicons-beaker-20-solid',
    title: 'ให้บริการ',
    description: 'บันทึกการรักษา ผลิตภัณฑ์ที่ใช้ และตัดคอร์สอัตโนมัติ พร้อมบันทึก Before/After',
    bg: 'bg-blue-500',
    glow: 'shadow-blue-200',
    badge: 'รักษา',
    badgeColor: 'blue' as const,
  },
  {
    step: '03',
    icon: 'i-heroicons-credit-card-20-solid',
    title: 'รับชำระเงิน',
    description: 'เลือกช่องทางชำระเงิน ออกใบเสร็จอิเล็กทรอนิกส์ และบันทึกรายรับโดยอัตโนมัติ',
    bg: 'bg-emerald-500',
    glow: 'shadow-emerald-200',
    badge: 'ชำระ',
    badgeColor: 'emerald' as const,
  },
  {
    step: '04',
    icon: 'i-heroicons-chart-bar-20-solid',
    title: 'ดูรายงาน',
    description: 'วิเคราะห์ธุรกิจด้วย Dashboard แบบ Real-time รายรับ ประสิทธิภาพพนักงาน และแนวโน้มการเติบโต',
    bg: 'bg-amber-500',
    glow: 'shadow-amber-200',
    badge: 'วิเคราะห์',
    badgeColor: 'yellow' as const,
  },
]
</script>

<template>
  <section id="how-it-works" class="section-py bg-white">
    <UContainer>
      <!-- Section header -->
      <div class="text-center max-w-2xl mx-auto mb-16 reveal">
        <UBadge color="primary" variant="soft" label="วิธีการทำงาน" class="mb-4" />
        <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
          ใช้งานง่าย ใน
          <span class="text-gradient">4 ขั้นตอน</span>
        </h2>
        <p class="text-lg text-slate-500 leading-relaxed">
          ออกแบบมาให้ทีมคลินิกใช้งานได้ทันที ไม่ต้องผ่านการฝึกอบรมนาน
        </p>
      </div>

      <!-- Steps grid -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
        <!-- Connector (desktop) -->
        <div class="hidden md:block absolute top-[2.25rem] left-[12.5%] right-[12.5%] h-px">
          <div class="w-full h-full bg-gradient-to-r from-sky-200 via-blue-200 via-emerald-200 to-amber-200 opacity-70" />
        </div>

        <div
          v-for="(step, i) in steps"
          :key="step.step"
          class="flex flex-col items-center text-center reveal"
          :class="`reveal-delay-${i + 1}`"
        >
          <!-- Step icon circle -->
          <div class="relative mb-6 z-10">
            <div
              class="w-[72px] h-[72px] rounded-2xl flex items-center justify-center shadow-lg"
              :class="[step.bg, step.glow]"
            >
              <UIcon :name="step.icon" class="w-8 h-8 text-white" />
            </div>
            <!-- Step number badge -->
            <div class="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shadow-sm">
              <span class="text-[10px] font-extrabold text-slate-600">{{ step.step }}</span>
            </div>
          </div>

          <!-- Step badge -->
          <UBadge :label="step.badge" color="gray" variant="soft" size="xs" class="mb-3 font-medium" />

          <!-- Content -->
          <h3 class="text-base font-bold text-slate-900 mb-2">{{ step.title }}</h3>
          <p class="text-sm text-slate-500 leading-relaxed max-w-[210px]">{{ step.description }}</p>
        </div>
      </div>

      <!-- Demo CTA card -->
      <div class="mt-16 reveal">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-br from-slate-50 to-sky-50/40 rounded-2xl p-7 border border-slate-200">
          <div class="text-center md:text-left">
            <p class="text-lg font-bold text-slate-900 mb-1">พร้อมเห็นระบบจริง?</p>
            <p class="text-slate-500 text-sm">ทีมงานของเราพร้อมสาธิตให้คุณดูแบบ Live ผ่าน Video Call ฟรี ไม่มีข้อผูกมัด</p>
          </div>
          <div class="flex flex-col sm:flex-row gap-3 shrink-0">
            <UButton
              size="md"
              color="primary"
              label="นัดสาธิตฟรี"
              icon="i-heroicons-video-camera-20-solid"
              class="font-semibold shadow-sm"
            />
            <UButton
              size="md"
              variant="ghost"
              color="gray"
              label="ดูวิดีโอตัวอย่าง"
              icon="i-heroicons-play-circle-20-solid"
              class="font-medium text-slate-700"
            />
          </div>
        </div>
      </div>
    </UContainer>
  </section>
</template>

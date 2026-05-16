<script setup lang="ts">
const faqs = [
  {
    num: '01',
    q: 'Keenix คืออะไร?',
    a: 'ระบบบริหารคลินิกความงามครบวงจร ครอบคลุมตั้งแต่จองคิว บันทึกผลการรักษา ไปจนถึงรายงานธุรกิจ',
    icon: 'i-heroicons-sparkles-20-solid',
  },
  {
    num: '02',
    q: 'เหมาะกับใคร?',
    a: 'รองรับคลินิกเดี่ยวและหลายสาขา ไม่ว่าจะเปิดใหม่หรือขยายกิจการ Keenix ปรับได้ทุกขนาด',
    icon: 'i-heroicons-user-group-20-solid',
  },
  {
    num: '03',
    q: 'ต้องติดตั้งไหม?',
    a: 'ไม่ต้องติดตั้งอะไรเลย ใช้งานผ่าน Web Browser และ Cloud พร้อมใช้ทันทีบนทุกอุปกรณ์',
    icon: 'i-heroicons-cloud-20-solid',
  },
]
</script>

<template>
  <section id="faq" class="section-py bg-white relative overflow-hidden">
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div class="absolute -top-32 right-0 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-brand-50/60 to-sky-50/30 blur-3xl" />
      <div class="absolute bottom-0 -left-32 w-[500px] h-[500px] rounded-full bg-brand-50/30 blur-3xl" />
    </div>

    <UContainer class="relative">
      <div class="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start">

        <!-- LEFT -->
        <div class="lg:sticky lg:top-32 reveal">
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-200/60 text-brand-700 text-xs font-bold tracking-wide mb-7">
            <UIcon name="i-heroicons-question-mark-circle-20-solid" class="w-3.5 h-3.5" />
            คำถามที่พบบ่อย
          </div>

          <!-- Heading -->
          <h2 class="font-display text-4xl md:text-5xl lg:text-[3.25rem] font-black text-slate-900 tracking-tight mb-5">
            <span class="block leading-normal">ตอบทุกข้อสงสัย</span>
            <span class="block leading-normal mt-3 text-gradient">ก่อนตัดสินใจ</span>
          </h2>

          <!-- Description -->
          <p class="text-slate-500 text-lg leading-relaxed mb-9 max-w-xs">
            รวมคำถามก่อนใช้งาน Keenix
          </p>

          <!-- CTA -->
          <UButton
            color="primary"
            variant="solid"
            size="lg"
            class="font-bold rounded-full px-8 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-px transition-all duration-200"
          >
            ดูทั้งหมด&nbsp;&nbsp;→
          </UButton>

          <!-- Support hint -->
          <div class="mt-8 pt-6 border-t border-slate-100">
            <p class="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">ยังมีข้อสงสัย?</p>
            <div class="flex items-center gap-3">
              <UButton variant="ghost" color="primary" size="xs" icon="i-heroicons-chat-bubble-left-ellipsis-20-solid" class="rounded-full font-semibold">
                ติดต่อซัพพอร์ต
              </UButton>
              <span class="text-slate-200 text-sm">|</span>
              <UButton variant="ghost" color="primary" size="xs" icon="i-heroicons-device-phone-mobile-20-solid" class="rounded-full font-semibold">
                LINE OA
              </UButton>
            </div>
          </div>
        </div>

        <!-- RIGHT: FAQ Cards -->
        <div class="flex flex-col gap-4">
          <div
            v-for="(faq, i) in faqs"
            :key="i"
            class="group relative rounded-2xl bg-white border border-slate-100/80 p-7 shadow-[0_2px_16px_-2px_rgb(0_0_0/0.07)] hover:shadow-[0_8px_40px_-4px_rgb(8_145_178/0.15)] hover:border-brand-200 hover:-translate-y-1 transition-all duration-300 reveal transform-gpu"
            :class="`reveal-delay-${i + 1}`"
          >
            <!-- Accent strip on hover -->
            <div class="absolute left-0 inset-y-0 w-[3px] bg-gradient-to-b from-brand-400 to-brand-600 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div class="flex items-start gap-5">
              <!-- Number + Icon -->
              <div class="shrink-0 flex flex-col items-center gap-2">
                <div class="w-11 h-11 rounded-xl bg-brand-50 border border-brand-100/80 flex items-center justify-center group-hover:bg-brand-100 group-hover:border-brand-200 transition-all duration-200">
                  <UIcon :name="faq.icon" class="w-5 h-5 text-brand-600" />
                </div>
                <span class="text-[10px] font-black text-slate-300 tracking-widest group-hover:text-brand-300 transition-colors duration-200">
                  {{ faq.num }}
                </span>
              </div>

              <!-- Content -->
              <div class="flex-1 min-w-0 pt-1">
                <h3 class="text-base font-bold text-slate-900 mb-2.5 leading-snug group-hover:text-brand-700 transition-colors duration-200">
                  {{ faq.q }}
                </h3>
                <p class="text-sm text-slate-500 leading-relaxed">
                  {{ faq.a }}
                </p>
              </div>
            </div>
          </div>

          <!-- Contact card -->
          <div class="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 px-7 py-5 flex items-center justify-between gap-4 reveal reveal-delay-4">
            <div>
              <p class="text-sm font-semibold text-slate-700">ยังมีคำถามอื่น?</p>
              <p class="text-xs text-slate-400 mt-0.5">ทีมงานตอบภายใน 30 นาที ทุกวันทำการ</p>
            </div>
            <UButton
              color="primary"
              variant="outline"
              size="sm"
              label="ติดต่อเรา"
              trailing-icon="i-heroicons-arrow-right-20-solid"
              class="font-semibold rounded-full shrink-0"
            />
          </div>
        </div>

      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
const featured = {
  quote: 'Keenix เปลี่ยนวิธีที่คลินิกเราบริหารงานไปโดยสิ้นเชิง จากที่ต้องจัดการนัดหมายด้วยมือ ตอนนี้ทุกอย่างอัตโนมัติ ทีมงานประหยัดเวลาได้กว่า 3 ชั่วโมงต่อวัน',
  name: 'แพทย์หญิงสมศรี วงศ์สุขุมาล',
  role: 'แพทย์ผู้อำนวยการ · Glow Clinic สุขุมวิท 39',
  avatar: 'ส',
  gradient: 'from-rose-400 to-rose-600',
  badge: 'คลินิกความงาม',
  badgeBg: 'bg-rose-100 text-rose-700',
  stats: [
    { v: '-40%', l: 'No-show Rate' },
    { v: '+35%', l: 'รายได้เพิ่ม' },
    { v: '3h', l: 'ประหยัดต่อวัน' },
  ],
}

const testimonials = [
  {
    quote: 'รายงานการเงินละเอียดมาก เห็นรายรับ-รายจ่ายชัดเจน ประหยัดเวลาทำบัญชีได้หลายชั่วโมงต่อเดือน เปิดดูบน iPad ตอนเช้าก็รู้สถานะธุรกิจทันที',
    name: 'คุณวิภา ทรัพย์เจริญ',
    role: 'เจ้าของคลินิก',
    clinic: 'ทันตกรรมวิภา ราษฎร์บูรณะ',
    avatar: 'ว',
    gradient: 'from-brand-400 to-brand-600',
    badge: 'คลินิกทันตกรรม',
    badgeBg: 'bg-brand-100 text-brand-700',
    rating: 5,
    stat: { v: '+35%', l: 'รายรับเพิ่ม' },
  },
  {
    quote: 'ระบบสต็อกสินค้าดีมาก ติดตามได้แบบ Real-time ทุกสาขา ไม่มีปัญหาสินค้าหายหรือหมดโดยไม่รู้ตัวอีกต่อไป คุ้มค่าการลงทุนมากครับ',
    name: 'คุณธนา พรเจริญพันธุ์',
    role: 'ผู้จัดการสาขา',
    clinic: 'Pet Care Hospital บางนา',
    avatar: 'ธ',
    gradient: 'from-amber-400 to-orange-500',
    badge: 'คลินิกสัตวแพทย์',
    badgeBg: 'bg-amber-100 text-amber-700',
    rating: 5,
    stat: { v: '100%', l: 'สต็อกแม่นยำ' },
  },
  {
    quote: 'ใช้งานง่าย ไม่ต้องฝึกอบรมนาน พนักงานใหม่เรียนรู้ได้ภายใน 1 วัน ทีม Support ตอบเร็วและแก้ปัญหาได้ดีมาก ประทับใจมากครับ',
    name: 'คุณปิยะ รัตนวงศ์',
    role: 'เจ้าของกิจการ',
    clinic: 'Bright Smile Clinic เชียงใหม่',
    avatar: 'ป',
    gradient: 'from-mint-400 to-teal-500',
    badge: 'คลินิกทั่วไป',
    badgeBg: 'bg-mint-100 text-mint-700',
    rating: 5,
    stat: { v: '1 วัน', l: 'เรียนรู้ใช้งาน' },
  },
]
</script>

<template>
  <section class="section-py bg-slate-50/70 relative overflow-hidden">
    <div class="absolute inset-0 bg-dot-brand opacity-20 pointer-events-none" />
    <div class="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-brand-100/30 rounded-full blur-3xl pointer-events-none" />

    <UContainer class="relative">
      <!-- Header -->
      <div class="text-center max-w-2xl mx-auto mb-16 reveal">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-amber-200/80 text-amber-700 text-xs font-semibold mb-5 shadow-sm">
          <UIcon name="i-heroicons-star-20-solid" class="w-3.5 h-3.5 text-amber-500" />
          รีวิวจากผู้ใช้จริง
        </div>
        <h2 class="font-display text-3xl md:text-4xl lg:text-[52px] font-black text-slate-900 tracking-tight leading-tight mb-4">
          คลินิกชั้นนำทั่วไทย<br>
          <span class="text-gradient">ไว้วางใจ Keenix</span>
        </h2>
        <p class="text-lg text-slate-500 leading-relaxed">
          ฟังความคิดเห็นจากผู้บริหารและทีมงานคลินิกที่ใช้งานจริงทุกวัน
        </p>
      </div>

      <!-- Featured testimonial -->
      <div class="bento-card bg-white rounded-3xl p-8 md:p-10 border border-slate-100 shadow-card mb-5 reveal overflow-hidden relative">
        <!-- Decorative quote mark -->
        <div class="absolute top-6 right-8 text-[120px] leading-none text-brand-100 font-serif select-none pointer-events-none">"</div>

        <div class="relative z-10 grid md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <!-- Stars -->
            <div class="flex items-center gap-0.5 mb-5">
              <UIcon v-for="n in 5" :key="n" name="i-heroicons-star-20-solid" class="w-4.5 h-4.5 text-amber-400" />
              <span class="ml-2 text-xs font-semibold text-slate-500">5.0</span>
            </div>

            <!-- Quote -->
            <blockquote class="font-display text-xl md:text-2xl font-bold text-slate-800 leading-snug mb-7 italic">
              "{{ featured.quote }}"
            </blockquote>

            <!-- Author -->
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white font-black text-lg shadow-lg shrink-0" :class="featured.gradient">
                {{ featured.avatar }}
              </div>
              <div>
                <p class="font-semibold text-slate-900">{{ featured.name }}</p>
                <p class="text-xs text-slate-400">{{ featured.role }}</p>
              </div>
              <span class="ml-2 text-xs font-semibold px-2.5 py-1 rounded-full" :class="featured.badgeBg">{{ featured.badge }}</span>
              <UIcon name="i-heroicons-check-badge-20-solid" class="w-5 h-5 text-brand-500 ml-1" />
            </div>
          </div>

          <!-- Stats column -->
          <div class="flex md:flex-col gap-3 flex-wrap">
            <div
              v-for="s in featured.stats"
              :key="s.l"
              class="bg-slate-50 rounded-2xl px-5 py-4 border border-slate-100 text-center min-w-[90px]"
            >
              <p class="font-display text-2xl font-black text-slate-900 leading-none">{{ s.v }}</p>
              <p class="text-[11px] text-slate-400 mt-1 font-medium">{{ s.l }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Three testimonial cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        <div
          v-for="(t, i) in testimonials"
          :key="t.name"
          class="group bento-card bg-white rounded-3xl p-7 border border-slate-100 shadow-card flex flex-col cursor-default reveal overflow-hidden"
          :class="`reveal-delay-${i + 1}`"
        >
          <!-- Quote icon -->
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center mb-5 shrink-0 transition-transform duration-300 group-hover:scale-110" :class="t.gradient">
            <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179Zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179Z"/>
            </svg>
          </div>

          <!-- Stars + badge -->
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-0.5">
              <UIcon v-for="n in t.rating" :key="n" name="i-heroicons-star-20-solid" class="w-3.5 h-3.5 text-amber-400" />
            </div>
            <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full" :class="t.badgeBg">{{ t.badge }}</span>
          </div>

          <!-- Quote -->
          <blockquote class="text-sm text-slate-600 leading-relaxed flex-1 mb-5 italic">"{{ t.quote }}"</blockquote>

          <!-- Stat highlight -->
          <div class="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 mb-5">
            <span class="font-display text-2xl font-black text-slate-900">{{ t.stat.v }}</span>
            <span class="text-xs text-slate-500">{{ t.stat.l }}</span>
          </div>

          <!-- Author -->
          <div class="flex items-center gap-3 pt-5 border-t border-slate-100">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white text-sm font-bold shrink-0" :class="t.gradient">
              {{ t.avatar }}
            </div>
            <div class="min-w-0">
              <p class="text-sm font-semibold text-slate-900 truncate">{{ t.name }}</p>
              <p class="text-xs text-slate-400 truncate">{{ t.role }} · {{ t.clinic }}</p>
            </div>
            <UIcon name="i-heroicons-check-badge-20-solid" class="w-5 h-5 text-brand-500 shrink-0 ml-auto" />
          </div>
        </div>
      </div>

      <!-- Trust row -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-6 reveal">
        <div class="flex items-center gap-3">
          <div class="flex -space-x-2.5">
            <div v-for="(g, i) in ['from-brand-400 to-brand-600','from-mint-400 to-mint-600','from-rose-400 to-rose-600','from-amber-400 to-amber-600']" :key="i"
              class="w-8 h-8 rounded-full ring-2 ring-white bg-gradient-to-br" :class="g" />
          </div>
          <p class="text-sm text-slate-600"><span class="font-bold text-slate-900">500+</span> คลินิกทั่วประเทศ</p>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
          <span class="flex items-center gap-1.5">
            <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-sage-500" />
            ทดลองฟรี 30 วัน
          </span>
          <span class="flex items-center gap-1.5">
            <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-sage-500" />
            ไม่ต้องใส่บัตรเครดิต
          </span>
          <span class="flex items-center gap-1.5">
            <UIcon name="i-heroicons-check-circle-20-solid" class="w-4 h-4 text-sage-500" />
            ยกเลิกได้ทุกเวลา
          </span>
        </div>
      </div>
    </UContainer>
  </section>
</template>

<script setup lang="ts">
const featured = {
  category: 'คลินิกดิจิทัล',
  categoryBg: 'bg-brand-100 text-brand-700',
  title: '5 เหตุผลที่คลินิกควรเปลี่ยนมาใช้ระบบดิจิทัลในปี 2025',
  excerpt: 'โลกการแพทย์เปลี่ยนแปลงเร็วมาก คลินิกที่ยังใช้กระดาษและสมุดบันทึก เสี่ยงที่จะตกยุคและสูญเสียคนไข้ให้กับคู่แข่งที่ทันสมัยกว่า มาดูกันว่าระบบดิจิทัลช่วยคลินิกของคุณได้อย่างไรบ้าง',
  date: '8 พ.ค. 2568',
  readTime: '5 นาที',
  gradient: 'from-brand-600 via-brand-500 to-cyan-500',
  tag: 'บทความยอดนิยม',
  tagBg: 'bg-amber-100 text-amber-700',
}

const insights = [
  {
    category: 'เทรนด์สุขภาพ',
    categoryBg: 'bg-mint-100 text-mint-700',
    title: 'เทรนด์การบริหารคลินิกที่ต้องรู้ในปี 2025',
    excerpt: 'AI, Telemedicine และ Patient Experience กำลังเปลี่ยนแปลงวงการสุขภาพอย่างรวดเร็ว',
    date: '3 พ.ค. 2568',
    readTime: '7 นาที',
    gradient: 'from-mint-500 to-teal-600',
    tag: 'Trending',
    tagBg: 'bg-rose-100 text-rose-700',
  },
  {
    category: 'เพิ่มรายได้',
    categoryBg: 'bg-sage-100 text-sage-700',
    title: 'วิธีเพิ่มรายได้คลินิกด้วยระบบนัดหมายออนไลน์',
    excerpt: 'ระบบนัดหมายออนไลน์ไม่ใช่แค่ความสะดวก แต่เป็นเครื่องมือที่ช่วยเพิ่มรายได้ได้จริง',
    date: '28 เม.ย. 2568',
    readTime: '6 นาที',
    gradient: 'from-sage-500 to-green-600',
    tag: 'Case Study',
    tagBg: 'bg-blue-100 text-blue-700',
  },
  {
    category: 'ความปลอดภัย',
    categoryBg: 'bg-blue-100 text-blue-700',
    title: 'PDPA สำหรับคลินิก: ทุกอย่างที่ต้องรู้ในปี 2025',
    excerpt: 'ข้อมูลผู้ป่วยเป็นข้อมูลอ่อนไหว คลินิกต้องปฏิบัติตาม PDPA อย่างถูกต้องเพื่อหลีกเลี่ยงบทลงโทษ',
    date: '20 เม.ย. 2568',
    readTime: '8 นาที',
    gradient: 'from-blue-500 to-cyan-600',
    tag: 'Must Read',
    tagBg: 'bg-brand-100 text-brand-700',
  },
]
</script>

<template>
  <section class="section-py bg-white relative overflow-hidden">
    <div class="absolute bottom-0 left-0 w-[700px] h-[500px] bg-mint-50/40 rounded-full blur-3xl pointer-events-none translate-y-1/4 -translate-x-1/4" />
    <div class="absolute top-0 right-0 w-[500px] h-[400px] bg-brand-50/30 rounded-full blur-3xl pointer-events-none -translate-y-1/4 translate-x-1/4" />

    <UContainer class="relative">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 reveal">
        <div class="max-w-xl">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/70 text-brand-700 text-xs font-semibold mb-5">
            <UIcon name="i-heroicons-newspaper-20-solid" class="w-3.5 h-3.5" />
            Healthcare Insights
          </div>
          <h2 class="font-display text-3xl md:text-4xl lg:text-[52px] font-black text-slate-900 tracking-tight leading-tight mb-4">
            บทความและ<br>
            <span class="text-gradient">ข้อมูลสุขภาพ</span>
          </h2>
          <p class="text-lg text-slate-500 leading-relaxed">
            ความรู้ เทรนด์ และกรณีศึกษาจากวงการสุขภาพ เพื่อช่วยให้คลินิกของคุณเติบโต
          </p>
        </div>
        <UButton
          variant="outline"
          color="primary"
          label="ดูบทความทั้งหมด"
          icon="i-heroicons-arrow-right-20-solid"
          trailing
          class="shrink-0 font-semibold rounded-full"
        />
      </div>

      <!-- Featured article + grid layout -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-5">

        <!-- Featured: large left card -->
        <article class="lg:col-span-3 insight-card group bg-white rounded-3xl border border-slate-100 shadow-card overflow-hidden cursor-pointer reveal">
          <!-- Gradient image block -->
          <div class="h-56 bg-gradient-to-br flex flex-col justify-end p-7 relative overflow-hidden" :class="featured.gradient">
            <!-- Decorative circles -->
            <div class="absolute top-4 right-4 w-24 h-24 rounded-full bg-white/10" />
            <div class="absolute -top-6 right-14 w-14 h-14 rounded-full bg-white/10" />
            <div class="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-white/10" />
            <div class="absolute top-8 left-16 w-8 h-8 rounded-full bg-white/15" />

            <div class="relative flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/25 text-white backdrop-blur-sm">
                {{ featured.category }}
              </span>
              <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold" :class="featured.tagBg">
                {{ featured.tag }}
              </span>
            </div>
          </div>

          <!-- Content -->
          <div class="p-7">
            <h3 class="font-display text-xl font-black text-slate-900 mb-3 leading-tight group-hover:text-brand-600 transition-colors duration-200">
              {{ featured.title }}
            </h3>
            <p class="text-sm text-slate-500 leading-relaxed mb-5 line-clamp-3">
              {{ featured.excerpt }}
            </p>

            <!-- Footer row -->
            <div class="flex items-center justify-between pt-4 border-t border-slate-100">
              <div class="flex items-center gap-3 text-xs text-slate-400">
                <span class="flex items-center gap-1">
                  <UIcon name="i-heroicons-calendar-20-solid" class="w-3.5 h-3.5" />
                  {{ featured.date }}
                </span>
                <span class="flex items-center gap-1">
                  <UIcon name="i-heroicons-clock-20-solid" class="w-3.5 h-3.5" />
                  {{ featured.readTime }}
                </span>
              </div>
              <div class="flex items-center gap-1 text-xs font-semibold text-brand-600 group-hover:gap-2 transition-all duration-200">
                <span>อ่านบทความ</span>
                <UIcon name="i-heroicons-arrow-right-20-solid" class="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </article>

        <!-- Right column: 3 small cards -->
        <div class="lg:col-span-2 flex flex-col gap-5">
          <article
            v-for="(insight, i) in insights"
            :key="insight.title"
            class="insight-card group flex-1 bg-white rounded-2xl border border-slate-100 shadow-card overflow-hidden cursor-pointer reveal"
            :class="`reveal-delay-${i + 1}`"
          >
            <div class="flex gap-0">
              <!-- Color bar -->
              <div class="w-1 shrink-0 bg-gradient-to-b" :class="insight.gradient" />

              <!-- Content -->
              <div class="flex-1 p-5">
                <div class="flex items-center gap-2 mb-3">
                  <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="insight.categoryBg">{{ insight.category }}</span>
                  <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full" :class="insight.tagBg">{{ insight.tag }}</span>
                </div>

                <h3 class="text-sm font-bold text-slate-900 mb-2 leading-snug group-hover:text-brand-600 transition-colors duration-200 line-clamp-2">
                  {{ insight.title }}
                </h3>
                <p class="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{{ insight.excerpt }}</p>

                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2.5 text-[11px] text-slate-400">
                    <span>{{ insight.date }}</span>
                    <span>·</span>
                    <span>{{ insight.readTime }}</span>
                  </div>
                  <div class="flex items-center gap-0.5 text-[11px] font-semibold text-brand-600 group-hover:gap-1 transition-all duration-200">
                    <span>อ่าน</span>
                    <UIcon name="i-heroicons-arrow-right-20-solid" class="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

      </div>
    </UContainer>
  </section>
</template>

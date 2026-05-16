<script setup lang="ts">
const year = new Date().getFullYear()

const features = [
  { label: 'คอร์สและบริการ',         href: '#' },
  { label: 'การนัดหมาย',             href: '#' },
  { label: 'การเงิน & บันทึกรายรับ', href: '#' },
  { label: 'ข้อมูลลูกค้า',           href: '#' },
  { label: 'Wallet',                  href: '#' },
  { label: 'สต็อกสินค้า',            href: '#' },
  { label: 'ค่าตอบแทนทีมงาน',        href: '#' },
  { label: 'รายงานธุรกิจ',           href: '#' },
]

const company = [
  { label: 'เกี่ยวกับเรา',    href: '#' },
  { label: 'บทความสุขภาพ',    href: '#' },
  { label: 'ร่วมงานกับเรา',   href: '#' },
  { label: 'ติดต่อเรา',       href: '#' },
  { label: 'พาร์ทเนอร์',      href: '#' },
  { label: 'สถานะระบบ',       href: '#' },
]

const socials = [
  {
    label: 'Facebook',
    href: '#',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  },
  {
    label: 'LINE',
    href: '#',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.952 12.374c0-4.38-4.391-7.946-9.792-7.946C4.759 4.428.368 7.994.368 12.374c0 3.927 3.481 7.214 8.182 7.837.319.069.752.21.861.484.099.248.064.637.031.888l-.139.835c-.043.248-.196.97.85.529 1.047-.442 5.647-3.325 7.703-5.691 1.418-1.557 2.096-3.14 2.096-4.882z"/></svg>`,
  },
  {
    label: 'YouTube',
    href: '#',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
  },
]
</script>

<template>
  <footer class="relative overflow-hidden bg-[#050d1a]">

    <!-- Background layers -->
    <div class="absolute inset-0 bg-gradient-to-b from-[#071426] via-[#050d1a] to-[#030a14]" />
    <div class="absolute top-0 right-0 w-[600px] h-[500px] rounded-full bg-brand-600/5 blur-3xl pointer-events-none" />
    <div class="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sky-600/4 blur-3xl pointer-events-none" />
    <div class="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-500/25 to-transparent" />

    <UContainer class="relative pt-16 pb-10">

      <!-- ░░ MAIN GRID ░░ -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr] gap-12 lg:gap-16 mb-14">

        <!-- ── LEFT: Brand ── -->
        <div>
          <!-- Logo -->
          <a href="/" class="inline-flex items-center mb-6 group" aria-label="Keenix home">
            <img
              :src="'/keenix-logo.svg'"
              alt="Keenix"
              class="h-9 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-70 transition-opacity duration-200"
            >
          </a>

          <!-- Description -->
          <p class="text-sm text-slate-400 leading-[1.85] mb-8 max-w-sm">
            ระบบบริหารคลินิกแบบครบวงจร ที่ถูกพัฒนาตามแนวทางการทำงานของคลินิก เราเข้าใจถึงปัญหา และความต้องการของผู้ใช้งานจริง ไม่ว่าจะเป็นผู้บริหาร แพทย์ ฝ่ายขาย ไปจนถึงพนักงานที่เกี่ยวข้อง
          </p>

          <!-- LINE CTA Button -->
          <a
            href="#"
            class="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#06C755] text-white font-semibold text-sm hover:bg-[#05b34a] hover:-translate-y-px transition-all duration-200 shadow-[0_4px_20px_-4px_rgba(6,199,85,0.5)] hover:shadow-[0_6px_24px_-4px_rgba(6,199,85,0.65)]"
          >
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.952 12.374c0-4.38-4.391-7.946-9.792-7.946C4.759 4.428.368 7.994.368 12.374c0 3.927 3.481 7.214 8.182 7.837.319.069.752.21.861.484.099.248.064.637.031.888l-.139.835c-.043.248-.196.97.85.529 1.047-.442 5.647-3.325 7.703-5.691 1.418-1.557 2.096-3.14 2.096-4.882z"/>
            </svg>
            ติดต่อผ่าน LINE
          </a>
        </div>

        <!-- ── CENTER: Features ── -->
        <div>
          <h4 class="text-xs font-bold text-white/40 uppercase tracking-widest mb-6">ฟีเจอร์</h4>
          <ul class="space-y-3.5">
            <li v-for="link in features" :key="link.label">
              <a
                :href="link.href"
                class="group flex items-center gap-2 text-sm text-slate-500 hover:text-slate-200 transition-colors duration-150"
              >
                <span class="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-brand-400 transition-colors duration-150 shrink-0" />
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- ── RIGHT: Company + CTA card ── -->
        <div class="flex flex-col gap-8">
          <!-- Company links -->
          <div>
            <h4 class="text-xs font-bold text-white/40 uppercase tracking-widest mb-6">บริษัท</h4>
            <ul class="space-y-3.5">
              <li v-for="link in company" :key="link.label">
                <a
                  :href="link.href"
                  class="group flex items-center gap-2 text-sm text-slate-500 hover:text-slate-200 transition-colors duration-150"
                >
                  <span class="w-1 h-1 rounded-full bg-slate-700 group-hover:bg-brand-400 transition-colors duration-150 shrink-0" />
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>

          <!-- CTA card -->
          <div class="rounded-2xl border border-cyan-400/20 bg-white/[0.03] backdrop-blur-sm p-6">
            <p class="text-sm font-semibold text-white mb-1.5">ทดลองใช้งานฟรี 30 วัน</p>
            <p class="text-xs text-slate-500 leading-relaxed mb-5">ไม่ต้องใส่บัตรเครดิต ยกเลิกได้ทุกเวลา</p>
            <a
              href="#"
              class="group relative inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white overflow-hidden shadow-[0_0_20px_-4px_rgba(56,189,248,0.4)] hover:shadow-[0_0_28px_-4px_rgba(56,189,248,0.6)] hover:-translate-y-px transition-all duration-200"
            >
              <div class="absolute inset-0 bg-gradient-to-r from-brand-500 to-sky-500" />
              <div class="absolute inset-0 bg-gradient-to-r from-brand-400 to-sky-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              <UIcon name="i-heroicons-sparkles-20-solid" class="relative w-3.5 h-3.5" />
              <span class="relative">เริ่มต้นใช้งาน</span>
            </a>
          </div>
        </div>

      </div>

      <!-- ░░ DIVIDER ░░ -->
      <div class="h-px bg-gradient-to-r from-transparent via-white/6 to-transparent mb-7" />

      <!-- ░░ BOTTOM BAR ░░ -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-5">

        <!-- Copyright -->
        <p class="text-xs text-slate-600 order-2 sm:order-1">
          © {{ year }} Keenix Technology Co., Ltd. · สงวนลิขสิทธิ์ทุกประการ
        </p>

        <!-- Right side: social + legal -->
        <div class="flex flex-col sm:flex-row items-center gap-5 order-1 sm:order-2">
          <!-- Legal links -->
          <div class="flex items-center gap-5">
            <a href="#" class="text-xs text-slate-600 hover:text-slate-400 transition-colors">นโยบายความเป็นส่วนตัว</a>
            <a href="#" class="text-xs text-slate-600 hover:text-slate-400 transition-colors">เงื่อนไขการใช้บริการ</a>
            <a href="#" class="text-xs text-slate-600 hover:text-slate-400 transition-colors">Cookie</a>
          </div>

          <!-- Social icons -->
          <div class="flex items-center gap-2">
            <a
              v-for="s in socials"
              :key="s.label"
              :href="s.href"
              :aria-label="s.label"
              class="w-8 h-8 rounded-lg bg-white/4 border border-blue-400/20 flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-white/8 hover:border-blue-400/40 hover:-translate-y-1 hover:scale-110 transition-all duration-200 transform-gpu"
            >
              <span class="w-3.5 h-3.5" v-html="s.icon" />
            </a>
          </div>
        </div>

      </div>

    </UContainer>
  </footer>
</template>

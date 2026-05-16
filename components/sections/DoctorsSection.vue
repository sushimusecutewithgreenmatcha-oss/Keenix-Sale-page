<script setup lang="ts">
const doctors = [
  {
    name: 'พญ. สมศรี วงศ์สุขุมาล',
    title: 'Medical Director',
    specialty: 'Aesthetic Medicine',
    experience: '12 ปี',
    credentials: ['MD, Mahidol University', 'Cert. Aesthetic Medicine'],
    avatar: 'ส',
    gradient: 'from-rose-400 to-rose-600',
    badge: 'bg-rose-100 text-rose-700',
    badgeBorder: 'border-rose-200',
    accentBar: 'from-rose-400 to-rose-600',
    clinics: 3,
    rating: 4.9,
  },
  {
    name: 'ทพ. วิชัย ธนาพันธุ์',
    title: 'Chief Dentist',
    specialty: 'Orthodontics',
    experience: '15 ปี',
    credentials: ['DDS, Chulalongkorn', 'Cert. Orthodontics'],
    avatar: 'ว',
    gradient: 'from-brand-400 to-brand-600',
    badge: 'bg-brand-100 text-brand-700',
    badgeBorder: 'border-brand-200',
    accentBar: 'from-brand-400 to-cyan-400',
    clinics: 2,
    rating: 5.0,
  },
  {
    name: 'น.สพ. ธนัช พรเจริญ',
    title: 'Head Veterinarian',
    specialty: 'Small Animal',
    experience: '8 ปี',
    credentials: ['DVM, Kasetsart Univ.', 'Cert. Internal Medicine'],
    avatar: 'ธ',
    gradient: 'from-amber-400 to-orange-500',
    badge: 'bg-amber-100 text-amber-700',
    badgeBorder: 'border-amber-200',
    accentBar: 'from-amber-400 to-orange-500',
    clinics: 1,
    rating: 4.8,
  },
  {
    name: 'พญ. นารี พงศ์ไพบูลย์',
    title: 'Senior Physician',
    specialty: 'General Medicine',
    experience: '10 ปี',
    credentials: ['MD, Ramathibodi', 'Board Certified GP'],
    avatar: 'น',
    gradient: 'from-mint-400 to-teal-500',
    badge: 'bg-mint-100 text-mint-700',
    badgeBorder: 'border-mint-200',
    accentBar: 'from-mint-400 to-teal-400',
    clinics: 4,
    rating: 4.9,
  },
]
</script>

<template>
  <section id="doctors" class="section-py bg-white relative overflow-hidden">
    <!-- Background -->
    <div class="absolute top-0 right-0 w-[700px] h-[600px] bg-brand-50/40 rounded-full blur-[100px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
    <div class="absolute bottom-0 left-0 w-[500px] h-[400px] bg-mint-50/30 rounded-full blur-[80px] pointer-events-none translate-y-1/3 -translate-x-1/3" />

    <UContainer class="relative">
      <!-- Header -->
      <div class="text-center max-w-2xl mx-auto mb-16 reveal">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/70 text-brand-700 text-xs font-semibold mb-5">
          <UIcon name="i-heroicons-user-group-20-solid" class="w-3.5 h-3.5" />
          ทีมแพทย์ผู้เชี่ยวชาญ
        </div>
        <h2 class="font-display text-3xl md:text-4xl lg:text-[52px] font-black text-slate-900 tracking-tight leading-tight mb-4">
          แพทย์ที่ไว้วางใจ<br>
          <span class="text-gradient">ระบบ Keenix</span>
        </h2>
        <p class="text-lg text-slate-500 leading-relaxed">
          แพทย์ผู้เชี่ยวชาญจากทุกสาขา เลือก Keenix เป็นระบบหลักในการบริหารคลินิก
        </p>
      </div>

      <!-- Doctor cards grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="(doc, i) in doctors"
          :key="doc.name"
          class="doctor-card group bg-white rounded-3xl p-6 border border-slate-100 shadow-card cursor-default reveal text-center overflow-hidden relative flex flex-col"
          :class="`reveal-delay-${i + 1}`"
        >
          <!-- Top accent bar (appears on hover) -->
          <div class="absolute top-0 inset-x-0 h-1 bg-gradient-to-r rounded-t-3xl opacity-0 group-hover:opacity-100 transition-all duration-300" :class="doc.accentBar" />

          <!-- Avatar -->
          <div class="relative inline-flex self-center mb-5">
            <div class="w-20 h-20 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white text-2xl font-black shadow-xl transition-transform duration-300 group-hover:scale-105" :class="doc.gradient">
              {{ doc.avatar }}
            </div>
            <!-- Verified badge -->
            <div class="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-sage-500 border-2 border-white flex items-center justify-center shadow-md">
              <UIcon name="i-heroicons-check-20-solid" class="w-3.5 h-3.5 text-white" />
            </div>
          </div>

          <!-- Name & title -->
          <h3 class="font-display text-[15px] font-bold text-slate-900 mb-0.5 leading-tight">{{ doc.name }}</h3>
          <p class="text-xs font-semibold text-brand-600 mb-3">{{ doc.title }}</p>

          <!-- Specialty badge -->
          <div class="self-center mb-4">
            <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border" :class="[doc.badge, doc.badgeBorder]">
              {{ doc.specialty }}
            </span>
          </div>

          <!-- Stats mini grid -->
          <div class="grid grid-cols-3 gap-2 mb-4">
            <div class="rounded-xl bg-slate-50 border border-slate-100 py-2.5 px-1">
              <p class="font-display text-base font-black text-slate-900 leading-none">{{ doc.experience }}</p>
              <p class="text-[9px] text-slate-400 mt-0.5">ประสบการณ์</p>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-100 py-2.5 px-1">
              <p class="font-display text-base font-black text-slate-900 leading-none">{{ doc.clinics }}</p>
              <p class="text-[9px] text-slate-400 mt-0.5">สาขา</p>
            </div>
            <div class="rounded-xl bg-slate-50 border border-slate-100 py-2.5 px-1">
              <p class="font-display text-base font-black text-slate-900 leading-none">{{ doc.rating }}</p>
              <p class="text-[9px] text-slate-400 mt-0.5">Rating</p>
            </div>
          </div>

          <!-- Credentials -->
          <div class="flex-1 space-y-1.5">
            <div
              v-for="cred in doc.credentials"
              :key="cred"
              class="flex items-center gap-1.5 text-[11px] text-slate-500 justify-center"
            >
              <UIcon name="i-heroicons-academic-cap-20-solid" class="w-3 h-3 text-slate-400 shrink-0" />
              {{ cred }}
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom row -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 mt-12 p-6 bg-slate-50/80 rounded-2xl border border-slate-100 reveal">
        <div>
          <p class="text-sm font-semibold text-slate-800 mb-0.5">ร่วมเป็นส่วนหนึ่งของ Keenix Network</p>
          <p class="text-xs text-slate-500">เข้าร่วมเป็นพาร์ทเนอร์ของเรา รับสิทธิพิเศษมากมาย</p>
        </div>
        <UButton
          size="sm"
          color="primary"
          label="สมัครเป็นพาร์ทเนอร์"
          icon="i-heroicons-arrow-right-20-solid"
          trailing
          class="font-semibold rounded-full px-6 shrink-0"
        />
      </div>
    </UContainer>
  </section>
</template>

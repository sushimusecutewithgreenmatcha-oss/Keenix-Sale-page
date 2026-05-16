<script setup lang="ts">
const features = [
  {
    icon:        'i-heroicons-gift-20-solid',
    color:       'sky',
    bg:          'bg-sky-50',
    iconColor:   'text-sky-600',
    ring:        'ring-sky-100',
    title:       'คอร์สและบริการ',
    description: 'จัดการแพ็กเกจ โปรโมชั่น คำนวณค่าคอมมิชชั่นให้พนักงานโดยอัตโนมัติ',
  },
  {
    icon:        'i-heroicons-calendar-days-20-solid',
    color:       'cyan',
    bg:          'bg-cyan-50',
    iconColor:   'text-cyan-600',
    ring:        'ring-cyan-100',
    title:       'ระบบนัดหมาย',
    description: 'ปฏิทิน Drag & Drop รายวัน/สัปดาห์/เดือน พร้อมแจ้งเตือนอัตโนมัติผ่าน LINE',
  },
  {
    icon:        'i-heroicons-banknotes-20-solid',
    color:       'emerald',
    bg:          'bg-emerald-50',
    iconColor:   'text-emerald-600',
    ring:        'ring-emerald-100',
    title:       'บันทึกรายรับ',
    description: 'รองรับหลายช่องทางชำระเงิน ออกใบเสร็จอัตโนมัติ สรุปยอดรายวัน/เดือน',
  },
  {
    icon:        'i-heroicons-user-circle-20-solid',
    color:       'amber',
    bg:          'bg-amber-50',
    iconColor:   'text-amber-600',
    ring:        'ring-amber-100',
    title:       'ข้อมูลคนไข้',
    description: 'โปรไฟล์ครบถ้วน ประวัติการรักษา คอร์สที่เหลือ การ์ดสุขภาพดิจิทัล',
  },
  {
    icon:        'i-heroicons-wallet-20-solid',
    color:       'blue',
    bg:          'bg-blue-50',
    iconColor:   'text-blue-600',
    ring:        'ring-blue-100',
    title:       'กระเป๋าเงิน',
    description: 'ระบบเติมเงินล่วงหน้าสำหรับลูกค้า ตัดยอดอัตโนมัติเมื่อใช้บริการ',
  },
  {
    icon:        'i-heroicons-archive-box-20-solid',
    color:       'orange',
    bg:          'bg-orange-50',
    iconColor:   'text-orange-600',
    ring:        'ring-orange-100',
    title:       'สต็อกสินค้า',
    description: 'ติดตามสินค้าแบบ Real-time ทุกสาขา แจ้งเตือนเมื่อสินค้าใกล้หมด',
  },
  {
    icon:        'i-heroicons-users-20-solid',
    color:       'sky',
    bg:          'bg-sky-50',
    iconColor:   'text-sky-600',
    ring:        'ring-sky-100',
    title:       'จัดการพนักงาน',
    description: 'กำหนดสิทธิ์การเข้าถึง บันทึกเวลาทำงาน คำนวณค่าตอบแทนอัตโนมัติ',
  },
  {
    icon:        'i-heroicons-chart-bar-20-solid',
    color:       'teal',
    bg:          'bg-teal-50',
    iconColor:   'text-teal-600',
    ring:        'ring-teal-100',
    title:       'รายงานธุรกิจ',
    description: 'Dashboard วิเคราะห์รายได้ ผลงานพนักงาน ภาพรวมทุกสาขา แบบ Real-time',
  },
]
</script>

<template>
  <section id="features" class="section-py bg-white">
    <UContainer>
      <!-- Section header -->
      <div class="text-center max-w-2xl mx-auto mb-14 reveal">
        <UBadge
          color="primary"
          variant="soft"
          label="ฟีเจอร์ครบครัน"
          class="mb-4"
        />
        <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4 leading-tight">
          ทุกสิ่งที่คลินิกต้องการ<br>
          <span class="text-gradient">รวมอยู่ในระบบเดียว</span>
        </h2>
        <p class="text-lg text-slate-500 leading-relaxed">
          ไม่ต้องใช้หลายโปรแกรม ไม่ต้องสลับหน้าต่าง Keenix รวมทุก workflow ของคลินิกไว้ที่เดียว
        </p>
      </div>

      <!-- Features grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div
          v-for="(feature, i) in features"
          :key="feature.title"
          class="feature-card group bg-white rounded-2xl p-6 border border-slate-100 shadow-[0_1px_3px_0_rgb(0_0_0/0.06)] cursor-default reveal"
          :class="`reveal-delay-${(i % 4) + 1}`"
        >
          <!-- Icon -->
          <div
            class="w-11 h-11 rounded-xl flex items-center justify-center mb-4 ring-1 transition-all duration-200 group-hover:scale-110"
            :class="[feature.bg, feature.ring]"
          >
            <UIcon :name="feature.icon" class="w-5 h-5" :class="feature.iconColor" />
          </div>

          <!-- Content -->
          <h3 class="text-[15px] font-semibold text-slate-900 mb-2">{{ feature.title }}</h3>
          <p class="text-sm text-slate-500 leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>

      <!-- Bottom CTA -->
      <div class="text-center mt-12 reveal">
        <p class="text-sm text-slate-500 mb-4">ต้องการดูฟีเจอร์เพิ่มเติม?</p>
        <UButton
          variant="outline"
          color="primary"
          label="ดูฟีเจอร์ทั้งหมด"
          icon="i-heroicons-arrow-right-20-solid"
          trailing
          size="md"
          class="font-medium"
        />
      </div>
    </UContainer>
  </section>
</template>

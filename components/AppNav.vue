<script setup lang="ts">
const { y: scrollY } = useWindowScroll()
const scrolled = computed(() => scrollY.value > 20)
const mobileOpen = ref(false)
const activeLink = ref('')

const links = [
  { label: 'ฟีเจอร์',         to: '#services',    dropdown: true  },
  { label: 'ทำไมต้อง Keenix', to: '#departments', dropdown: false },
  { label: 'ราคา',             to: '#pricing',     dropdown: false },
  { label: 'บทความ',           to: '#blog',        dropdown: false },
  { label: 'FAQ',              to: '#faq',         dropdown: false },
]

function scrollTo(id: string, label: string) {
  mobileOpen.value = false
  activeLink.value = label
  const el = document.querySelector(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - 72
  window.scrollTo({ top, behavior: 'smooth' })
}

watch(mobileOpen, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-200"
    :class="scrolled
      ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm'
      : 'bg-white/85 backdrop-blur-md border-b border-slate-100/50'"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">

        <!-- Logo -->
        <a href="/" class="flex items-center shrink-0 group" aria-label="Keenix home">
          <img
            :src="'/keenix-logo.svg'"
            alt="Keenix"
            class="h-9 w-auto object-contain transition-opacity duration-200 group-hover:opacity-70"
          >
        </a>

        <!-- Center Navigation -->
        <nav class="hidden md:flex items-center gap-0.5" aria-label="Main navigation">
          <button
            v-for="link in links"
            :key="link.label"
            class="flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer whitespace-nowrap nav-underline"
            :class="activeLink === link.label
              ? 'bg-brand-50 text-brand-700'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'"
            @click="scrollTo(link.to, link.label)"
          >
            {{ link.label }}
            <UIcon
              v-if="link.dropdown"
              name="i-heroicons-chevron-down-16-solid"
              class="w-3.5 h-3.5 opacity-55 shrink-0"
            />
          </button>
        </nav>

        <!-- Right Actions -->
        <div class="hidden md:flex items-center gap-2">
          <UButton
            variant="ghost"
            color="gray"
            size="sm"
            label="เข้าสู่ระบบ"
            class="text-slate-600 hover:text-slate-900 font-medium text-sm"
          />
          <UButton
            color="primary"
            size="sm"
            label="ขอลอง Demo"
            class="rounded-2xl font-semibold text-sm px-5 shadow-sm"
          />
        </div>

        <!-- Mobile Burger -->
        <button
          class="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors duration-150"
          :aria-label="mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'"
          @click="mobileOpen = !mobileOpen"
        >
          <UIcon
            :name="mobileOpen ? 'i-heroicons-x-mark' : 'i-heroicons-bars-3'"
            class="w-5 h-5"
          />
        </button>

      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="md:hidden fixed inset-0 top-16 bg-white z-40 flex flex-col border-t border-slate-100"
      >
        <div class="px-4 pt-4 pb-8 flex-1 overflow-y-auto">
          <ul class="space-y-0.5 mb-6">
            <li v-for="link in links" :key="link.label">
              <button
                class="w-full text-left flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-150 cursor-pointer"
                :class="activeLink === link.label
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'"
                @click="scrollTo(link.to, link.label)"
              >
                <span class="flex items-center gap-1.5">
                  {{ link.label }}
                  <UIcon
                    v-if="link.dropdown"
                    name="i-heroicons-chevron-down-16-solid"
                    class="w-3.5 h-3.5 opacity-50"
                  />
                </span>
                <UIcon name="i-heroicons-chevron-right-20-solid" class="w-4 h-4 text-slate-300" />
              </button>
            </li>
          </ul>
          <div class="space-y-2.5">
            <UButton
              variant="outline"
              color="gray"
              label="เข้าสู่ระบบ"
              block
              size="md"
              class="font-medium rounded-xl"
            />
            <UButton
              color="primary"
              label="ขอลอง Demo"
              block
              size="md"
              class="font-semibold rounded-2xl"
            />
          </div>
          <p class="text-center text-xs text-slate-400 mt-6">ไม่ต้องใส่บัตรเครดิต · ยกเลิกได้ทุกเวลา</p>
        </div>
      </div>
    </Transition>
  </header>
</template>

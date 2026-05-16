<template>
  <div class="min-h-screen flex flex-col bg-white">
    <AppNav />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

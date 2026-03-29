<script setup lang="ts">
import IconPinia from './shared/components/icons/IconPinia.vue';

</script>

<template>
  <header>
    <IconPinia></IconPinia>

    <div class="wrapper">
      <h3>Pinia - Ejercicios</h3>
      
      <nav>
        <RouterLink to="/">Counter Setup</RouterLink>
      </nav>
    </div>
  </header>
  <RouterView></RouterView>
</template>

<style scoped></style>

<script setup lang="ts">
    import { useCounterSetup } from '@/stores/counter-setup';

    const counter = useCounterSetup();

</script>

<template>
    <h1>El valor es: {{ counter.count }}</h1>
    <h4>ultimo cambio: {{ counter.lastChange }}</h4>
</template>



<style scoped>

</style>
<script setup lang="ts">
    import { useCounterSetup } from '@/stores/counter-setup';
    import { storeToRefs } from 'pinia';
    import CounterSetupValue from '@/counter/components/CounterSetupValue.vue';

    const counterStore = useCounterSetup();
    const { count, squareCount } = storeToRefs(counterStore);
    const { increment, incrementBy } = counterStore;
</script>

<template>
    <div>
        <h1>Pinia Setup</h1>
        <h4>Counter: {{ count }}</h4>
        <h4>Square Counter: {{ squareCount }}</h4>

        <br>

        <button @click="increment">+1</button>
        <button @click="incrementBy(2)">+2</button>
        <button @click="incrementBy(5)">+5</button>
        <button @click="counterStore.$reset()">Reset</button>

        <br>

        <CounterSetupValue></CounterSetupValue>

    </div>
</template>



<style scoped>

</style>
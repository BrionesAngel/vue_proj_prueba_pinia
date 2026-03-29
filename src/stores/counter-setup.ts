import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useCounterSetup = defineStore('counterSetup', () => {
    const count = ref<number>(0);
    const lastChange = ref<Date>();

    const initialCount = 0;

    const incrementBy = (value: number) => {
        count.value += value;
        lastChange.value = new Date();
    };

    const $reset = () => {
        count.value = initialCount;
        lastChange.value = undefined;
    };

    return{
        // State properties
        count,
        lastChange,

        // Getters
        squareCount: computed(() => count.value ** 2),

        // Actions
        incrementBy,
        increment: () => incrementBy(1),
        $reset,
    }
});
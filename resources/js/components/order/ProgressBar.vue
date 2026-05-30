<script setup>
const props = defineProps({
    step: Number,
});

const progress = () => {
    return (props.step / 4) * 100;
};
</script>

<template>
    <div class="mb-6">
        <div class="h-2 w-full rounded bg-gray-800">
            <div
                class="h-2 rounded bg-blue-600 transition-all duration-300"
                :style="{ width: progress() + '%' }"
            ></div>
        </div>

        <p class="mt-2 text-sm text-gray-400">Step {{ step }} of 4</p>
    </div>
</template>

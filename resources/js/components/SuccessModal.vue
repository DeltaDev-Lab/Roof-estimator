<script setup>
defineProps({
    show: Boolean,
    title: String,
    message: String,
});

const emit = defineEmits(['close']);
</script>

<template>
    <transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
    >
        <div
            v-if="show"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
        >
            <div
                class="w-full max-w-md rounded-3xl border border-green-500/20 bg-[#081326] p-8 shadow-2xl"
            >
                <!-- ICON -->
                <div
                    class="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-green-500/20 bg-green-500/10"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="2"
                        stroke="currentColor"
                        class="h-10 w-10 text-green-400"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M4.5 12.75l6 6 9-13.5"
                        />
                    </svg>
                </div>

                <!-- TITLE -->
                <h2 class="mt-6 text-center text-3xl font-bold text-white">
                    {{ title }}
                </h2>

                <!-- MESSAGE -->
                <p class="mt-4 text-center leading-7 text-gray-400">
                    {{ message }}
                </p>

                <!-- BUTTON -->
                <button
                    @click="emit('close')"
                    class="mt-8 w-full rounded-2xl bg-blue-600 px-6 py-4 text-lg font-semibold text-white transition hover:bg-blue-500"
                >
                    Continue
                </button>
            </div>
        </div>
    </transition>
</template>

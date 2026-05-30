<script setup>
defineProps({
    show: Boolean,
    title: String,
    message: String,
});

const emit = defineEmits(['close']);
</script>

<template>
    <div
        v-if="show"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
    >
        <div
            class="animate-error-shake w-full max-w-md rounded-3xl border border-red-400/30 bg-[#1f1113] p-8 shadow-[0_0_40px_rgba(239,68,68,0.12)]"
        >
            <!-- ICON -->
            <div
                class="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-red-400/20 bg-red-500/10"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="h-12 w-12 text-red-500"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                    />
                </svg>
            </div>

            <!-- TITLE -->
            <h2
                class="mt-6 text-center text-2xl font-bold tracking-tight text-red-100"
            >
                Incomplete Step
            </h2>

            <!-- MESSAGE -->
            <p
                class="mt-4 text-center text-base leading-7 font-bold text-white"
            >
                {{ message }}
            </p>

            <!-- BUTTON -->
            <button
                @click="emit('close')"
                class="mt-8 w-full cursor-pointer rounded-2xl border border-red-400/20 bg-[#2a1619] py-4 font-semibold text-red-100 transition duration-200 hover:bg-[#341b1f]"
            >
                OK
            </button>
        </div>
    </div>
</template>

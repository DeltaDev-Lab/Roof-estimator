<script setup>
defineProps({
    show: Boolean,
    success: Boolean,
    orderType: String,
});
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
            class="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/60 backdrop-blur-xs backdrop-saturate-100"
        >
            <div
                class="w-full max-w-md rounded-3xl border border-white/10 bg-[#081326] p-10 text-center shadow-2xl"
            >
                <!-- LOADING -->
                <div v-if="!success">
                    <!-- SPINNER -->
                    <div
                        class="mx-auto h-20 w-20 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500"
                    ></div>

                    <!-- TITLE -->
                    <h2 class="mt-8 text-3xl font-bold text-white">
                        {{
                            orderType === 'blueprint'
                                ? 'Uploading Blueprint'
                                : 'Creating Aerial Order'
                        }}
                    </h2>

                    <!-- MESSAGE -->
                    <p class="mt-4 leading-7 text-gray-400">
                        {{
                            orderType === 'blueprint'
                                ? 'Uploading blueprint plans and preparing takeoff analysis...'
                                : 'Analyzing property imagery and preparing aerial measurements...'
                        }}
                    </p>
                </div>

                <!-- SUCCESS -->
                <div v-else>
                    <!-- CHECK -->
                    <div
                        class="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-500/10"
                    >
                        <svg class="h-14 w-14" viewBox="0 0 52 52">
                            <circle
                                class="circle"
                                cx="26"
                                cy="26"
                                r="25"
                                fill="none"
                            />

                            <path
                                class="check"
                                fill="none"
                                d="M14 27l7 7 16-16"
                            />
                        </svg>
                    </div>

                    <!-- TITLE -->
                    <h2 class="mt-8 text-3xl font-bold text-white">
                        {{
                            orderType === 'blueprint'
                                ? 'Blueprint Order Created'
                                : 'Aerial Order Created'
                        }}
                    </h2>

                    <!-- MESSAGE -->
                    <p class="mt-4 leading-7 text-gray-400">
                        {{
                            orderType === 'blueprint'
                                ? 'Your blueprint plans have been uploaded and are ready for processing.'
                                : 'Your aerial measurement request has been successfully submitted.'
                        }}
                    </p>
                </div>
            </div>
        </div>
    </transition>
</template>

<style scoped>
.circle {
    stroke: #22c55e;
    stroke-width: 2;
    stroke-dasharray: 166;
    stroke-dashoffset: 166;
    animation: stroke 0.6s forwards;
}

.check {
    stroke: #22c55e;
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 48;
    stroke-dashoffset: 48;
    animation: stroke 0.4s 0.6s forwards;
}

@keyframes stroke {
    to {
        stroke-dashoffset: 0;
    }
}
</style>

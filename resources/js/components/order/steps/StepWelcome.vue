<script setup>
import { House, Waves, PanelsTopLeft, FileText } from 'lucide-vue-next';

const emit = defineEmits(['startOrder']);

const quickProducts = [
    {
        key: 'roof',
        title: 'Roof Only',
        description: 'Roof measurements only.',
        icon: House,
        workflow: 'roof',
    },

    {
        key: 'gutter',
        title: 'Gutter Only',
        description: 'Gutter measurements only.',
        icon: Waves,
        workflow: 'gutter',
    },

    {
        key: 'soffit',
        title: 'Soffit Only',
        description: 'Soffit measurements only.',
        icon: PanelsTopLeft,
        workflow: 'soffit',
    },

    {
        key: 'wall',
        title: 'Wall Flashing',
        description: 'Wall flashing only.',
        icon: FileText,
        workflow: 'wall',
    },
];
</script>

<template>
    <div class="mx-auto max-w-7xl">
        <!-- HERO -->
        <div
            class="relative overflow-hidden rounded-3xl border border-white/10 bg-[#081120] px-8 py-7"
        >
            <div class="grid items-center gap-6 lg:grid-cols-2">
                <!-- LEFT -->
                <div>
                    <!-- BADGE -->
                    <div
                        class="mb-4 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300"
                    >
                        Fast & Simple Workflow
                    </div>

                    <!-- TITLE -->
                    <h1
                        class="max-w-xl text-4xl leading-tight font-bold text-white"
                    >
                        Start your order
                    </h1>

                    <!-- DESCRIPTION -->
                    <p class="mt-3 max-w-xl text-base leading-7 text-gray-400">
                        Professional roof measurements, fast and accurate.
                        Complete your order in just a few simple steps.
                    </p>

                    <!-- BUTTON -->
                    <button
                        @click="emit('startOrder')"
                        class="mt-6 inline-flex items-center gap-3 rounded-2xl bg-blue-600 px-6 py-4 text-base font-semibold text-white transition hover:bg-blue-500"
                    >
                        Place an Order

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            stroke-width="2"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M5 12h14m-6-6 6 6-6 6"
                            />
                        </svg>
                    </button>

                    <!-- FEATURES -->
                    <div
                        class="mt-5 flex flex-wrap items-center gap-5 text-sm text-gray-500"
                    >
                        <span>Secure</span>
                        <span>Accurate</span>
                        <span>Professional</span>
                    </div>
                </div>

                <!-- RIGHT -->
                <div class="hidden justify-center lg:flex">
                    <img
                        src="/images/hero-roof.webp"
                        class="max-h-[260px] w-full max-w-md object-contain"
                    />
                </div>
            </div>
        </div>

        <!-- QUICK ACCESS -->
        <div class="mt-10 text-center">
            <!-- ICON -->
            <div
                class="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/20 bg-blue-500/10"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-4 w-4 text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                </svg>
            </div>

            <!-- TITLE -->
            <h2 class="text-xl font-semibold text-white">
                Quick access to a single product
            </h2>

            <!-- DESCRIPTION -->
            <p class="mt-1 text-sm text-muted-foreground">
                Need a specific measurement only?
            </p>
        </div>

        <!-- QUICK PRODUCT CARDS -->
        <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <div
                v-for="product in quickProducts"
                :key="product.key"
                class="group cursor-pointer rounded-3xl border border-white/10 bg-[#081120] p-5 transition-all duration-300 hover:border-blue-500/40 hover:shadow-[0_0_30px_rgba(37,99,235,0.12)]"
                @click="emit('quickAccess', product.workflow)"
            >
                <!-- ICON -->
                <div
                    class="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/20"
                >
                    <component
                        :is="product.icon"
                        class="h-6 w-6 text-blue-400"
                    />
                </div>

                <!-- TITLE -->
                <h3 class="text-lg font-semibold text-white">
                    {{ product.title }}
                </h3>

                <!-- DESCRIPTION -->
                <p class="mt-1 text-sm leading-5 text-gray-400">
                    {{ product.description }}
                </p>

                <!-- BUTTON -->
                <div
                    class="mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-blue-500/30 transition-all duration-300 group-hover:translate-x-1"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-4 w-4 text-blue-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M5 12h14m-6-6 6 6-6 6"
                        />
                    </svg>
                </div>
            </div>
        </div>
    </div>
</template>

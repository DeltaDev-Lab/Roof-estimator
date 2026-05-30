<script setup>
import SelectedCheck from '@/components/SelectedCheck.vue';

import SmallIcon from '@/icons/structure/SmallIcon.vue';
import MediumIcon from '@/icons/structure/MediumIcon.vue';
import LargeIcon from '@/icons/structure/LargeIcon.vue';

import DashedSquareIcon from '@/icons/structure/DashedSquareIcon.vue';
import ChatQuoteIcon from '@/icons/structure/ChatQuoteIcon.vue';

const props = defineProps({
    form: Object,
    selectSize: Function,
    cardClass: Function,
});

const roofSizes = [
    {
        key: 'small',
        title: 'Small',
        description: 'Ideal for residential projects and smaller structures.',
        badge: 'Up to 60 squares',
        icon: SmallIcon,
        color: 'blue',
        image: '/images/small.webp',
    },

    {
        key: 'medium',
        title: 'Medium',
        description: 'Perfect for medium-sized homes and commercial buildings.',
        badge: 'Up to 90 squares',
        icon: MediumIcon,
        color: 'slate',
        image: '/images/medium.webp',
    },

    {
        key: 'large',
        title: 'Large',
        description: 'Designed for large buildings and multi-unit projects.',
        badge: '90+ squares',
        icon: LargeIcon,
        color: 'amber',
        image: '/images/complex.webp',
    },
];
</script>

<template>
    <!-- HEADER -->
    <div class="mb-5 text-start">
        <div class="flex items-center gap-3">
            <div
                class="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400"
            >
                <DashedSquareIcon class="h-4 w-4" />
            </div>

            <div>
                <h2 class="text-2xl font-semibold tracking-tight text-white">
                    Select Project Size
                </h2>

                <p class="mt-1 text-sm text-gray-400">
                    Choose the option that best matches your project.
                </p>
            </div>
        </div>
    </div>

    <!-- CARDS -->
    <div class="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div
            v-for="size in roofSizes"
            :key="size.key"
            @click="selectSize(size.key)"
            class="group relative overflow-hidden rounded-3xl border bg-[#081120] transition-all duration-300"
            :class="[
                form.roof_size === size.key
                    ? 'border-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.10)]'
                    : 'border-white/10 hover:border-white/20',
            ]"
        >
            <!-- IMAGE -->
            <div class="relative h-40 overflow-hidden">
                <img
                    :src="size.image"
                    class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                />

                <!-- OVERLAY -->
                <div
                    class="absolute inset-0 bg-gradient-to-b from-black/10 via-black/10 to-[#081120]"
                ></div>

                <!-- check  -->

                <div
                    v-if="form.roof_size === size.key"
                    class="absolute top-3 left-3 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 shadow-lg shadow-blue-500/30"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        class="h-4 w-4 text-white"
                    >
                        <path
                            fill-rule="evenodd"
                            d="M16.704 5.29a1 1 0 0 1 0 1.42l-7.2 7.2a1 1 0 0 1-1.42 0l-3.2-3.2a1 1 0 1 1 1.42-1.42l2.49 2.49 6.49-6.49a1 1 0 0 1 1.42 0Z"
                            clip-rule="evenodd"
                        />
                    </svg>
                </div>
                <!-- ICON -->
                <div
                    class="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md"
                    :class="{
                        'border-blue-500/20 bg-blue-500/10 text-blue-400':
                            size.color === 'blue',

                        'border-slate-500/20 bg-slate-500/10 text-slate-300':
                            size.color === 'slate',

                        'border-amber-500/20 bg-amber-500/10 text-amber-400':
                            size.color === 'amber',
                    }"
                >
                    <component :is="size.icon" class="h-4 w-4" />
                </div>
            </div>

            <!-- CONTENT -->
            <div class="p-5">
                <!-- TITLE -->
                <h3 class="text-2xl font-semibold tracking-tight text-white">
                    {{ size.title }}
                </h3>

                <!-- LINE -->
                <div
                    class="mt-3 h-1 w-10 rounded-full"
                    :class="{
                        'bg-blue-500': size.color === 'blue',

                        'bg-slate-400': size.color === 'slate',

                        'bg-amber-500': size.color === 'amber',
                    }"
                ></div>

                <!-- DESCRIPTION -->
                <p class="mt-4 text-sm leading-6 text-gray-400">
                    {{ size.description }}
                </p>

                <!-- FOOTER -->
                <div class="mt-5 border-t border-white/10 pt-5">
                    <!-- LARGE -->
                    <div
                        v-if="size.key === 'large'"
                        class="flex items-center justify-center gap-3 text-center"
                    >
                        <div
                            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400"
                        >
                            <ChatQuoteIcon class="h-4 w-4" />
                        </div>

                        <p
                            class="max-w-[220px] text-sm leading-6 font-medium text-amber-300"
                        >
                            We’ll review your project and provide a custom
                            quote.
                        </p>
                    </div>

                    <!-- SMALL / MEDIUM -->
                    <div v-else class="flex items-center justify-center">
                        <div
                            class="flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold"
                            :class="{
                                'border-blue-500/20 bg-blue-500/5 text-blue-300':
                                    size.color === 'blue',

                                'border-slate-500/20 bg-slate-500/5 text-slate-300':
                                    size.color === 'slate',
                            }"
                        >
                            <DashedSquareIcon class="h-4 w-4" />

                            <span>
                                {{ size.badge }}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- HELP BAR -->
</template>

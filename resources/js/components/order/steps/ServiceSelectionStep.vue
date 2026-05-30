<script setup>
const props = defineProps({
    form: Object,
});

import { Layers3, FileText, Check } from 'lucide-vue-next';

const emit = defineEmits(['selectService']);

const services = [
    {
        key: 'aerial',
        title: 'Aerial Measurement',
        subtitle: 'I have the address',
        description:
            'Get accurate roof measurements using our aerial technology.',
        image: '/images/aerial.jpg',
        badge: 'Recommended',
        icon: Layers3,
    },

    {
        key: 'blueprint',
        title: 'Blueprint Takeoff',
        subtitle: 'I have plans',
        description:
            'Upload your plans and get precise measurements and materials.',
        image: '/images/blueprint.jpg',
        badge: 'Professional',
        icon: FileText,
    },
];

const selectService = (service) => {
    emit('selectService', service);
    setTimeout(() => {
        window.scrollTo({
            top: 900,
            behavior: 'smooth',
        });
    }, 250);
};

const isSelected = (key) => {
    return props.form.order_type === key;
};
</script>

<template>
    <div class="mx-auto max-w-7xl">
        <!-- HEADER -->
        <div class="mb-8 text-center">
            <h1 class="text-4xl font-bold tracking-tight text-white">
                What service do you need?
            </h1>

            <p class="mt-2 text-sm text-gray-400">
                Choose the option that best matches your project.
            </p>
        </div>

        <!-- SERVICES -->
        <div class="grid items-stretch gap-6 lg:grid-cols-2">
            <div
                v-for="service in services"
                :key="service.key"
                @click="selectService(service.key)"
                class="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[22px] border transition-all duration-300"
                :class="
                    isSelected(service.key)
                        ? 'border-blue-500 shadow-[0_0_25px_rgba(37,99,235,0.18)]'
                        : 'border-white/10 hover:border-blue-500/40'
                "
            >
                <!-- IMAGE -->
                <div class="relative h-[220px] overflow-hidden">
                    <img
                        :src="service.image"
                        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <!-- OVERLAY -->
                    <div
                        class="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/80 to-transparent"
                    ></div>

                    <!-- BADGE -->
                    <div
                        class="absolute top-4 left-4 z-20 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur-xl"
                    >
                        {{ service.badge }}
                    </div>

                    <!-- CHECK -->
                    <div
                        class="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-300"
                        :class="
                            isSelected(service.key)
                                ? 'border-blue-400 bg-blue-500 shadow-[0_0_14px_rgba(37,99,235,0.35)]'
                                : 'border-white/30 bg-black/20'
                        "
                    >
                        <Check
                            v-if="isSelected(service.key)"
                            class="h-4 w-4 text-white"
                        />
                    </div>
                </div>

                <!-- CONTENT -->
                <div
                    class="relative flex flex-1 flex-col bg-[#081120] px-7 py-5 text-center"
                >
                    <!-- TITLE -->
                    <h2
                        class="text-[26px] font-semibold tracking-tight text-white"
                    >
                        {{ service.title }}
                    </h2>

                    <!-- SUBTITLE -->
                    <p class="text-md mt-1 text-blue-300">
                        {{ service.subtitle }}
                    </p>

                    <!-- DIVIDER -->
                    <div class="mx-auto mt-4 h-px w-28 bg-white/10"></div>

                    <!-- DESCRIPTION -->
                    <p
                        class="text-md mx-auto mt-4 max-w-md leading-6 text-gray-400"
                    >
                        {{ service.description }}
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

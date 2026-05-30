<script setup>
import SelectedCheck from '@/components/SelectedCheck.vue';

const props = defineProps({
    form: Object,
    toggleExtra: Function,
    getAddonPrice: Function,
});

const extras = [
    {
        key: 'gutter',
        title: 'Gutter Measurements',
        description: 'Add gutter measurements to your report',
    },

    {
        key: 'soffit_fascia',
        title: 'Soffit Measurements',
        description: 'Add soffit measurements to your report',
    },
];
</script>

<template>
    <div v-if="form.report_type" class="mt-8">
        <div class="mt-10 mb-6 text-left">
            <h2 class="text-xl font-semibold text-white">
                Add gutter, soffit & fascia measurements
            </h2>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
            <div
                v-for="extra in extras"
                :key="extra.key"
                @click="toggleExtra(extra.key)"
                class="relative rounded-xl border p-6 transition-all"
                :class="
                    form[extra.key]
                        ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-400'
                        : 'border-gray-700 hover:border-gray-500'
                "
            >
                <!-- CHECK -->
                <SelectedCheck v-if="form[extra.key]" />

                <div class="flex items-center justify-between">
                    <!-- LEFT -->
                    <div class="flex-1 text-start">
                        <h3 class="text-lg font-semibold text-white">
                            {{ extra.title }}
                        </h3>

                        <p class="mt-1 text-sm text-gray-400">
                            {{ extra.description }}
                        </p>
                    </div>

                    <!-- PRICE -->
                    <div
                        class="ml-6 flex items-center justify-center self-stretch"
                    >
                        <span class="text-xl font-bold text-white">
                            +${{
                                props.getAddonPrice(
                                    extra.key === 'soffit_fascia'
                                        ? 'soffit'
                                        : extra.key,
                                )
                            }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

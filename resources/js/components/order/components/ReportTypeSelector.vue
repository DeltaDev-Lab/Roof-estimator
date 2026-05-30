<script setup>
import SelectedCheck from '@/components/SelectedCheck.vue';

const props = defineProps({
    form: Object,
    selectReport: Function,
    reportClass: Function,
    getPrice: Function,
});

const reportTypes = [
    {
        key: 'rapid',
        title: 'Rapid Report',
        description: 'Essential area & pitch measurements',
        sample: true,
    },

    {
        key: 'premium',
        title: 'Premium Report',
        description: 'Complete roof analysis & breakdown',
        sample: true,
    },
];
</script>
<template>
    <!-- REPORT TYPE (solo aparece si ya eligió size) -->
    <div v-if="form.roof_size" class="mt-10 transition-all">
        <div class="mt-10 mb-6 text-start">
            <h2 class="text-xl font-semibold text-white">Select Report Type</h2>

            <p class="mt-1 text-sm text-muted-foreground">
                Choose the report package that best fits your project.
            </p>
        </div>

        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <!-- RAPID -->
            <div
                v-for="report in reportTypes"
                :key="report.key"
                @click="selectReport(report.key)"
                class="relative flex items-center justify-between rounded-2xl p-5 pr-10"
                :class="reportClass(report.key)"
            >
                <!-- CHECK -->
                <SelectedCheck v-if="form.report_type === report.key" />

                <!-- CONTENT -->
                <div class="text-start">
                    <h4 class="text-lg font-bold">
                        {{ report.title }}
                    </h4>

                    <p class="text-sm text-gray-500">
                        {{ report.description }}
                    </p>

                    <button
                        v-if="report.sample"
                        type="button"
                        class="mt-3 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                    >
                        View Sample
                    </button>
                </div>

                <!-- PRICE -->
                <div
                    v-if="form.roof_size"
                    class="text-2xl font-bold tracking-tight text-white"
                >
                    ${{ getPrice(report.key) }}
                </div>
            </div>
        </div>
    </div>
</template>

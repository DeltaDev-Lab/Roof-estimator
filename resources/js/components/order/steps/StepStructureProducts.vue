<script setup>
import SizeSelector from '@/components/order/components/SizeSelector.vue';
import ReportTypeSelector from '@/components/order/components/ReportTypeSelector.vue';
import SelectedCheck from '@/components/SelectedCheck.vue';
import ExtraMeasurements from '@/components/order/components/ExtraMeasurements.vue';
import QuickAccessProductsSection from '@/components/order/components/QuickAccessProductsSection.vue';

const props = defineProps({
    form: Object,
    selectSize: Function,
    selectReport: Function,
    cardClass: Function,
    reportClass: Function,
    getPrice: Function,
    toggleExtra: Function,
    getAddonPrice: Function,
    canContinue: Boolean,
});

const emit = defineEmits(['next', 'back']);
</script>

<template>
    <div class="mb-4 text-red-400">
        {{ props.form.workflow_mode }}
    </div>
    <div class="text-center">
        <!-- STANDARD WORKFLOW -->
        <div v-if="form.workflow_mode === 'standard'">
            <!-- Size of Structure -->
            <SizeSelector
                :form="form"
                :selectSize="selectSize"
                :cardClass="cardClass"
            />

            <ReportTypeSelector
                v-if="form.roof_size"
                :form="form"
                :selectReport="selectReport"
                :reportClass="reportClass"
                :getPrice="props.getPrice"
            />

            <ExtraMeasurements
                v-if="form.report_type"
                :form="form"
                :toggleExtra="toggleExtra"
                :get-addon-price="props.getAddonPrice"
            />
        </div>

        <!-- QUICK ACCESS WORKFLOW -->
        <div v-else-if="form.workflow_mode === 'quick-access'">
            <SizeSelector
                :form="form"
                :selectSize="selectSize"
                :cardClass="cardClass"
            />
            <QuickAccessProductsSection
                :form="form"
                :getPrice="props.getPrice"
                :get-addon-price="props.getAddonPrice"
            />
        </div>

        <!-- BOTONES -->
        <div class="mt-10 grid grid-cols-2 gap-4">
            <button @click="emit('back')" class="btn-back">Back</button>

            <button
                :disabled="!props.canContinue"
                @click="emit('next')"
                class="btn-next"
            >
                Continue
            </button>
        </div>
    </div>
</template>

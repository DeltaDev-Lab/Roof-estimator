<script setup>
import MapSelector from '@/components/MapSelector.vue';
import OrderDetailsForm from './OrderDetailsForm.vue';
import { ref } from 'vue';
import BlueprintUploader from '@/components/BlueprintUploader.vue';
import SelectedCheck from '@/components/SelectedCheck.vue';
import ServiceSelectionStep from '@/components/order/steps/ServiceSelectionStep.vue';
import StepWelcome from '@/components/order/steps/StepWelcome.vue';
import StepStructureProducts from '@/components/order/steps/StepStructureProducts.vue';

const mapRef = ref(null);

const props = defineProps({
    form: Object,
    step: Number,
    selectSize: Function,
    selectReport: Function,
    cardClass: Function,
    reportClass: Function,
    getPrice: Function,
    toggleExtra: Function,
    getAddonPrice: Function,
    canContinue: Boolean,
});

const emit = defineEmits([
    'next',
    'back',
    'toggleExtra',
    'updateLocation',
    'submit',
    'quickAccess',
]);

const handleFilesUpdate = (files) => {
    props.form.files = files;
};

const extraClass = (active) => {
    return [
        'p-5 border rounded-xl cursor-pointer transition',
        active
            ? 'border-green-500 bg-green-500/10 ring-2 ring-green-400'
            : 'border-gray-700 bg-gray-900 hover:border-gray-500 text-gray-300',
    ];
};
</script>

<template>
    <!-- STEP 0 -->
    <StepWelcome
        v-if="step === 0"
        @startOrder="emit('next')"
        @quickAccess="emit('quickAccess', $event)"
    />

    <!-- STEP 1 -->
    <StepStructureProducts
        v-if="step === 1"
        :form="form"
        :selectSize="selectSize"
        :selectReport="selectReport"
        :cardClass="cardClass"
        :reportClass="reportClass"
        :getPrice="getPrice"
        :toggleExtra="toggleExtra"
        :getAddonPrice="getAddonPrice"
        :canContinue="canContinue"
        @next="emit('next')"
        @back="emit('back')"
    />

    <!-- STEP 2 (DINÁMICO) -->
    <div v-if="step === 2" class="space-y-6">
        <ServiceSelectionStep
            :form="form"
            @selectService="emit('selectService', $event)"
        />

        <!-- AERIAL FLOW -->
        <div v-if="form.order_type === 'aerial'">
            <MapSelector
                v-if="step === 2"
                :address="form.address"
                :form="form"
                :showStructuresModal="props.showStructuresModal"
                :structures="form.structures"
                @toggleStructure="props.toggleStructure"
                @closeStructuresModal="props.closeStructuresModal"
                @updateLocation="emit('updateLocation', $event)"
                @confirmProperty="form.confirmed = true"
            />
        </div>

        <!-- BLUEPRINT -->
        <div v-else-if="form.order_type === 'blueprint'">
            <BlueprintUploader
                :files="form.files"
                @update-files="handleFilesUpdate"
            />
        </div>

        <div class="mt-10 grid grid-cols-2 gap-4">
            <button @click="emit('back')" class="btn-back">Back</button>

            <button
                :disabled="!form.order_type"
                @click="emit('next')"
                class="btn-next disabled:cursor-not-allowed disabled:opacity-40"
            >
                Continue
            </button>
        </div>
    </div>

    <!-- STEP 3 -->
    <div v-if="step === 3">
        <OrderDetailsForm :form="form" />

        <div class="mt-10 grid grid-cols-2 gap-4">
            <button @click="emit('back')" class="btn-back">Back</button>

            <button @click="emit('submit')" class="btn-next">
                Submit Order
            </button>
        </div>
    </div>
</template>

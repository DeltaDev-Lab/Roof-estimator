<script setup>
import { ref, computed } from 'vue';
import axios from 'axios';

import WizardSteps from '@/components/WizardSteps.vue';
import OrderSummary from '@/components/OrderSummary.vue';
import ValidationModal from '@/components/ValidationModal.vue';
import OrderProcessingModal from '@/components/OrderProcessingModal.vue';
import ProgressBar from '@/components/order/ProgressBar.vue';

import { useOrderForm } from '@/composables/useOrderForm';
import { usePricing } from '@/composables/usePricing';
import { useValidation } from '@/composables/useValidation';
import { useWizard } from '@/composables/useWizard';
import { useCardStyles } from '@/composables/useCardStyles';
import { useFormData } from '@/composables/useFormData';

/*
|--------------------------------------------------------------------------
| FORM
|--------------------------------------------------------------------------
*/

const { form } = useOrderForm();

const { buildFormData } = useFormData(form);

/*
|--------------------------------------------------------------------------
| PRICING
|--------------------------------------------------------------------------
*/

const { price, basePrice, getPrice, getAddonPrice } = usePricing(form);

/*
|--------------------------------------------------------------------------
| CARD STYLES
|--------------------------------------------------------------------------
*/

const { cardClass, reportClass } = useCardStyles(form);

/*
|--------------------------------------------------------------------------
| STEP
|--------------------------------------------------------------------------
*/

const step = ref(0);

/*
|--------------------------------------------------------------------------
| VALIDATION
|--------------------------------------------------------------------------
*/

const { canContinue } = useValidation(form, step);

/*
|--------------------------------------------------------------------------
| WIZARD
|--------------------------------------------------------------------------
*/

const { next, back } = useWizard(form, step, canContinue);

/*
|--------------------------------------------------------------------------
| MODALS
|--------------------------------------------------------------------------
*/

const showValidationModal = ref(false);

const validationMessage = ref('');

const showProcessingModal = ref(false);

const orderSuccess = ref(false);

/*
|--------------------------------------------------------------------------
| HANDLE NEXT
|--------------------------------------------------------------------------
*/

const handleNext = () => {
    /*
    |--------------------------------------------------------------------------
    | STEP 3 VALIDATIONS
    |--------------------------------------------------------------------------
    */

    if (step.value === 2) {
        /*
        |--------------------------------------------------------------------------
        | AERIAL FLOW
        |--------------------------------------------------------------------------
        */

        if (form.value.order_type === 'aerial') {
            if (!form.value.confirmed) {
                validationMessage.value =
                    'Please confirm your property location before continuing.';

                showValidationModal.value = true;

                return;
            }

            if (!form.value.structures.length) {
                validationMessage.value =
                    'Please select at least one structure for the report.';

                showValidationModal.value = true;

                return;
            }
        }

        /*
        |--------------------------------------------------------------------------
        | BLUEPRINT FLOW
        |--------------------------------------------------------------------------
        */

        if (form.value.order_type === 'blueprint') {
            if (!form.value.files.length) {
                validationMessage.value =
                    'Please upload at least one blueprint file before continuing.';

                showValidationModal.value = true;

                return;
            }
        }
    }

    /*
    |--------------------------------------------------------------------------
    | STEP 4 VALIDATIONS
    |--------------------------------------------------------------------------
    */

    if (step.value === 3) {
        if (!form.value.name) {
            validationMessage.value =
                'Please enter the home owner or job name.';

            showValidationModal.value = true;

            return;
        }

        if (!form.value.email) {
            validationMessage.value =
                'Please enter at least one email recipient.';

            showValidationModal.value = true;

            return;
        }
    }

    next();

    window.scrollTo({
        top: 0,
        behavior: 'smooth',
    });
};

/*
|--------------------------------------------------------------------------
| SERVICE SELECTION
|--------------------------------------------------------------------------
*/

const selectService = (type) => {
    form.value.order_type = type;
};

const handleQuickAccess = (product) => {
    form.value.workflow_mode = 'quick-access';

    form.value.quick_product = product;

    form.value.roof_size = 'small';
    form.value.report_type = 'rapid';
    form.value.selected_products = [
        {
            key: product,
            title: product.charAt(0).toUpperCase() + product.slice(1),
        },
    ];

    step.value = 1;
    setTimeout(() => {
        window.scrollTo({
            top: 700,
            behavior: 'smooth',
        });
    }, 400);
};

/*
|--------------------------------------------------------------------------
| SELECT SIZE
|--------------------------------------------------------------------------
*/

const selectSize = (size) => {
    form.value.roof_size = size;

    /*
    |--------------------------------------------------------------------------
    | STANDARD AUTO RAPID
    |--------------------------------------------------------------------------
    */

    if (form.value.workflow_mode === 'standard' && !form.value.report_type) {
        form.value.report_type = 'rapid';

        const roofExists = form.value.selected_products.some(
            (item) => item.key === 'roof',
        );

        if (!roofExists) {
            form.value.selected_products.push({
                key: 'roof',

                title: 'Roof',
            });
        }
    }
};

/*
|--------------------------------------------------------------------------
| SELECT REPORT
|--------------------------------------------------------------------------
*/

const selectReport = (type) => {
    form.value.report_type = type;

    /*
    |--------------------------------------------------------------------------
    | AUTO ADD ROOF
    |--------------------------------------------------------------------------
    */

    const roofExists = form.value.selected_products.some(
        (item) => item.key === 'roof',
    );

    if (!roofExists) {
        form.value.selected_products.push({
            key: 'roof',

            title: 'Roof',
        });
    }
};

/*
|--------------------------------------------------------------------------
| TOGGLE EXTRA
|--------------------------------------------------------------------------
*/

const toggleExtra = (type) => {
    /*
    |--------------------------------------------------------------------------
    | TOGGLE BOOLEAN
    |--------------------------------------------------------------------------
    */

    form.value[type] = !form.value[type];

    /*
    |--------------------------------------------------------------------------
    | MAP PRODUCT
    |--------------------------------------------------------------------------
    */

    const productMap = {
        gutter: {
            key: 'gutter',

            title: 'Gutter',
        },

        soffit_fascia: {
            key: 'soffit',

            title: 'Soffit',
        },
    };

    const product = productMap[type];

    /*
    |--------------------------------------------------------------------------
    | REMOVE
    |--------------------------------------------------------------------------
    */

    if (!form.value[type]) {
        form.value.selected_products = form.value.selected_products.filter(
            (item) => item.key !== product.key,
        );

        return;
    }

    /*
    |--------------------------------------------------------------------------
    | ADD
    |--------------------------------------------------------------------------
    */

    const exists = form.value.selected_products.some(
        (item) => item.key === product.key,
    );

    if (!exists) {
        form.value.selected_products.push({
            key: product.key,

            title: product.title,
        });
    }
};

/*
|--------------------------------------------------------------------------
| UPDATE LOCATION
|--------------------------------------------------------------------------
*/

const updateLocation = (data) => {
    form.value.lat = data.lat;

    form.value.lng = data.lng;

    form.value.coordinates = `${data.lat},${data.lng}`;

    form.value.address = data.address;
};

/*
|--------------------------------------------------------------------------
| SUBMIT
|--------------------------------------------------------------------------
*/

const submit = async () => {
    /*
    |--------------------------------------------------------------------------
    | STEP 4 VALIDATIONS
    |--------------------------------------------------------------------------
    */

    if (!form.value.name) {
        validationMessage.value = 'Please enter the home owner or job name.';

        showValidationModal.value = true;

        return;
    }

    if (!form.value.email) {
        validationMessage.value = 'Please enter at least one email recipient.';

        showValidationModal.value = true;

        return;
    }

    /*
    |--------------------------------------------------------------------------
    | PROCESSING MODAL
    |--------------------------------------------------------------------------
    */

    showProcessingModal.value = true;

    orderSuccess.value = false;

    const formData = buildFormData();

    try {
        /*
    |--------------------------------------------------------------------------
    | MINIMUM LOADING DELAY
    |--------------------------------------------------------------------------
    */

        await Promise.all([
            axios.post('/api/orders', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }),

            new Promise((resolve) => setTimeout(resolve, 2000)),
        ]);

        /*
    |--------------------------------------------------------------------------
    | SUCCESS STATE
    |--------------------------------------------------------------------------
    */

        orderSuccess.value = true;

        /*
    |--------------------------------------------------------------------------
    | REDIRECT AFTER 5 SECONDS
    |--------------------------------------------------------------------------
    */

        setTimeout(() => {
            window.location.href = '/orders';
        }, 4000);
    } catch (e) {
        /*
    |--------------------------------------------------------------------------
    | ERROR
    |--------------------------------------------------------------------------
    */

        showProcessingModal.value = false;

        orderSuccess.value = false;

        console.log(e.response.data);
    }
};
</script>

<template>
    <div
        class="max-w-8xl mx-auto grid min-h-screen w-full items-start gap-8 bg-gray-950 p-8 text-white"
        :class="step === 0 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'"
    >
        <!-- LEFT -->
        <div class="space-y-6 lg:col-span-2">
            <!-- PROGRESS -->
            <ProgressBar v-if="step !== 0" :step="step" />

            <!-- WIZARD -->
            <WizardSteps
                :form="form"
                :step="step"
                @next="handleNext"
                @back="back"
                @selectService="selectService"
                :toggleExtra="toggleExtra"
                @updateLocation="updateLocation"
                :selectSize="selectSize"
                :selectReport="selectReport"
                :cardClass="cardClass"
                :reportClass="reportClass"
                :getPrice="getPrice"
                @submit="submit"
                @quickAccess="handleQuickAccess"
                :getAddonPrice="getAddonPrice"
                :canContinue="canContinue"
            />
        </div>

        <!-- RIGHT -->
        <div
            v-if="step !== 0"
            style="
                position: sticky;
                top: 24px;
                align-self: start;
                height: fit-content;
            "
        >
            <OrderSummary
                :form="form"
                :price="price"
                :basePrice="basePrice"
                :getAddonPrice="getAddonPrice"
            />
        </div>

        <!-- VALIDATION MODAL -->
        <ValidationModal
            :show="showValidationModal"
            title="Incomplete Step"
            :message="validationMessage"
            @close="showValidationModal = false"
        />

        <!-- PROCESSING MODAL -->
        <OrderProcessingModal
            :show="showProcessingModal"
            :success="orderSuccess"
            :order-type="form.order_type"
        />
    </div>
</template>

import { computed } from 'vue';

export function useValidation(form, step) {
    const canContinue = computed(() => {
        /*
        |--------------------------------------------------------------------------
        | STEP 1 - PRODUCTS
        |--------------------------------------------------------------------------
        */

        if (step.value === 1) {
            return (
                form.value.roof_size && form.value.selected_products.length > 0
            );
        }

        /*
        |--------------------------------------------------------------------------
        | STEP 2 - PROPERTY INPUT
        |--------------------------------------------------------------------------
        */

        if (step.value === 2) {
            if (form.value.order_type === 'aerial') {
                return form.value.address;
            }

            if (form.value.order_type === 'blueprint') {
                return form.value.files.length > 0;
            }

            return false;
        }

        /*
        |--------------------------------------------------------------------------
        | STEP 3 - ORDER DETAILS
        |--------------------------------------------------------------------------
        */

        if (step.value === 3) {
            return form.value.name && form.value.email;
        }

        return true;
    });

    return {
        canContinue,
    };
}

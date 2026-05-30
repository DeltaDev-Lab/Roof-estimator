import { ref } from 'vue';

export function useWizard(form, step, canContinue) {
    /*
 


    /*
    |--------------------------------------------------------------------------
    | NEXT
    |--------------------------------------------------------------------------
    */

    const next = () => {
        if (canContinue.value) {
            step.value++;
        }
    };

    /*
    |--------------------------------------------------------------------------
    | BACK
    |--------------------------------------------------------------------------
    */

    const back = () => {
        /*
    |--------------------------------------------------------------------------
    | RESET WHEN RETURNING TO WELCOME
    |--------------------------------------------------------------------------
    */

        if (step.value === 1) {
            form.value.order_type = '';

            form.value.roof_size = '';

            form.value.report_type = '';

            form.value.gutter = false;

            form.value.soffit_fascia = false;

            form.value.selected_products = [];

            form.value.address = '';

            form.value.coordinates = '';

            form.value.lat = '';

            form.value.lng = '';

            form.value.confirmed = false;

            form.value.structures = [];

            form.value.files = [];

            form.value.workflow_mode = 'standard';

            form.value.quick_product = null;

            form.value.quick_access_initialized = false;
        }

        step.value--;
    };

    return {
        step,
        next,
        back,
    };
}

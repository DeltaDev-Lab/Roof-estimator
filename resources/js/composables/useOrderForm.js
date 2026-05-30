import { ref } from 'vue';

export function useOrderForm() {
    const form = ref({
        order_type: '',
        report_type: '',
        roof_size: '',
        roof_pitch: 'Calculate It',
        delivery_speed: 'no',
        output_formats: ['pdf'],
        address: '',
        file: null,
        files: [],
        name: '',
        email: '',
        project_notes: '',

        gutter: false,
        soffit_fascia: false,

        confirmed: false,

        structures: [],

        selected_products: [],

        lat: null,
        lng: null,

        hasSeenConfirmationModal: false,

        coordinates: '',

        workflow_mode: 'standard',

        quick_product: null,
    });

    return {
        form,
    };
}

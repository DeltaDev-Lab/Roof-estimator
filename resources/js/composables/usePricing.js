import { computed } from 'vue';

export function usePricing(form) {
    /*
    |--------------------------------------------------------------------------
    | PRICING TABLE
    |--------------------------------------------------------------------------
    */

    const pricing = {
        small: {
            rapid: 15,
            premium: 25,
        },

        medium: {
            rapid: 25,
            premium: 45,
        },

        large: {
            rapid: 'Custom',
            premium: 'Custom',
        },
    };

    /*
    |--------------------------------------------------------------------------
    | ADDONS PRICING
    |--------------------------------------------------------------------------
    */

    const addonsPricing = {
        small: {
            gutter: 10,
            soffit: 10,
        },

        medium: {
            gutter: 20,
            soffit: 20,
        },

        large: {
            gutter: 'Custom',
            soffit: 'Custom',
        },
    };
    /*
    |--------------------------------------------------------------------------
    | HELPERS
    |--------------------------------------------------------------------------
    */

    const hasRoofProduct = () => {
        return form.value.selected_products.some(
            (product) => product.key === 'roof',
        );
    };

    /*
    |--------------------------------------------------------------------------
    | TOTAL PRICE
    |--------------------------------------------------------------------------
    */

    const price = computed(() => {
        const size = form.value.roof_size;

        const report = form.value.report_type;

        if (!size) return null;

        /*
        |--------------------------------------------------------------------------
        | ROOF BASE
        |--------------------------------------------------------------------------
        */

        let base = 0;

        // ONLY ADD ROOF PRICE
        // IF ROOF EXISTS
        if (hasRoofProduct() && report) {
            base = pricing[size]?.[report];

            if (base === 'Custom') {
                return 'Custom';
            }
        }

        /*
        |--------------------------------------------------------------------------
        | ADDONS
        |--------------------------------------------------------------------------
        */

        let addonsTotal = 0;

        form.value.selected_products.forEach((product) => {
            if (product.key !== 'roof') {
                addonsTotal += addonsPricing[size]?.[product.key] || 0;
            }
        });

        /*
        |--------------------------------------------------------------------------
        | EMPTY STATE
        |--------------------------------------------------------------------------
        */

        if (!hasRoofProduct() && addonsTotal === 0) {
            return null;
        }

        return base + addonsTotal;
    });

    /*
    |--------------------------------------------------------------------------
    | BASE PRICE
    |--------------------------------------------------------------------------
    */

    const basePrice = computed(() => {
        const size = form.value.roof_size;

        const report = form.value.report_type;

        if (!size || !report || !hasRoofProduct()) {
            return null;
        }

        return pricing[size]?.[report];
    });

    /*
    |--------------------------------------------------------------------------
    | GET REPORT PRICE
    |--------------------------------------------------------------------------
    */

    const getPrice = (reportType) => {
        const size = form.value.roof_size;

        if (!size) return '';

        return pricing[size]?.[reportType] ?? '';
    };

    /*
    |--------------------------------------------------------------------------
    | GET ADDON PRICE
    |--------------------------------------------------------------------------
    */

    const getAddonPrice = (key) => {
        const size = form.value.roof_size;

        if (!size) return 0;

        return addonsPricing[size]?.[key] || 0;
    };

    return {
        price,
        basePrice,
        getPrice,
        getAddonPrice,
    };
}

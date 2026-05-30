<script setup>
import { computed } from 'vue';

import {
    MapPin,
    ShieldCheck,
    Package2,
    Layers3,
    FileText,
} from 'lucide-vue-next';

const props = defineProps({
    form: Object,
    price: [Number, String],
    basePrice: [Number, String],
    getAddonPrice: Function,
});

/*
|--------------------------------------------------------------------------
| HELPERS
|--------------------------------------------------------------------------
*/

const roofProduct = computed(() => {
    return props.form.selected_products.find((item) => item.key === 'roof');
});

const addons = computed(() => {
    return props.form.selected_products.filter((item) => item.key !== 'roof');
});

/*
|--------------------------------------------------------------------------
| PRODUCT PRICE
|--------------------------------------------------------------------------
*/

const getProductPrice = (product) => {
    // ROOF
    if (product.key === 'roof') {
        return props.basePrice || 0;
    }

    // ADDONS
    return props.getAddonPrice(product.key);
};

/*
|--------------------------------------------------------------------------
| HAS PRODUCTS
|--------------------------------------------------------------------------
*/

const hasProducts = computed(() => {
    return props.form.selected_products.length > 0;
});
</script>

<template>
    <div
        class="h-fit overflow-hidden rounded-3xl border border-white/10 bg-[#081120] shadow-2xl"
    >
        <!-- HEADER -->
        <div class="border-b border-white/5 p-6">
            <h3 class="text-2xl font-semibold text-white">Order Summary</h3>

            <p class="mt-1 text-sm text-gray-400">
                Review your order before continuing.
            </p>
        </div>

        <div class="space-y-5 p-6">
            <!-- PROPERTY -->
            <div
                v-if="form.confirmed && form.address"
                class="rounded-2xl border border-green-500/10 bg-green-500/5 p-5"
            >
                <!-- TOP -->
                <div class="flex items-center gap-2">
                    <div
                        class="flex h-9 w-9 items-center justify-center rounded-xl bg-green-500/10"
                    >
                        <MapPin class="h-4 w-4 text-green-400" />
                    </div>

                    <div>
                        <p class="text-sm font-semibold text-white">
                            Property Confirmed
                        </p>

                        <div
                            class="mt-1 flex items-center gap-1 text-xs text-green-400"
                        >
                            <ShieldCheck class="h-3.5 w-3.5" />

                            Verified location
                        </div>
                    </div>
                </div>

                <!-- ADDRESS -->
                <p class="mt-4 text-sm leading-6 text-gray-300">
                    {{ form.address }}
                </p>
            </div>

            <!-- CONFIGURATION -->
            <div
                v-if="form.roof_size"
                class="rounded-2xl border border-white/5 bg-white/[0.03] p-5"
            >
                <!-- TITLE -->
                <div class="mb-5 flex items-center gap-2">
                    <div
                        class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10"
                    >
                        <Layers3 class="h-4 w-4 text-blue-400" />
                    </div>

                    <div>
                        <p class="text-sm font-semibold text-white">
                            Configuration
                        </p>

                        <p class="text-xs text-gray-400">Project settings</p>
                    </div>
                </div>

                <!-- ITEMS -->
                <div class="space-y-3">
                    <!-- SIZE -->
                    <div
                        class="flex items-center justify-between rounded-xl border border-white/5 bg-black/20 px-3 py-2"
                    >
                        <p
                            class="text-sm font-semibold tracking-wide text-gray-500 uppercase"
                        >
                            Structure Size
                        </p>

                        <p class="text-sm font-semibold text-white capitalize">
                            {{ form.roof_size }}
                        </p>
                    </div>

                    <!-- REPORT -->
                    <div
                        v-if="roofProduct"
                        class="flex items-center justify-between rounded-xl border border-white/5 bg-black/20 px-3 py-2"
                    >
                        <p
                            class="text-sm font-semibold tracking-wide text-gray-500 uppercase"
                        >
                            Report Type
                        </p>

                        <p class="text-sm font-semibold text-white capitalize">
                            {{ form.report_type }}
                        </p>
                    </div>
                </div>
            </div>

            <!-- PRODUCTS -->
            <div
                v-if="hasProducts"
                class="rounded-2xl border border-white/5 bg-white/[0.03] p-5"
            >
                <!-- TITLE -->
                <div class="mb-5 flex items-center gap-2">
                    <div
                        class="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/10"
                    >
                        <Package2 class="h-4 w-4 text-purple-400" />
                    </div>

                    <div>
                        <p class="text-sm font-semibold text-white">
                            Selected Products
                        </p>

                        <p class="text-xs text-gray-400">
                            Included in this order
                        </p>
                    </div>
                </div>

                <!-- PRODUCT LIST -->
                <div class="space-y-3">
                    <div
                        v-for="product in form.selected_products"
                        :key="product.key"
                        class="flex items-center justify-between rounded-xl border border-white/5 bg-black/20 px-4 py-3"
                    >
                        <!-- LEFT -->
                        <div class="flex items-center gap-3">
                            <div
                                class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5"
                            >
                                <FileText class="h-4 w-4 text-gray-300" />
                            </div>

                            <div>
                                <p class="font-medium text-white">
                                    {{ product.title }}
                                    Measurement
                                </p>

                                <p class="text-xs text-gray-400 capitalize">
                                    {{
                                        product.key === 'roof'
                                            ? form.report_type + ' report'
                                            : 'Additional addon'
                                    }}
                                </p>
                            </div>
                        </div>

                        <!-- PRICE -->
                        <span class="text-sm font-semibold text-white">
                            ${{ getProductPrice(product) }}
                        </span>
                    </div>
                </div>
            </div>

            <!-- TOTAL -->
            <div
                class="rounded-2xl border border-blue-500/10 bg-blue-500/[0.04] p-5"
            >
                <div class="flex items-end justify-between">
                    <div>
                        <p class="text-md font-medium text-white">
                            Estimated Total
                        </p>

                        <p class="mt-1 text-sm text-gray-500">
                            Final pricing may vary for custom projects.
                        </p>
                    </div>

                    <div
                        class="text-right text-3xl font-bold tracking-tight text-blue-400"
                    >
                        <span v-if="hasProducts && price && price !== 'Custom'">
                            ${{ price }}
                        </span>

                        <span v-else-if="hasProducts && price === 'Custom'">
                            Custom
                        </span>

                        <span v-else> — </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { Trash2 } from 'lucide-vue-next';

const props = defineProps({
    form: Object,
    getPrice: Function,
    getAddonPrice: Function,
});

/*
|--------------------------------------------------------------------------
| QUICK ACCESS
|--------------------------------------------------------------------------
*/

const quickAccessMap = {
    gutter: {
        key: 'gutter',
        title: 'Gutter',
        image: '/images/gutter-icon.png',
        imageClass: 'h-8 w-8 scale-[2.2]',
    },

    soffit: {
        key: 'soffit',
        title: 'Soffit',
        image: '/images/soffit-icon.png',
        imageClass: 'h-8 w-8 scale-[2.3]',
    },

    roof: {
        key: 'roof',
        title: 'Roof',
        image: '/images/roof-icon.png',
        imageClass: 'h-8 w-8 scale-[1.9]',
    },
};

/*
|--------------------------------------------------------------------------
| INITIAL QUICK PRODUCT
|--------------------------------------------------------------------------
*/

if (
    !props.form.quick_access_initialized &&
    !props.form.selected_products.length &&
    props.form.quick_product
) {
    const product = quickAccessMap[props.form.quick_product];

    props.form.selected_products.push(product);

    // AUTO RAPID FOR ROOF
    if (props.form.quick_product === 'roof') {
        props.form.report_type = 'rapid';
    }
    props.form.quick_access_initialized = true;
}

/*
|--------------------------------------------------------------------------
| PRODUCTS
|--------------------------------------------------------------------------
*/

const relatedProducts = [
    {
        key: 'roof',
        title: 'Roof',
        type: 'report',
        image: '/images/roof-icon.png',
        imageClass: 'h-8 w-8 scale-[1.9]',
    },

    {
        key: 'soffit',
        title: 'Soffit',
        type: 'addon',
        image: '/images/soffit-icon.png',
        imageClass: 'h-8 w-8 scale-[2.3]',
    },

    {
        key: 'gutter',
        title: 'Gutter',
        type: 'addon',
        image: '/images/gutter-icon.png',
        imageClass: 'h-8 w-8 scale-[2.2]',
    },
];

/*
|--------------------------------------------------------------------------
| HELPERS
|--------------------------------------------------------------------------
*/

const isSelected = (key) => {
    return props.form.selected_products.some((item) => item.key === key);
};

/*
|--------------------------------------------------------------------------
| TOGGLE PRODUCT
|--------------------------------------------------------------------------
*/

const toggleProduct = (product, reportType = null) => {
    /*
    |--------------------------------------------------------------------------
    | ROOF
    |--------------------------------------------------------------------------
    */

    if (product.key === 'roof') {
        props.form.report_type = reportType;

        const roofExists = props.form.selected_products.some(
            (item) => item.key === 'roof',
        );

        // REMOVE ROOF
        if (roofExists) {
            props.form.selected_products = props.form.selected_products.filter(
                (item) => item.key !== 'roof',
            );

            return;
        }

        // ADD ROOF
        props.form.selected_products.push({
            key: 'roof',

            title: 'Roof',

            image: product.image,

            imageClass: product.imageClass,
        });

        return;
    }

    /*
    |--------------------------------------------------------------------------
    | ADDONS
    |--------------------------------------------------------------------------
    */

    const exists = props.form.selected_products.some(
        (item) => item.key === product.key,
    );

    // REMOVE
    if (exists) {
        props.form.selected_products = props.form.selected_products.filter(
            (item) => item.key !== product.key,
        );

        return;
    }

    // ADD
    props.form.selected_products.push({
        key: product.key,

        title: product.title,

        image: product.image,

        imageClass: product.imageClass,
    });
};

/*
|--------------------------------------------------------------------------
| REMOVE PRODUCT
|--------------------------------------------------------------------------
*/

const removeProduct = (product) => {
    props.form.selected_products = props.form.selected_products.filter(
        (item) => item.key !== product.key,
    );

    // RESET REPORT TYPE
    if (product.key === 'roof') {
        props.form.report_type = '';
    }
};

/*
|--------------------------------------------------------------------------
| PRODUCT PRICE
|--------------------------------------------------------------------------
*/

const getProductPrice = (product) => {
    if (product.key === 'roof') {
        return props.getPrice(props.form.report_type);
    }

    return props.getAddonPrice(product.key);
};
</script>
<template>
    <div class="mt-10 grid gap-6 lg:grid-cols-2">
        <!-- YOUR PRODUCTS -->
        <div class="rounded-3xl border border-white/10 bg-[#081120] p-6">
            <!-- HEADER -->
            <div class="mb-6">
                <h2 class="text-xl font-semibold text-white">
                    Your Products

                    <span class="text-gray-400"> (Selected) </span>
                </h2>
            </div>

            <!-- TABLE HEADER -->
            <div
                class="grid grid-cols-4 border-b border-white/10 pb-3 text-sm font-medium text-gray-400"
            >
                <div>Product</div>

                <div>Type</div>

                <div>Price</div>

                <div class="text-end">Action</div>
            </div>

            <!-- EMPTY -->
            <div
                v-if="form.selected_products.length === 0"
                class="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/5 px-6 py-14 text-center"
            >
                <div
                    class="flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10"
                >
                    <span class="text-2xl"> ⚠️ </span>
                </div>

                <h3 class="mt-5 text-lg font-semibold text-white">
                    No products selected
                </h3>

                <p class="mt-2 max-w-sm text-sm leading-6 text-gray-400">
                    Please select at least one product before continuing.
                </p>
            </div>

            <!-- PRODUCTS -->
            <div
                v-for="product in form.selected_products"
                :key="product.key"
                class="grid grid-cols-4 items-center border-b border-white/5 py-5"
            >
                <!-- PRODUCT -->
                <div class="flex items-center gap-3">
                    <div
                        class="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white/5"
                    >
                        <img :src="product.image" :class="product.imageClass" />
                    </div>

                    <span class="font-medium text-white">
                        {{ product.title }}
                    </span>
                </div>

                <!-- TYPE -->
                <div>
                    <span
                        v-if="product.key === 'roof'"
                        class="rounded-lg border border-blue-500/20 bg-blue-500/10 px-2 py-1 text-xs font-medium text-blue-400"
                    >
                        {{ form.report_type }}
                    </span>

                    <span
                        v-else
                        class="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs font-medium text-gray-300"
                    >
                        Addon
                    </span>
                </div>

                <!-- PRICE -->
                <div class="font-semibold text-white">
                    ${{ getProductPrice(product) }}
                </div>

                <!-- ACTION -->
                <div class="flex justify-end">
                    <button
                        @click="removeProduct(product)"
                        class="flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 transition hover:bg-red-500/10"
                    >
                        <Trash2 class="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>

        <!-- RELATED PRODUCTS -->
        <div class="rounded-3xl border border-white/10 bg-[#081120] p-6">
            <!-- HEADER -->
            <div class="mb-6">
                <h2 class="text-xl font-semibold text-white">
                    Related Products

                    <span class="text-gray-400">
                        (Add more to your order)
                    </span>
                </h2>
            </div>

            <div class="space-y-6">
                <!-- ROOF -->
                <div class="rounded-2xl border border-white/10 p-5">
                    <!-- TOP -->
                    <div class="mb-5 flex items-center gap-3">
                        <div
                            class="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white/5"
                        >
                            <img
                                src="/images/roof-icon.png"
                                class="h-8 w-8 scale-[1.9]"
                            />
                        </div>

                        <h3 class="text-lg font-semibold text-white">Roof</h3>
                    </div>

                    <!-- OPTIONS -->
                    <div class="flex gap-3">
                        <!-- RAPID -->
                        <button
                            @click="toggleProduct(relatedProducts[0], 'rapid')"
                            class="relative flex-1 rounded-xl border px-4 py-3 text-left transition"
                            :class="
                                isSelected('roof') &&
                                form.report_type === 'rapid'
                                    ? 'border-blue-500 bg-blue-500/10'
                                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                            "
                        >
                            <!-- RADIO -->
                            <div
                                v-if="
                                    isSelected('roof') &&
                                    form.report_type === 'rapid'
                                "
                                class="absolute top-4 right-4 flex h-5 w-5 items-center justify-center rounded-full border-2 border-blue-400"
                            >
                                <div
                                    class="h-2.5 w-2.5 rounded-full bg-blue-400"
                                ></div>
                            </div>

                            <div
                                v-else
                                class="absolute top-4 right-4 h-5 w-5 rounded-full border-2 border-gray-500"
                            ></div>

                            <p class="text-xs font-medium text-blue-300">
                                Rapid Report
                            </p>

                            <p class="mt-1 text-lg font-bold text-white">
                                ${{ getPrice('rapid') }}
                            </p>
                        </button>

                        <!-- PREMIUM -->
                        <button
                            @click="
                                toggleProduct(relatedProducts[0], 'premium')
                            "
                            class="relative flex-1 rounded-xl border px-4 py-3 text-left transition"
                            :class="
                                isSelected('roof') &&
                                form.report_type === 'premium'
                                    ? 'border-blue-500 bg-blue-500/10'
                                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                            "
                        >
                            <!-- RADIO -->
                            <div
                                v-if="
                                    isSelected('roof') &&
                                    form.report_type === 'premium'
                                "
                                class="absolute top-4 right-4 flex h-5 w-5 items-center justify-center rounded-full border-2 border-blue-400"
                            >
                                <div
                                    class="h-2.5 w-2.5 rounded-full bg-blue-400"
                                ></div>
                            </div>

                            <div
                                v-else
                                class="absolute top-4 right-4 h-5 w-5 rounded-full border-2 border-gray-500"
                            ></div>

                            <p class="text-xs font-medium text-gray-300">
                                Premium Report
                            </p>

                            <p class="mt-1 text-lg font-bold text-white">
                                ${{ getPrice('premium') }}
                            </p>
                        </button>
                    </div>
                </div>

                <!-- ADDONS -->
                <div class="rounded-2xl border border-white/10 p-5">
                    <div class="space-y-3">
                        <button
                            v-for="product in relatedProducts.filter(
                                (item) => item.type === 'addon',
                            )"
                            :key="product.key"
                            @click="toggleProduct(product)"
                            class="relative w-full rounded-2xl border p-4 text-left transition"
                            :class="
                                isSelected(product.key)
                                    ? 'border-blue-500 bg-blue-500/10'
                                    : 'border-white/10 bg-white/5 hover:border-blue-500/40 hover:bg-blue-500/5'
                            "
                        >
                            <!-- RADIO -->
                            <div
                                v-if="isSelected(product.key)"
                                class="absolute top-4 right-4 flex h-5 w-5 items-center justify-center rounded-full border-2 border-blue-400"
                            >
                                <div
                                    class="h-2.5 w-2.5 rounded-full bg-blue-400"
                                ></div>
                            </div>

                            <div
                                v-else
                                class="absolute top-4 right-4 h-5 w-5 rounded-full border-2 border-gray-500"
                            ></div>

                            <div class="flex items-center justify-between">
                                <!-- LEFT -->
                                <div class="flex items-center gap-3">
                                    <div
                                        class="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white/5"
                                    >
                                        <img
                                            :src="product.image"
                                            :class="product.imageClass"
                                        />
                                    </div>

                                    <div>
                                        <h3 class="font-semibold text-white">
                                            {{ product.title }}
                                        </h3>

                                        <p class="text-sm text-gray-400">
                                            Direct measurement addon
                                        </p>
                                    </div>
                                </div>

                                <!-- PRICE -->
                                <span
                                    class="pr-10 text-lg font-bold text-white"
                                >
                                    +${{ getProductPrice(product) }}
                                </span>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

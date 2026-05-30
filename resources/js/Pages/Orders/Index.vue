<script setup>
import { ref } from 'vue';

const props = defineProps({
    orders: Array,
});

const selectedOrder = ref(null);

const openOrder = (order) => {
    selectedOrder.value = order;
};

const closeOrder = () => {
    selectedOrder.value = null;
};
</script>

<template>
    <div class="min-h-screen bg-gray-950 p-8 text-white">
        <!-- HEADER -->
        <div class="mb-8">
            <h1 class="text-4xl font-bold">Orders Dashboard</h1>

            <p class="mt-2 text-gray-400">
                Manage and review incoming roofing orders.
            </p>
        </div>

        <!-- TABLE -->
        <div
            class="overflow-hidden rounded-3xl border border-gray-800 bg-gray-900"
        >
            <table class="w-full">
                <thead class="border-b border-gray-800 bg-gray-950">
                    <tr>
                        <th
                            class="px-6 py-5 text-left text-sm font-semibold text-gray-300"
                        >
                            Address
                        </th>

                        <th
                            class="px-6 py-5 text-left text-sm font-semibold text-gray-300"
                        >
                            Job Name
                        </th>

                        <th
                            class="px-6 py-5 text-left text-sm font-semibold text-gray-300"
                        >
                            Created
                        </th>

                        <th
                            class="px-6 py-5 text-right text-sm font-semibold text-gray-300"
                        >
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody>
                    <tr
                        v-for="order in orders"
                        :key="order.id"
                        class="border-b border-gray-800 transition hover:bg-gray-800/40"
                    >
                        <td class="px-6 py-5 text-sm text-gray-200">
                            <div v-if="order.order_type === 'blueprint'">
                                <p class="font-semibold text-white">
                                    Blueprint Upload
                                </p>

                                <p class="mt-1 text-sm text-muted-foreground">
                                    {{ order.files?.length || 0 }} files
                                    attached
                                </p>
                            </div>

                            <div v-else>
                                {{ order.address }}
                            </div>
                        </td>

                        <td class="px-6 py-5 text-sm font-medium text-white">
                            {{ order.name }}
                        </td>

                        <td class="px-6 py-5 text-sm text-gray-400">
                            {{ new Date(order.created_at).toLocaleString() }}
                        </td>

                        <td class="px-6 py-5 text-right">
                            <button
                                @click="openOrder(order)"
                                class="rounded-xl bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-500"
                            >
                                View Order
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- MODAL -->
        <div
            v-if="selectedOrder"
            class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
        >
            <div
                class="max-h-[95vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-gray-800 bg-gray-900 p-8 shadow-2xl"
            >
                <!-- HEADER -->
                <div class="mb-8 flex items-start justify-between">
                    <div>
                        <h2 class="text-3xl font-bold text-white">
                            Order Details
                        </h2>

                        <p class="mt-2 text-gray-400">
                            Complete roofing report request information.
                        </p>
                    </div>

                    <button
                        @click="closeOrder"
                        class="rounded-xl border border-gray-700 px-4 py-2 text-gray-300 transition hover:bg-gray-800"
                    >
                        Close
                    </button>
                </div>

                <!-- GRID -->
                <div class="grid gap-6 lg:grid-cols-2">
                    <div
                        class="rounded-2xl border border-gray-800 bg-gray-950 p-6"
                    >
                        <h3 class="mb-4 text-lg font-semibold text-white">
                            Customer Information
                        </h3>

                        <div class="space-y-3 text-sm">
                            <p>
                                <span class="text-gray-400">Name:</span>
                                <span class="ml-2 text-white">
                                    {{ selectedOrder.name }}
                                </span>
                            </p>

                            <p>
                                <span class="text-gray-400">Email:</span>
                                <span class="ml-2 text-white">
                                    {{ selectedOrder.email }}
                                </span>
                            </p>

                            <p>
                                <span class="text-gray-400">Address:</span>
                                <span class="ml-2 text-white">
                                    {{ selectedOrder.address }}
                                </span>
                            </p>

                            <p>
                                <span class="text-gray-400">Coordinates:</span>
                                <span class="ml-2 text-white">
                                    {{ selectedOrder.coordinates }}
                                </span>
                            </p>
                        </div>
                    </div>

                    <div
                        class="rounded-2xl border border-gray-800 bg-gray-950 p-6"
                    >
                        <h3 class="mb-4 text-lg font-semibold text-white">
                            Report Details
                        </h3>

                        <div class="space-y-3 text-sm">
                            <p>
                                <span class="text-gray-400">Order Type:</span>
                                <span class="ml-2 text-white">
                                    {{ selectedOrder.order_type }}
                                </span>
                            </p>

                            <p>
                                <span class="text-gray-400">Report Type:</span>
                                <span class="ml-2 text-white">
                                    {{ selectedOrder.report_type }}
                                </span>
                            </p>

                            <!-- PRODUCTS -->
                            <div>
                                <span class="text-gray-400"> Products: </span>

                                <div class="mt-3 flex flex-wrap gap-2">
                                    <span
                                        v-for="product in selectedOrder.selected_products"
                                        :key="product.key"
                                        class="rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-300"
                                    >
                                        {{ product.title }}
                                    </span>
                                </div>
                            </div>

                            <p>
                                <span class="text-gray-400">Roof Size:</span>
                                <span class="ml-2 text-white">
                                    {{ selectedOrder.roof_size }}
                                </span>
                            </p>

                            <p>
                                <span class="text-gray-400">Roof Pitch:</span>
                                <span class="ml-2 text-white">
                                    {{ selectedOrder.roof_pitch }}
                                </span>
                            </p>

                            <p>
                                <span class="text-gray-400"
                                    >Delivery Speed:</span
                                >
                                <span class="ml-2 text-white">
                                    {{ selectedOrder.delivery_speed }}
                                </span>
                            </p>

                            <p>
                                <span class="text-gray-400">Structures:</span>
                                <span
                                    v-for="structure in selectedOrder.structures"
                                    :key="structure"
                                    class="ml-2 text-white"
                                >
                                    {{ structure }}
                                </span>
                            </p>

                            <p>
                                <span class="text-gray-400">Formats:</span>
                                <span
                                    v-for="format in selectedOrder.output_formats"
                                    :key="format"
                                    class="ml-2 text-white"
                                >
                                    {{ format }}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>

                <!-- NOTES -->
                <div
                    class="mt-6 rounded-2xl border border-gray-800 bg-gray-950 p-6"
                >
                    <h3 class="mb-4 text-lg font-semibold text-white">
                        Project Notes
                    </h3>

                    <p class="leading-7 text-gray-300">
                        {{
                            selectedOrder.project_notes || 'No notes provided.'
                        }}
                    </p>
                </div>

                <!-- FILES -->
                <div
                    v-if="selectedOrder.files?.length"
                    class="mt-6 rounded-2xl border border-gray-800 bg-gray-950 p-6"
                >
                    <h3 class="mb-6 text-lg font-semibold text-white">
                        Uploaded Files
                    </h3>

                    <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        <div
                            v-for="file in selectedOrder.files"
                            :key="file"
                            class="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900"
                        >
                            <img
                                :src="`/storage/${file}`"
                                class="h-60 w-full object-cover"
                            />

                            <div class="p-4">
                                <a
                                    :href="`/storage/${file}`"
                                    target="_blank"
                                    class="text-sm font-medium text-blue-400 hover:text-blue-300"
                                >
                                    Open File
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

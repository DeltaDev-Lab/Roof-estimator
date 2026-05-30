<script setup>
import Uploader from '@/components/Uploader.vue';

const props = defineProps({
    form: Object,
});

const handleFilesUpdate = (files) => {
    props.form.files = files;
};

const toggleFormat = (format) => {
    const index = props.form.output_formats.indexOf(format);

    if (index > -1) {
        /*
        | prevent removing pdf
        */
        if (format === 'pdf') return;

        props.form.output_formats.splice(index, 1);
    } else {
        props.form.output_formats.push(format);
    }
};
</script>

<template>
    <div class="rounded-3xl border border-gray-800 bg-gray-900 p-8 shadow-2xl">
        <!-- HEADER -->
        <div class="mb-8">
            <h2 class="text-3xl font-bold tracking-tight text-white">
                Contact Information
            </h2>

            <p class="mt-2 text-gray-400">
                Final details for your roofing report order.
            </p>
        </div>

        <!-- FORM -->
        <div class="grid gap-6 lg:grid-cols-2">
            <!-- HOME OWNER -->
            <div>
                <label
                    class="mb-2 block text-sm font-semibold tracking-wide text-gray-300"
                >
                    Home Owner or Job Name *
                </label>

                <input
                    v-model="form.name"
                    type="text"
                    placeholder="John Smith Residence"
                    class="w-full rounded-2xl border border-gray-700 bg-gray-950 px-5 py-4 text-white transition outline-none focus:border-blue-500"
                />
            </div>

            <!-- EMAIL -->
            <div>
                <label
                    class="mb-2 block text-sm font-semibold tracking-wide text-gray-300"
                >
                    Email Recipients
                </label>

                <input
                    v-model="form.email"
                    type="email"
                    placeholder="example@email.com"
                    class="w-full rounded-2xl border border-gray-700 bg-gray-950 px-5 py-4 text-white transition outline-none focus:border-blue-500"
                />
            </div>
        </div>

        <!-- ROOF PITCH -->
        <div class="mt-6">
            <label
                class="mb-2 block text-sm font-semibold tracking-wide text-gray-300"
            >
                Roof Pitch
            </label>

            <select
                v-model="form.roof_pitch"
                class="w-full rounded-2xl border border-gray-700 bg-gray-950 px-5 py-4 text-white transition outline-none focus:border-blue-500"
            >
                <option value="Calculate It" class="bg-gray-900">
                    Calculate for me
                </option>

                <option
                    v-for="n in 12"
                    :key="n"
                    :value="`${n}/12`"
                    class="bg-gray-900"
                >
                    {{ n }}/12
                </option>
            </select>
        </div>

        <!-- PROJECT NOTES -->
        <div class="mt-6">
            <label
                class="mb-2 block text-sm font-semibold tracking-wide text-gray-300"
            >
                Project Notes
            </label>

            <textarea
                v-model="form.project_notes"
                rows="5"
                placeholder="Add any special instructions or notes."
                class="w-full rounded-2xl border border-gray-700 bg-gray-950 px-5 py-4 text-white transition outline-none focus:border-blue-500"
            ></textarea>
        </div>

        <!-- OUTPUT FORMAT -->
        <div class="mt-8">
            <h3 class="text-lg font-semibold text-white">
                Other Formats Available
            </h3>

            <p class="mt-1 text-sm text-gray-400">
                PDF is included by default.
            </p>

            <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <!-- PDF -->
                <div
                    @click="toggleFormat('pdf')"
                    class="cursor-pointer rounded-2xl border p-4 text-center transition"
                    :class="
                        form.output_formats.includes('pdf')
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 bg-gray-950 hover:border-blue-500'
                    "
                >
                    <p
                        class="font-semibold"
                        :class="
                            form.output_formats.includes('pdf')
                                ? 'text-blue-400'
                                : 'text-white'
                        "
                    >
                        PDF
                    </p>
                </div>

                <!-- DWG -->
                <div
                    @click="toggleFormat('dwg')"
                    class="cursor-pointer rounded-2xl border p-4 text-center transition"
                    :class="
                        form.output_formats.includes('dwg')
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 bg-gray-950 hover:border-blue-500'
                    "
                >
                    <p
                        class="font-semibold"
                        :class="
                            form.output_formats.includes('dwg')
                                ? 'text-blue-400'
                                : 'text-white'
                        "
                    >
                        DWG
                    </p>
                </div>

                <!-- DXF -->
                <div
                    @click="toggleFormat('dxf')"
                    class="cursor-pointer rounded-2xl border p-4 text-center transition"
                    :class="
                        form.output_formats.includes('dxf')
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 bg-gray-950 hover:border-blue-500'
                    "
                >
                    <p
                        class="font-semibold"
                        :class="
                            form.output_formats.includes('dxf')
                                ? 'text-blue-400'
                                : 'text-white'
                        "
                    >
                        DXF
                    </p>
                </div>

                <!-- CSV -->
                <div
                    @click="toggleFormat('csv')"
                    class="cursor-pointer rounded-2xl border p-4 text-center transition"
                    :class="
                        form.output_formats.includes('csv')
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 bg-gray-950 hover:border-blue-500'
                    "
                >
                    <p
                        class="font-semibold"
                        :class="
                            form.output_formats.includes('csv')
                                ? 'text-blue-400'
                                : 'text-white'
                        "
                    >
                        CSV
                    </p>
                </div>
            </div>
        </div>

        <!-- DELIVERY SPEED -->
        <div
            class="mt-8 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5"
        >
            <label class="flex cursor-pointer items-start gap-4">
                <!-- CHECKBOX -->
                <input
                    type="checkbox"
                    :checked="form.delivery_speed === 'YES'"
                    @change="
                        form.delivery_speed = $event.target.checked
                            ? 'Yes'
                            : 'No'
                    "
                />

                <!-- CONTENT -->
                <div>
                    <p class="text-lg font-semibold text-white">
                        Expedited Delivery
                    </p>

                    <p class="mt-2 leading-7 text-gray-300">
                        Upgrade this order for an additional
                        <span class="font-semibold text-amber-400"> $12 </span>
                        to receive priority processing and faster turnaround
                        times.
                    </p>

                    <p class="mt-3 text-sm text-amber-200/80">
                        Expedited orders submitted before 12 PM qualify for
                        same-day delivery.
                    </p>
                </div>
            </label>
        </div>

        <!-- UPLOADER -->
        <Uploader :files="form.files" @update-files="handleFilesUpdate" />
    </div>
</template>

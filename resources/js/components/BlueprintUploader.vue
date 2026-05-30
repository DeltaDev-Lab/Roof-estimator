<script setup>
import { ref } from 'vue';

const props = defineProps({
    files: Array,
});

const emit = defineEmits(['update-files']);

const isDragging = ref(false);

const uploadError = ref('');

const MAX_FILE_SIZE = 20 * 1024 * 1024;

/*
|--------------------------------------------------------------------------
| ERROR MESSAGE
|--------------------------------------------------------------------------
*/

const showUploadError = (message) => {
    uploadError.value = '';

    setTimeout(() => {
        uploadError.value = message;
    }, 50);

    setTimeout(() => {
        uploadError.value = '';
    }, 3000);
};

/*
|--------------------------------------------------------------------------
| HANDLE FILES
|--------------------------------------------------------------------------
*/

const handleFiles = (event) => {
    const incomingFiles = Array.from(event.target.files);

    processFiles(incomingFiles);
};

/*
|--------------------------------------------------------------------------
| HANDLE DROP
|--------------------------------------------------------------------------
*/

const handleDrop = (event) => {
    isDragging.value = false;

    const incomingFiles = Array.from(event.dataTransfer.files);

    processFiles(incomingFiles);
};

/*
|--------------------------------------------------------------------------
| PROCESS FILES
|--------------------------------------------------------------------------
*/

const processFiles = (incomingFiles) => {
    const updatedFiles = [...props.files];

    incomingFiles.forEach((newFile) => {
        /*
        |--------------------------------------------------------------------------
        | SIZE VALIDATION
        |--------------------------------------------------------------------------
        */

        if (newFile.size > MAX_FILE_SIZE) {
            showUploadError(`${newFile.name} exceeds the 20MB limit.`);

            return;
        }

        /*
        |--------------------------------------------------------------------------
        | DUPLICATE VALIDATION
        |--------------------------------------------------------------------------
        */

        const exists = updatedFiles.some((existingFile) => {
            return (
                existingFile.name === newFile.name &&
                existingFile.size === newFile.size
            );
        });

        if (exists) {
            showUploadError(`${newFile.name} has already been added.`);

            return;
        }

        updatedFiles.push(newFile);
    });

    emit('update-files', updatedFiles);
};

/*
|--------------------------------------------------------------------------
| REMOVE FILE
|--------------------------------------------------------------------------
*/

const removeFile = (index) => {
    const updatedFiles = props.files.filter((_, i) => i !== index);

    emit('update-files', updatedFiles);
};
</script>

<template>
    <div class="rounded-3xl border border-border bg-card p-8">
        <!-- HEADER -->
        <div class="mb-8">
            <h2 class="text-3xl font-bold tracking-tight text-white">
                Upload Blueprint Plans
            </h2>

            <p class="mt-3 leading-7 text-muted-foreground">
                Upload blueprint plans, elevations, construction drawings,
                sketches, PDFs, DWG or DXF files.
            </p>
        </div>

        <!-- DROPZONE -->
        <label
            @dragover.prevent="isDragging = true"
            @dragleave.prevent="isDragging = false"
            @drop.prevent="handleDrop"
            :class="
                isDragging
                    ? 'scale-[1.01] border-blue-500 bg-blue-500/10'
                    : 'border-border'
            "
            class="flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed bg-background/40 px-8 py-14 text-center transition hover:border-blue-500 hover:bg-blue-500/5"
        >
            <!-- ICON -->
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="h-14 w-14 text-blue-400"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5A3.375 3.375 0 0 0 10.125 2.25H8.25m0 12.75h7.5m-7.5 3h4.5M3.75 7.5h4.5v4.5h-4.5Z"
                />
            </svg>

            <!-- TITLE -->
            <p class="mt-6 text-2xl font-semibold text-white">
                Drop blueprint files here
            </p>

            <!-- SUBTEXT -->
            <p class="mt-3 max-w-xl leading-7 text-muted-foreground">
                Supports PDF plans, DWG drawings, DXF exports, sketches,
                elevations, and construction layouts.
            </p>

            <!-- LIMIT -->
            <div
                class="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/10 px-5 py-3"
            >
                <p class="text-sm font-medium text-blue-300">
                    Maximum file size: 20MB per file
                </p>
            </div>

            <!-- ERROR -->
            <div
                v-if="uploadError"
                class="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 px-5 py-4 text-sm font-medium text-red-300"
            >
                {{ uploadError }}
            </div>

            <!-- INPUT -->
            <input
                type="file"
                multiple
                accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg"
                class="hidden"
                @change="handleFiles"
            />
        </label>

        <!-- FILE LIST -->
        <div v-if="files.length" class="mt-8 space-y-3">
            <div
                v-for="(file, index) in files"
                :key="index"
                class="flex items-center justify-between rounded-2xl border border-border bg-background px-5 py-4"
            >
                <!-- LEFT -->
                <div class="flex items-center gap-4">
                    <!-- FILE ICON -->
                    <div
                        class="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="h-6 w-6 text-blue-400"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5A3.375 3.375 0 0 0 10.125 2.25H8.25m0 12.75h7.5m-7.5 3h4.5M3.75 7.5h4.5v4.5h-4.5Z"
                            />
                        </svg>
                    </div>

                    <!-- FILE INFO -->
                    <div>
                        <p class="font-medium text-white">
                            {{ file.name }}
                        </p>

                        <p class="mt-1 text-sm text-muted-foreground">
                            {{ (file.size / 1024 / 1024).toFixed(2) }}
                            MB
                        </p>
                    </div>
                </div>

                <!-- REMOVE -->
                <button
                    type="button"
                    @click="removeFile(index)"
                    class="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-300 transition hover:bg-red-500/20"
                >
                    Remove
                </button>
            </div>
        </div>
    </div>
</template>

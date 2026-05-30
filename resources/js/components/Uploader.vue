<script setup>
import { ref } from 'vue';

const props = defineProps({
    files: Array,
});

const emit = defineEmits(['update-files']);

const showUploads = ref(false);

const isDragging = ref(false);

const uploadError = ref('');

const MAX_FILE_SIZE = 10 * 1024 * 1024;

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
    const newFiles = Array.from(event.target.files);

    processFiles(newFiles);
};

/*
|--------------------------------------------------------------------------
| HANDLE DROP
|--------------------------------------------------------------------------
*/

const handleDrop = (event) => {
    isDragging.value = false;

    const droppedFiles = Array.from(event.dataTransfer.files);

    processFiles(droppedFiles);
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
            showUploadError(`${newFile.name} exceeds the 10MB limit.`);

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
    <div class="mt-8 rounded-2xl border border-gray-800 bg-gray-950">
        <!-- HEADER -->
        <button
            type="button"
            @click="showUploads = !showUploads"
            class="flex w-full cursor-pointer items-center justify-between p-6 text-left"
        >
            <div>
                <h3 class="text-lg font-semibold text-white">
                    Property Reference Images
                </h3>

                <p class="mt-1 text-sm text-gray-400">
                    Upload drone shots, property photos, sketches, or supporting
                    files.
                </p>
            </div>

            <!-- ARROW -->
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                class="h-7 w-7 text-gray-400 transition duration-300"
                :class="showUploads ? 'rotate-180' : ''"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
            </svg>
        </button>

        <!-- CONTENT -->
        <transition
            enter-active-class="transition duration-300 ease-out"
            enter-from-class="opacity-0 -translate-y-2"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-200 ease-in"
            leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2"
        >
            <div v-if="showUploads" class="px-6 pb-6">
                <!-- UPLOAD AREA -->
                <label
                    @dragover.prevent="isDragging = true"
                    @dragleave.prevent="isDragging = false"
                    @drop.prevent="handleDrop"
                    :class="
                        isDragging
                            ? 'scale-[1.01] border-blue-500 bg-blue-500/10'
                            : 'border-gray-700'
                    "
                    class="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-gray-700 bg-gray-900/40 px-6 py-10 text-center transition hover:border-blue-500 hover:bg-blue-500/5"
                >
                    <!-- ICON -->
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="h-12 w-12 text-gray-500"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M12 16.5V6.75m0 0-3 3m3-3 3 3M3 16.5v.75A2.25 2.25 0 0 0 5.25 19.5h13.5A2.25 2.25 0 0 0 21 17.25v-.75"
                        />
                    </svg>

                    <p class="mt-4 text-lg font-semibold text-white">
                        Click to browse files or drag & drop them here
                    </p>

                    <p class="mt-2 text-sm text-gray-400">
                        Supports JPG, PNG, JPEG and PDF files
                    </p>

                    <!-- ERROR -->
                    <div
                        v-if="uploadError"
                        class="m-4 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300"
                    >
                        {{ uploadError }}
                    </div>

                    <!-- INPUT -->
                    <input
                        type="file"
                        multiple
                        accept=".jpg,.jpeg,.png,.pdf"
                        class="hidden"
                        @change="handleFiles"
                    />

                    <!-- FILE LIST -->
                    <div v-if="files.length" class="mt-6 w-full space-y-2">
                        <div
                            v-for="(file, index) in files"
                            :key="index"
                            class="flex items-center justify-between rounded-xl border border-gray-700 bg-gray-900 px-4 py-3"
                        >
                            <div class="flex items-center gap-3">
                                <p class="text-sm font-medium text-white">
                                    {{ file.name }}
                                </p>
                            </div>

                            <div class="flex items-center gap-4">
                                <!-- SIZE -->
                                <span class="text-xs text-gray-400">
                                    {{ (file.size / 1024 / 1024).toFixed(2) }}
                                    MB
                                </span>

                                <!-- REMOVE -->
                                <button
                                    type="button"
                                    @click="removeFile(index)"
                                    class="text-red-400 transition hover:text-red-300"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    </div>
                </label>
            </div>
        </transition>
    </div>
</template>

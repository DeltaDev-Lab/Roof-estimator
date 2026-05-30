<script setup>
import { onMounted, ref } from 'vue';

const inputRef = ref(null);
const showConfirmedModal = ref(false);

const structuresSection = ref(null);

const handleConfirmedModal = () => {
    showConfirmedModal.value = false;
    openSuccessPopup(props.address);

    emit('confirmProperty');
    props.form.hasSeenConfirmationModal = true;

    setTimeout(() => {
        structuresSection.value?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    }, 200);
};

const toggleStructure = (structure) => {
    const index = props.form.structures.indexOf(structure);

    if (index > -1) {
        props.form.structures.splice(index, 1);
    } else {
        props.form.structures.push(structure);
    }
};

const props = defineProps({
    address: String,

    form: Object,
});
const emit = defineEmits(['updateLocation', 'confirmProperty']);

let map = null;
let marker = null;
let geocoder = null;
let infoWindow = null;

const mapRef = ref(null);

onMounted(() => {
    /*
    |--------------------------------------------------------------------------
    | MAP
    |--------------------------------------------------------------------------
    */

    map = new google.maps.Map(mapRef.value, {
        center: { lat: 48.5, lng: -100 },
        zoom: 4,
        mapTypeId: 'hybrid',

        tilt: 0,
        heading: 0,

        rotateControl: false,
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: false,
    });

    /*
    |--------------------------------------------------------------------------
    | MARKER
    |--------------------------------------------------------------------------
    */

    marker = new google.maps.Marker({
        map,
        draggable: true,
    });

    marker.addListener('dragend', () => {
        const position = marker.getPosition();

        /*
    | centrar mapa en el marker
    */
        map.panTo(position);

        geocoder.geocode(
            {
                location: position,
            },

            (results, status) => {
                if (status === 'OK' && results[0]) {
                    const address = results[0].formatted_address;

                    openConfirmPopup(address);
                }
            },
        );
    });

    /*
    |--------------------------------------------------------------------------
    | GEOCODER
    |--------------------------------------------------------------------------
    */

    geocoder = new google.maps.Geocoder();

    /*
    |--------------------------------------------------------------------------
    | INFO WINDOW
    |--------------------------------------------------------------------------
    */

    infoWindow = new google.maps.InfoWindow({
        disableAutoPan: true,
    });

    /*
    |--------------------------------------------------------------------------
    | AUTOCOMPLETE
    |--------------------------------------------------------------------------
    */

    const autocomplete = new google.maps.places.Autocomplete(inputRef.value, {
        types: ['address'],
        componentRestrictions: {
            country: ['us', 'ca'],
        },
    });

    /*
    |--------------------------------------------------------------------------
    | CUANDO SELECCIONAN DIRECCIÓN
    |--------------------------------------------------------------------------
    */

    autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace();

        if (!place.geometry) return;

        const location = place.geometry.location;

        /*
        | mover mapa
        */
        map.panTo(location);

        map.setZoom(25);

        /*
        | mover marker
        */
        marker.setPosition(location);

        /*
        | abrir popup
        */
        openDragPopup();

        /*
        | enviar coordenadas al padre
        */
        emit('updateLocation', {
            lat: location.lat(),
            lng: location.lng(),
            address: place.formatted_address,
        });
    });

    if (props.form.lat && props.form.lng) {
        const position = {
            lat: props.form.lat,
            lng: props.form.lng,
        };

        marker.setPosition(position);

        map.setCenter(position);

        map.setZoom(19);

        if (props.form.confirmed) {
            openSuccessPopup(props.address);
        } else {
            openDragPopup();
        }
    }
});

const searchAddress = () => {
    if (!props.address || !geocoder) return;

    geocoder.geocode(
        { address: props.address },

        (results, status) => {
            if (status === 'OK') {
                const location = results[0].geometry.location;

                map.panTo(location);

                marker.setPosition(location);
                openDragPopup();

                emit('updateLocation', {
                    lat: location.lat(),
                    lng: location.lng(),
                });
            }
        },
    );
};

defineExpose({
    searchAddress,
});
const openDragPopup = () => {
    const content = `
    <div style="
        padding:12px 14px;
        min-width:240px;
    ">

        <h3 style="
            margin:0;
            color:black;
            font-size:18px;
            line-height:1.5;
            font-weight:600;
        ">

            <span style="
                color:#2563eb;
                font-weight:800;
                font-size:20px;
            ">
                DRAG
            </span>

            the marker to the center of your property

        </h3>

    </div>
`;

    infoWindow.setContent(content);

    infoWindow.open({
        anchor: marker,
        map,
    });

    setTimeout(() => {
        const closeBtn = document.querySelector('.gm-ui-hover-effect');

        if (closeBtn) {
            closeBtn.style.display = 'none';
        }
    }, 0);
};

const openConfirmPopup = (address) => {
    const content = `
    <div style="
        min-width:260px;
        padding:4px;
        font-family:Inter,sans-serif;
    ">

        <h3 style="
            color:#111827;
            font-size:18px;
            font-weight:800;
            margin:0 0 10px 0;
            line-height:1.3;
        ">
            Is this your property?
        </h3>

        <p style="
            color:#4b5563;
            font-size:14px;
            line-height:1;
            margin-bottom:18px;
            font-weight:500;
        ">
            ${address}
        </p>

        <div style="
            display:flex;
            flex-direction:column;
            gap:10px;
        ">

            <button
                id="confirm-btn"
                style="
                    width:100%;
                    background:#2563eb;
                    color:white;
                    border:none;
                    padding:12px;
                    border-radius:14px;
                    cursor:pointer;
                    font-weight:700;
                    font-size:14px;
                    transition:0.2s;
                    box-shadow:0 4px 14px rgba(37,99,235,0.25);
                "
            >
                Confirm Property
            </button>

            <button
                id="not-sure-btn"
                style="
                    width:100%;
                    background:#f3f4f6;
                    color:#111827;
                    border:none;
                    padding:12px;
                    border-radius:14px;
                    cursor:pointer;
                    font-weight:600;
                    font-size:14px;
                    transition:0.2s;
                "
            >
                Not Sure
            </button>

        </div>

    </div>
`;

    infoWindow.setContent(content);

    infoWindow.open({
        anchor: marker,
        map,
    });

    setTimeout(() => {
        const closeBtn = document.querySelector('.gm-ui-hover-effect');

        if (closeBtn) {
            closeBtn.style.display = 'none';
        }
    }, 0);

    google.maps.event.addListenerOnce(infoWindow, 'domready', () => {
        document
            .getElementById('confirm-btn')
            ?.addEventListener('click', () => {
                const position = marker.getPosition();

                emit('updateLocation', {
                    lat: position.lat(),
                    lng: position.lng(),
                    address,
                    confirmed: true,
                });

                infoWindow.close();

                if (!props.form.hasSeenConfirmationModal) {
                    showConfirmedModal.value = true;
                } else {
                    openSuccessPopup(address);
                }
            });

        document
            .getElementById('not-sure-btn')
            ?.addEventListener('click', () => {
                infoWindow.close();
            });
    });
};

const openSuccessPopup = (address) => {
    const content = `
        <div style="
            padding:12px 18px;
            text-align:center;
            min-width:180px;
        ">

            <div style="
                width:52px;
                height:52px;
                margin:0 auto 10px;
                border-radius:9999px;
                background:#22c55e;
                display:flex;
                align-items:center;
                justify-content:center;
            ">

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="white"
                    stroke-width="2"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M5 13l4 4L19 7"
                    />
                </svg>

            </div>

            <h3 style="
                margin:0;
                font-size:18px;
                font-weight:700;
                color:#111827;
            ">
                Property Confirmed
            </h3>
            <p style="
            color:#4b5563;
            font-size:14px;
            line-height:1;
            margin-bottom:18px;
            font-weight:500;
        ">
                ${address}
            </p>

        </div>
    `;

    infoWindow.setContent(content);

    infoWindow.open({
        anchor: marker,
        map,
    });

    setTimeout(() => {
        const closeBtn = document.querySelector('.gm-ui-hover-effect');

        if (closeBtn) {
            closeBtn.style.display = 'none';
        }
    }, 0);
};
</script>

<template>
    <input
        ref="inputRef"
        :value="address"
        @input="$emit('update:address', $event.target.value)"
        @keyup.enter="searchAddress"
        placeholder="Enter address"
        class="w-full rounded-lg border border-gray-700 bg-gray-900 p-4 text-white"
    />

    <div
        ref="mapRef"
        class="mt-8 h-[600px] w-full overflow-hidden rounded-2xl border border-gray-700"
    ></div>

    <div
        v-if="props.form.confirmed"
        ref="structuresSection"
        class="mt-8 animate-in duration-500 slide-in-from-top-4"
    >
        <div class="rounded-3xl border border-gray-700 bg-gray-900 p-6">
            <h2 class="text-2xl font-bold text-white">Select Structures</h2>

            <p class="mt-2 text-gray-400">
                Choose which structures should be included in the report.
            </p>

            <!-- OPTIONS -->
            <div class="mt-8 grid gap-4 lg:grid-cols-2">
                <!-- MAIN HOUSE -->
                <div
                    @click="toggleStructure('main_house')"
                    class="flex cursor-pointer items-center justify-between rounded-2xl border p-5 transition"
                    :class="
                        props.form.structures.includes('main_house')
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 hover:border-gray-500'
                    "
                >
                    <span class="text-lg font-medium text-white">
                        Main House
                    </span>

                    <div
                        v-if="props.form.structures.includes('main_house')"
                        class="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white"
                    >
                        ✓
                    </div>
                </div>

                <!-- GARAGE -->
                <div
                    @click="toggleStructure('garage')"
                    class="flex cursor-pointer items-center justify-between rounded-2xl border p-5 transition"
                    :class="
                        props.form.structures.includes('garage')
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 hover:border-gray-500'
                    "
                >
                    <span class="text-lg font-medium text-white"> Garage </span>

                    <div
                        v-if="props.form.structures.includes('garage')"
                        class="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white"
                    >
                        ✓
                    </div>
                </div>

                <!-- SHED -->
                <div
                    @click="toggleStructure('shed')"
                    class="flex cursor-pointer items-center justify-between rounded-2xl border p-5 transition"
                    :class="
                        props.form.structures.includes('shed')
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 hover:border-gray-500'
                    "
                >
                    <span class="text-lg font-medium text-white"> Shed </span>

                    <div
                        v-if="props.form.structures.includes('shed')"
                        class="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white"
                    >
                        ✓
                    </div>
                </div>

                <!-- ALL -->
                <div
                    @click="toggleStructure('all_structures')"
                    class="flex cursor-pointer items-center justify-between rounded-2xl border p-5 transition"
                    :class="
                        props.form.structures.includes('all_structures')
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 hover:border-gray-500'
                    "
                >
                    <span class="text-lg font-medium text-white">
                        All Structures on the Property
                    </span>

                    <div
                        v-if="props.form.structures.includes('all_structures')"
                        class="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white"
                    >
                        ✓
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- modal to confirm -->

    <div
        v-if="showConfirmedModal"
        ref="structuresSection"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
    >
        <div
            class="w-full max-w-md animate-in rounded-3xl border border-gray-700 bg-gray-900 p-8 shadow-2xl duration-300 zoom-in-95"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="mx-auto h-20 w-20 animate-pulse text-green-400"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75m6 2.25a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
            </svg>
            <h2 class="mt-6 text-center text-3xl font-bold text-white">
                Property Confirmed!
            </h2>
            <p class="mt-4 text-center text-gray-400">
                Now select the structures you would like included in your
                report.
            </p>

            <button
                @click="handleConfirmedModal"
                class="mt-8 w-full rounded-2xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-500"
            >
                OK
            </button>
        </div>
    </div>
</template>
<style scoped>
.gm-ui-hover-effect {
    display: none !important;
}
</style>

<script setup>
/*
|--------------------------------------------------------------------------
| IMPORTS
|--------------------------------------------------------------------------
*/

/*
| ref
| Sirve para crear variables reactivas.
| Cuando cambian, Vue actualiza la UI automáticamente.
|
| computed
| Sirve para crear valores automáticos derivados.
| Ejemplo:
| - total price
| - validations
| - estados dinámicos
*/
import { ref, computed } from 'vue';

/*
| Axios
| Librería para hacer requests HTTP.
| La usamos para enviar la orden a Laravel.
*/
import axios from 'axios';

/*
| Componentes reutilizables
|
| WizardSteps:
| Contiene todos los pasos del wizard.
|
| OrderSummary:
| Contiene el resumen dinámico de la orden.
*/
import WizardSteps from '@/components/WizardSteps.vue';
import OrderSummary from '@/components/OrderSummary.vue';

/*
|--------------------------------------------------------------------------
| STEP ACTUAL DEL WIZARD
|--------------------------------------------------------------------------
|
| Controla en qué paso estamos.
|
| 1 = service
| 2 = structure size
| 3 = map / address
| 4 = customer info
|
*/
const step = ref(1);

/*
|--------------------------------------------------------------------------
| FORM PRINCIPAL
|--------------------------------------------------------------------------
|
| Aquí guardamos TODOS los datos de la orden.
|
| Este objeto es el "estado global" del wizard.
|
*/
const form = ref({
    // tipo de servicio
    order_type: '',

    // rapid o premium
    report_type: '',

    // small / medium / large
    roof_size: '',

    // futuros campos
    roof_pitch: '',
    delivery_speed: '',
    output_format: '',

    // dirección escrita
    address: '',

    // coordenadas del mapa
    lat: null,
    lng: null,

    // archivo blueprint
    file: null,

    // información cliente
    name: '',
    email: '',

    // extras premium
    gutter: false,
    soffit_fascia: false,
});

/*
|--------------------------------------------------------------------------
| TOTAL PRICE
|--------------------------------------------------------------------------
|
| Computed:
| Se recalcula automáticamente cuando algo cambia.
|
| Incluye:
| - precio base
| - extras
|
*/
const price = computed(() => {
    /*
    | obtenemos datos seleccionados
    */
    const size = form.value.roof_size;
    const report = form.value.report_type;

    /*
    | si todavía no seleccionan nada
    | evitamos errores
    */
    if (!size || !report) return null;

    /*
    | tabla de precios
    |
    | small + rapid = 50
    | small + premium = 80
    */
    const pricing = {
        small: {
            rapid: 50,
            premium: 80,
        },

        medium: {
            rapid: 80,
            premium: 120,
        },

        large: {
            rapid: 'Custom',
            premium: 'Custom',
        },
    };

    /*
    | precio base según size/report
    */
    let base = pricing[size][report];

    /*
    | si es custom pricing
    | devolvemos texto
    */
    if (base === 'Custom') return 'Custom';

    /*
    | extras acumulados
    */
    let extraTotal = 0;

    /*
    | si seleccionan gutter
    | sumar $10
    */
    if (form.value.gutter) {
        extraTotal += 10;
    }

    /*
    | si seleccionan soffit/fascia
    | sumar $10
    */
    if (form.value.soffit_fascia) {
        extraTotal += 10;
    }

    /*
    | total final
    */
    return base + extraTotal;
});

/*
|--------------------------------------------------------------------------
| BASE PRICE
|--------------------------------------------------------------------------
|
| Calcula SOLO el precio base.
| NO incluye extras.
|
| Lo usamos en el summary.
|
*/
const basePrice = computed(() => {
    const size = form.value.roof_size;
    const report = form.value.report_type;

    if (!size || !report) return null;

    const pricing = {
        small: {
            rapid: 50,
            premium: 80,
        },

        medium: {
            rapid: 80,
            premium: 120,
        },

        large: {
            rapid: 'Custom',
            premium: 'Custom',
        },
    };

    return pricing[size][report];
});

/*
|--------------------------------------------------------------------------
| GET PRICE
|--------------------------------------------------------------------------
|
| Obtiene el precio dinámico para cada card.
|
| Ejemplo:
| Rapid card -> $50
| Premium card -> $80
|
*/
const getPrice = (reportType) => {
    const size = form.value.roof_size;

    const pricing = {
        small: {
            rapid: 50,
            premium: 80,
        },

        medium: {
            rapid: 80,
            premium: 120,
        },

        large: {
            rapid: 'Custom',
            premium: 'Custom',
        },
    };

    /*
    | ?. evita errores si no existe
    |
    | ?? devuelve vacío si undefined
    */
    return pricing[size]?.[reportType] ?? '';
};

/*
|--------------------------------------------------------------------------
| VALIDACIONES POR PASO
|--------------------------------------------------------------------------
|
| Determina si el usuario puede avanzar.
|
*/
const canContinue = computed(() => {
    /*
    | STEP 1
    | debe seleccionar servicio y report
    */
    if (step.value === 1) {
        return form.value.order_type && form.value.report_type;
    }

    /*
    | STEP 2
    | debe seleccionar size
    */
    if (step.value === 2) {
        return form.value.roof_size;
    }

    /*
    | STEP 3
    | validaciones según servicio
    */
    if (step.value === 3) {
        /*
        | aerial necesita dirección
        */
        if (form.value.order_type === 'aerial') {
            return form.value.address;
        }

        /*
        | blueprint necesita archivo
        */
        if (form.value.order_type === 'blueprint') {
            return form.value.file;
        }
    }

    /*
    | STEP 4
    | necesita nombre y email
    */
    if (step.value === 4) {
        return form.value.name && form.value.email;
    }

    return true;
});

/*
|--------------------------------------------------------------------------
| SELECT SERVICE
|--------------------------------------------------------------------------
|
| Guarda el tipo de servicio.
| Luego avanza automáticamente al step 2.
|
*/
const selectService = (type) => {
    form.value.order_type = type;

    step.value = 2;
};

/*
|--------------------------------------------------------------------------
| NEXT STEP
|--------------------------------------------------------------------------
|
| Avanza al siguiente paso
| SOLO si pasa validaciones.
|
*/
const next = () => {
    if (canContinue.value) {
        step.value++;
    }
};

/*
|--------------------------------------------------------------------------
| BACK STEP
|--------------------------------------------------------------------------
|
| Retrocede steps.
|
| Si volvemos al step 1:
| limpiamos selecciones.
|
*/
const back = () => {
    /*
    | si estamos regresando
    | del step 2 al 1
    */
    if (step.value === 2) {
        form.value.order_type = '';

        form.value.roof_size = '';

        form.value.report_type = '';

        form.value.gutter = false;

        form.value.soffit_fascia = false;
    }

    step.value--;
};

/*
|--------------------------------------------------------------------------
| SUBMIT ORDER
|--------------------------------------------------------------------------
|
| Envía la orden al backend Laravel.
|
*/
const submit = async () => {
    try {
        /*
        | enviamos form completo
        */
        await axios.post('/api/orders', form.value);

        alert('Order created 🚀');
    } catch (e) {
        console.error(e);
    }
};

/*
|--------------------------------------------------------------------------
| SELECT SIZE
|--------------------------------------------------------------------------
|
| Guarda el tamaño seleccionado.
|
| También auto selecciona:
| rapid report por defecto.
|
*/
const selectSize = (size) => {
    form.value.roof_size = size;

    /*
    | si todavía no eligen report
    */
    if (!form.value.report_type) {
        /*
        | rapid por defecto
        */
        form.value.report_type = 'rapid';
    }
};

/*
|--------------------------------------------------------------------------
| CARD CLASS
|--------------------------------------------------------------------------
|
| Cambia estilos dinámicamente.
|
| Si está seleccionada:
| azul + ring
|
| Si no:
| gris
|
*/
const cardClass = (size) => {
    return [
        'p-5 rounded-xl border cursor-pointer transition transform hover:scale-105',

        form.value.roof_size === size
            ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-400'
            : 'border-gray-700 bg-gray-900 hover:border-gray-500',
    ];
};

/*
|--------------------------------------------------------------------------
| SELECT REPORT
|--------------------------------------------------------------------------
|
| Guarda:
| rapid o premium
|
| Si cambia a rapid:
| limpiamos extras premium.
|
*/
const selectReport = (type) => {
    form.value.report_type = type;

    /*
    | si NO es premium
    */
    if (type !== 'premium') {
        form.value.gutter = false;

        form.value.soffit_fascia = false;
    }
};

/*
|--------------------------------------------------------------------------
| REPORT CLASS
|--------------------------------------------------------------------------
|
| Estilos dinámicos
| para las cards de report.
|
*/
const reportClass = (type) => {
    return [
        'p-5 border rounded-xl cursor-pointer transition',

        form.value.report_type === type
            ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-400 text-white'
            : 'border-gray-700 bg-gray-900 text-gray-300 hover:border-gray-500',
    ];
};

/*
|--------------------------------------------------------------------------
| TOGGLE EXTRA
|--------------------------------------------------------------------------
|
| Activa/desactiva extras.
|
| Ejemplo:
| gutter true/false
|
*/
const toggleExtra = (type) => {
    /*
    | si NO es premium
    | bloquear selección
    */
    if (form.value.report_type !== 'premium') {
        return;
    }

    /*
    | acceso dinámico:
    |
    | form.value[type]
    |
    | si type = gutter
    |
    | se convierte en:
    |
    | form.value.gutter
    |
    */
    form.value[type] = !form.value[type];
};

/*
|--------------------------------------------------------------------------
| UPDATE LOCATION
|--------------------------------------------------------------------------
|
| Recibe coordenadas desde:
| MapSelector.vue
|
| usando emit().
|
*/
const updateLocation = ({ lat, lng }) => {
    form.value.lat = lat;

    form.value.lng = lng;
};
</script>
<template>
    <div
        class="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 gap-8 bg-gray-950 p-8 text-white lg:grid-cols-3"
    >
        <div class="space-y-6 lg:col-span-2">
            <!-- 🔥 PROGRESS BAR -->
            <div class="mb-6">
                <div class="h-2 w-full rounded bg-gray-200">
                    <div
                        class="h-2 rounded bg-blue-600 transition-all"
                        :style="{ width: step * 25 + '%' }"
                    ></div>
                </div>
                <p class="mt-2 text-sm">Step {{ step }} of 4</p>
            </div>

            <WizardSteps
                :form="form"
                :step="step"
                @next="next"
                @back="back"
                @selectService="selectService"
                :toggleExtra="toggleExtra"
                @updateLocation="updateLocation"
                :selectSize="selectSize"
                :selectReport="selectReport"
                :cardClass="cardClass"
                :reportClass="reportClass"
                :getPrice="getPrice"
            />
        </div>
        <OrderSummary :form="form" :price="price" :basePrice="basePrice" />
    </div>
</template>

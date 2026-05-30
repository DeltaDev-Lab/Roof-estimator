export function useFormData(form) {
    const buildFormData = () => {
        const formData = new FormData();

        /*
            | basic fields
            */
        formData.append('name', form.value.name);

        formData.append('email', form.value.email);

        formData.append('address', form.value.address);

        formData.append('order_type', form.value.order_type);

        formData.append('report_type', form.value.report_type);

        formData.append('roof_size', form.value.roof_size);

        formData.append('roof_pitch', form.value.roof_pitch);
        formData.append('delivery_speed', form.value.delivery_speed);

        formData.append('project_notes', form.value.project_notes);

        formData.append('gutter', form.value.gutter ? 1 : 0);

        formData.append('soffit_fascia', form.value.soffit_fascia ? 1 : 0);

        formData.append('coordinates', form.value.coordinates);
        formData.append(
            'selected_products',
            JSON.stringify(form.value.selected_products),
        );

        /*
            | arrays
            */
        form.value.structures.forEach((structure) => {
            formData.append('structures[]', structure);
        });

        form.value.output_formats.forEach((format) => {
            formData.append('output_formats[]', format);
        });

        /*
            | files
            */
        form.value.files.forEach((file) => {
            formData.append('files[]', file);
        });

        return formData;
    };

    return {
        buildFormData,
    };
}

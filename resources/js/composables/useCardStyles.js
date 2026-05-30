export function useCardStyles(form) {
    const cardClass = (size) => {
        return [
            'p-5 rounded-xl border cursor-pointer transition transform hover:scale-105',

            form.value.roof_size === size
                ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-400'
                : 'border-gray-700 bg-gray-900 hover:border-gray-500',
        ];
    };

    const reportClass = (type) => {
        return [
            'p-5 border rounded-xl cursor-pointer transition',

            form.value.report_type === type
                ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-400 text-white'
                : 'border-gray-700 bg-gray-900 text-gray-300 hover:border-gray-500',
        ];
    };

    return {
        cardClass,
        reportClass,
    };
}

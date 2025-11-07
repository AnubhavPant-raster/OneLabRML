export const genderList = [
    { key: 0, value: 'MALE' },
    { key: 1, value: 'FEMALE' },
    { key: 2, value: 'FOR ALL' },
];

export const LabPatientSampleItemStatusList = [
    { key: 0, value: 'PENDING' },
    { key: 1, value: 'SAMPLE_COLLECTED' },
    { key: 2, value: 'IN_PROGRESS' },
    { key: 3, value: 'RESULT_READY' },
    { key: 4, value: 'RESULT_CONFIRMED' },
    { key: 5, value: 'RESULT_PRINTED' },
    { key: 6, value: 'RESULT_DELIVERED' },
    { key: 7, value: 'CANCELLED' },
    { key: 8, value: 'DELETED' }
]

export const LabPatientSampleStatus = [
    { key: 0, value: 'SAMPLE_COLLECTED' },
    { key: 1, value: 'SAMPLE_PARTIAL_RESULTS_READY' },
    { key: 2, value: 'SAMPLE_RESULTS_READY' },
    { key: 3, value: 'SAMPLE_PARTIAL_RESULTS_CONFIRMED' },
    { key: 4, value: 'SAMPLE_RESULTS_CONFIRMED' },
    { key: 5, value: 'SAMPLE_RESULTS_PRINTED' },
    { key: 6, value: 'SAMPLE_RESULTS_DELIVERED' },
    { key: 7, value: 'SAMPLE_DISPOSED' },
    { key: 8, value: 'SAMPLE_CANCELED' },
    { key: 9, value: 'SAMPLE_REJECTED' },
]

export const ResultTypesList = [
    { key: 0, value: 'WHOLENUMBER_(1234)' },
    { key: 1, value: 'DECIMALNUMBER_(12.34)' },
    { key: 2, value: 'LIST_OF_VALUES' },
    { key: 3, value: 'FREE_TEXT' },
    { key: 4, value: 'FORM' },
    { key: 5, value: 'TEMPLATE' },
    {key: 6, value:  'CYTOLOGY_TEST(GENERAL TEMPLATE)'}
];

export const MicrobiologyInterpretation = [
    { key: '', value: '' },
    { key: 'Resistant', value: 'Resistant' },
    { key: 'Moderately Sensitive', value: 'Moderately Sensitive' },
    { key: 'Sensitive', value: 'Sensitive' },
]

export const DeviceTypeList = [
    { key: 0, value: 'BARCODE_PRINTER' },
    { key: 1, value: 'DOT_MATRIX_PRINTER' }
]


export const WorkOrderStatus = [
    { key: 0, value: 'STATUS_PENDING' },
    { key: 1, value: 'STATUS_ORDERED' },
    { key: 2, value: 'STATUS_RESULT_READY' },
    { key: 3, value: 'STATUS_APPROVED' },
    { key: 4, value: 'STATUS_REJECTED' },
    { key: 5, value: 'STATUS_CANCELLED' },
    { key: 6, value: 'STATUS_MANUAL_PROCESS' }
]

export const WorkOrderFlag = [
    { key: 0, value: 'FLAG_NOT_UPLOADED' },
    { key: 1, value: 'FLAG_UPLOADED' },
    { key: 2, value: 'FLAG_SKIPPED' },
    { key: 3, value: 'FLAG_MANUAL_ENTRY' },
    { key: 4, value: 'FLAG_WAITING_CONFIRMATION' }
]


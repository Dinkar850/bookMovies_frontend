import dayjs from 'dayjs';

import { FilterSection } from '@components';
import { DATE_FORMATS } from '@constants';

/**
 * Filter configuration for slots page
 */
export const slotsFilterSections: FilterSection[] = [
    {
        title: 'Date',
        queryParamName: 'date',
        uiType: 'date',
        valueType: 'single',
        showCollapsable: false,
        disablePastDates: true,
        serializeValue: (date) => date,

        deserializeValue: (value) =>
            dayjs(String(value)).format(DATE_FORMATS.YYYY_MM_DD),
    },
];

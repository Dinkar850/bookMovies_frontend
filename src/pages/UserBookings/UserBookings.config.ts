import { FilterItem, FilterSection } from '@components';
import {
    BookingStatusCodes,
    BookingStatusLabels,
    BookingTimeframe,
} from '@types';

const timeframeItems: FilterItem[] = Object.values(BookingTimeframe).map(
    (value) => ({
        key: value,
        value,
    }),
);

const statusItems: FilterItem[] = Object.values(BookingStatusCodes).map(
    (code) => ({
        key: code,
        value: BookingStatusLabels[code],
    }),
);
export const bookingsFilterConfig = [
    {
        title: 'Timeframe',
        queryParamName: 'timeframe',
        uiType: 'select',
        valueType: 'single',
        placeholderText: 'All bookings',
        items: timeframeItems,
        showCollapsable: false,
        serializeValue: (raw) => raw,
    },
    {
        title: 'Status',
        queryParamName: 'status',
        uiType: 'select',
        valueType: 'single',
        placeholderText: 'All statuses',
        items: statusItems,
        showCollapsable: false,
        serializeValue: (raw) => raw,
    },
] satisfies FilterSection[];

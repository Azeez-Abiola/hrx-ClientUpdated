import { ClassNames, DayPicker, getDefaultClassNames, MonthGrid, MonthGridProps } from 'react-day-picker';
import 'react-day-picker/style.css';
import { RHFInput } from './rhf-fields/rhf-fields';
import { useForm } from 'react-hook-form';
import { Box, HStack } from '@chakra-ui/react';
import { Button } from './button';
import { useState } from 'react';
import { useDayPicker } from "react-day-picker";

const classNames: Partial<ClassNames> = {
    selected: 'bg-[#7F56D9] hover:bg-[#7F56D9] rounded-full hover:text-[#344054] text-white',
    day: 'size-10 rounded-full text-[14px] text-[#344054] hover:bg-[#F9FAFB] ',
    chevron: 'fill-[#667085] size-4 hover:text-white',
    today: 'text-none',
    month_caption: 'text-[16px] text-[#344054] font-semibold',
    month_grid: 'border-red-700 border', nav: 'border-red-700 border',
    weekday: 'text-[#344054] py-3 text-[14px] font-medium',
    weekdays: 'mb-7',
};

const MonthGridWithInput = (props: MonthGridProps) => {
    const { className, ...rest } = props
    const selectDay = useDayPicker();
    const date = selectDay.selected ? new Date(selectDay.selected) : new Date();


    const formatted = date.toLocaleDateString('en-US', {
        month: "short",
        day: "2-digit",
        year: "numeric",
    });

    const { control } = useForm();
    return (
        <div>
            <HStack my={3}>
                <RHFInput height={'40px'} name='Date' control={control} value={formatted} placeholder="Select a date" />
                <Button variant='outline'>Today</Button>
            </HStack>
            <MonthGrid
                {...rest} />
        </div>
    );
}
interface DatePickerProps {
    my?: string
}
export const DatePicker = ({ my }: DatePickerProps) => {
    const defaultClassNames = getDefaultClassNames();
    const [selected, setSelected] = useState<Date | undefined>();
    const handleSelect = (newSelected: Date) => {
        setSelected(newSelected);
    };
    return (
        <Box my={my} className={`m-4 w-fit p-3 h-fit border border-[#EAECF0] rounded-[12px]`}>
            <DayPicker
                classNames={{
                    selected: classNames.selected,
                    day: classNames.day,
                    chevron: classNames.chevron,
                    today: classNames.today,
                    month_caption: `${defaultClassNames.month_caption} ${classNames.month_caption}`,
                    weekday: classNames.weekday,
                    weekdays: classNames.weekdays,
                }}
                components={{
                    MonthGrid: MonthGridWithInput
                }}
                captionLayout='label'
                mode='single'
                navLayout='around'
                showOutsideDays
                weekStartsOn={1}
                selected={selected}
                required
                onSelect={handleSelect}
            />
        </Box>
    );
};

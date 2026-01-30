import * as React from 'react';
import { Control, FieldPath, FieldValues, useController } from 'react-hook-form';
import { Field, Text, NumberInput, Box, } from '@chakra-ui/react';

const isMobile = window.innerWidth < 500;
type BaseProps<T extends FieldValues> = {
    name: FieldPath<T>;
    control: Control<T>;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    fieldProps?: React.ComponentProps<typeof Field.Root>;
    trimOnBlur?: boolean;
    description?: string;
    readOnly?: boolean;
    width?: string | number;
    orientation?: 'horizontal' | 'vertical';
    bg?: string
};

type NumberInputProps<T extends FieldValues> = BaseProps<T> & {
    min?: number;
    max?: number;
    step?: number;
    height?: string | number;
    parseAsNumber?: boolean;
    description?: string;
    labelWidth?: string | number;
    endElement?: React.ReactNode;
};


export function RHFNumberInput<T extends FieldValues>({
    name,
    control,
    label,
    min,
    max,
    parseAsNumber = false,
    fieldProps,
    height = '3rem',
    width = '6rem',
    step = 1,
    readOnly,
    placeholder,
    description,
    labelWidth,
    orientation = 'horizontal'
}: NumberInputProps<T>) {
    const { field, fieldState } = useController({ name, control });
    const stringValue = field.value === undefined || field.value === null ? '' : String(field.value);
    return (
        <div>
            <Field.Root orientation={orientation} justifyContent={'start'} invalid={!!fieldState.error} {...fieldProps}>
                <Box>
                    <Field.Label
                        w={labelWidth ?? 'fit'}
                        color='#344054'
                        display={'flex'}
                        alignItems={'flex-start'}
                        flexDirection={'column'}
                    >
                        <Text color={'#344054'}>{label}</Text>
                        {description && <Text fontWeight={'normal'} w={orientation === 'horizontal' ? !isMobile ? '15vw' : 'full' : 'full'} fontSize={'14px'} color={'#475467'}>
                            {description}
                        </Text>}
                    </Field.Label>
                </Box>
                <NumberInput.Root
                    defaultValue='1'
                    min={min}
                    max={max}
                    step={step}
                    readOnly={readOnly}
                    w={width}
                    value={stringValue}
                    onValueChange={(e: any) => {
                        const v = typeof e === 'string' ? e : (e?.value ?? '');
                        field.onChange(parseAsNumber ? (v === '' ? '' : Number(v)) : v);
                    }}
                >
                    <NumberInput.Control />
                    <NumberInput.Input
                        ref={field.ref}
                        p={2}
                        h={height}
                        w={'full'}
                        color={readOnly ? '#475467' : 'black'}
                        bg={readOnly ? '#F9FAFB' : 'white'}
                        border={'1px solid #D0D5DD'}
                        rounded={'8px'}
                        placeholder={placeholder}
                        onChange={(e) => field.onChange(e.target.value)}
                        fontSize={"14px"}
                        className='shadow-[0px_1px_2px_0px_#1018280D]'
                        _active={{
                            border: '',
                        }}
                    />
                </NumberInput.Root>
                {fieldState.error?.message && <Field.ErrorText>{fieldState.error.message}</Field.ErrorText>}
            </Field.Root>
        </div>
    );
}

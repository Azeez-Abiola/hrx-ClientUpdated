import * as React from 'react';
import { Control, FieldPath, FieldValues, Controller, useController } from 'react-hook-form';
import { Text, Box, RadioGroup, Fieldset, Stack, Checkbox, CheckboxGroup, Field } from '@chakra-ui/react';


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

type Option = { label: string; value: string } & Record<string, any>;



type RadioButtonProps<T extends FieldValues> = BaseProps<T> & {
    options: Option[];
    description?: string;
    labelWidth?: string | number;
    renderItem?: (item: Option) => React.ReactNode;
    isLoading?: boolean;
    multiple?: boolean;
    arrayValue?: boolean;
    triggerHeight?: string;
    errorTextFallback?: string;
    avatar?: boolean;
    value?: any;
    buttonDirection?: 'row' | 'column';
};

type CheckboxProps<T extends FieldValues> = BaseProps<T> & {
    options: Option[];
    description?: string;
    labelWidth?: string | number;
    renderItem?: (item: Option) => React.ReactNode;
    isLoading?: boolean;
    multiple?: boolean;
    arrayValue?: boolean;
    triggerHeight?: string;
    errorTextFallback?: string;
    avatar?: boolean;
    value?: any;
    buttonDirection?: 'row' | 'column';
};


export function RHFRadio<T extends FieldValues>({ name,
    control,
    options,
    label,
    disabled = false,
    renderItem,
    fieldProps,
    errorTextFallback,
    description,
    width,
    orientation = 'horizontal',
    buttonDirection = 'row',
    labelWidth }: RadioButtonProps<T>) {

    return (

        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => {
                const errorMsg = (fieldState.error?.message as string | undefined) ?? errorTextFallback;

                return (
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
                        <RadioGroup.Root p={2}
                            size={'md'}
                            color={'#475467'}
                            bg={'#F9FAFB'}
                            border={'1px solid #D0D5DD'}
                            rounded={'8px'} width={width} disabled={disabled} name={field.name} value={field.value} onValueChange={(e) => field.onChange(e.value)} >
                            <Stack direction={buttonDirection}>
                                {options.map((option) => (
                                    <RadioGroup.Item key={option.value} my={3} colorPalette={'purple'} value={option.value} disabled={option.disabled}>
                                        <RadioGroup.ItemHiddenInput onBlur={field.onBlur} />
                                        <RadioGroup.ItemIndicator border={'1px solid #D0D5DD'} />
                                        {renderItem ? renderItem(option) : <RadioGroup.Label>{option.label}</RadioGroup.Label>}
                                    </RadioGroup.Item>
                                ))}
                            </Stack>
                            {errorMsg && <Field.ErrorText>{errorMsg}</Field.ErrorText>}
                        </RadioGroup.Root>
                    </Field.Root>
                )
            }}
        />
    )
}


export function RHFCheckbox<T extends FieldValues>({ name,
    control,
    options,
    label,
    renderItem,
    description,
    width,
    orientation = 'horizontal',
    labelWidth }: CheckboxProps<T>) {
    const { field, fieldState } = useController({ name, control });

    return (
        <Fieldset.Root justifyContent={'start'} invalid={!!fieldState.error} >
            <CheckboxGroup value={field.value}
                onValueChange={field.onChange} name={name} >
                <Stack w={'full'} direction={'row'}>
                    <Fieldset.Legend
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
                    </Fieldset.Legend>

                    <Fieldset.Content color={'#475467'}
                        bg={'#F9FAFB'}
                        border={'1px solid #D0D5DD'}
                        rounded={'8px'} width={width} p={2}>

                        {options.map((option) => (
                            <>
                                <Checkbox.Root variant={'solid'} key={option.value} my={3} colorPalette={'purple'} value={option.value} disabled={option.disabled}>
                                    <Checkbox.Control border={'1px solid #D0D5DD'} > <Checkbox.HiddenInput /></Checkbox.Control>
                                    {renderItem ? renderItem(option) : <Checkbox.Label>{option.label}</Checkbox.Label>}
                                </Checkbox.Root>
                                {fieldState.error && <Field.ErrorText>{fieldState.error.message}</Field.ErrorText>}
                            </>

                        ))}
                    </Fieldset.Content>
                </Stack>
            </CheckboxGroup>
        </Fieldset.Root>
    )
}
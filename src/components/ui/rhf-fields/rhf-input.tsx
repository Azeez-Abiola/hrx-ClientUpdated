import * as React from 'react';
import { Control, FieldPath, FieldValues, useController } from 'react-hook-form';
import { Field, Text, Input, Textarea, Box, } from '@chakra-ui/react';
import { InputGroup } from '../input-group';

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

type InputProps<T extends FieldValues> = BaseProps<T> & {
    type?: React.InputHTMLAttributes<HTMLInputElement>['type'];
    inputProps?: Omit<
        React.ComponentProps<typeof Input>,
        'name' | 'value' | 'onChange' | 'onBlur' | 'ref'
    >;
    height?: string | number;
    readOnly?: boolean;
    value?: any;
    description?: string;
    labelWidth?: string | number;
    endElement?: React.ReactNode;
};


type TextareaProps<T extends FieldValues> = BaseProps<T> & {
    textareaProps?: Omit<
        React.ComponentProps<typeof Textarea>,
        'name' | 'value' | 'onChange' | 'onBlur' | 'ref'
    >;
    minH?: string | number;
    description?: string;
    readOnly?: boolean;
    value?: string;
    labelWidth?: string | number;
};


export function RHFInput<T extends FieldValues>({
    name,
    control,
    label,
    placeholder,
    disabled,
    fieldProps,
    trimOnBlur,
    type = 'text',
    inputProps,
    height = '3rem',
    width,
    readOnly,
    value,
    description,
    labelWidth,
    orientation = 'horizontal',
    endElement,
}: InputProps<T>) {
    const { field, fieldState } = useController({ name, control });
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
                {endElement ? (
                    <InputGroup endElement={endElement} w={width}>
                        <Input
                            {...inputProps}
                            type={type}
                            name={field.name}
                            ref={field.ref}
                            value={field.value ?? value}
                            onChange={(e) => field.onChange(e.target.value)}
                            onBlur={(e) => {
                                if (trimOnBlur) {
                                    const v = (e.target.value ?? '').trim();
                                    if (v !== field.value) field.onChange(v);
                                }
                                field.onBlur();
                            }}
                            disabled={disabled}
                            placeholder={placeholder}
                            readOnly={readOnly}
                            color={readOnly ? '#475467' : 'black'}
                            bg={readOnly ? '#F9FAFB' : 'white'}
                            p={3}
                            h={height}
                            w="full"
                            border={'1px solid #D0D5DD'}
                            rounded={'8px'}
                            fontSize={"14px"}
                            className='shadow-[0px_1px_2px_0px_#1018280D]'
                            _active={{
                                border: '',
                            }}
                        />
                    </InputGroup>
                ) : (
                    <Input
                        {...inputProps}
                        type={type}
                        name={field.name}
                        ref={field.ref}
                        value={field.value ?? value}
                        onChange={(e) => field.onChange(e.target.value)}
                        onBlur={(e) => {
                            if (trimOnBlur) {
                                const v = (e.target.value ?? '').trim();
                                if (v !== field.value) field.onChange(v);
                            }
                            field.onBlur();
                        }}
                        disabled={disabled}
                        placeholder={placeholder}
                        readOnly={readOnly}
                        color={readOnly ? '#475467' : 'black'}
                        bg={readOnly ? '#F9FAFB' : 'white'}
                        p={3}
                        h={height}
                        w={width}
                        border={'1px solid #D0D5DD'}
                        rounded={'8px'}
                        fontSize={"14px"}
                        className='shadow-[0px_1px_2px_0px_#1018280D]'
                        _active={{
                            border: '',
                        }}
                    />
                )}
                {fieldState.error?.message && <Field.ErrorText>{fieldState.error.message}</Field.ErrorText>}
            </Field.Root >
        </div>
    );
}

export function RHFTextarea<T extends FieldValues>({
    value,
    name,
    control,
    label,
    placeholder,
    disabled,
    fieldProps,
    trimOnBlur,
    textareaProps,
    minH = '100px',
    width,
    description,
    readOnly,
    orientation = 'horizontal'
}: TextareaProps<T>) {
    const { field, fieldState } = useController({ name, control });
    return (
        <div>
            <Field.Root orientation={orientation} invalid={!!fieldState.error} {...fieldProps}>
                <Box>
                    <Field.Label
                        w={'fit'}
                        color='#344054'
                        display={'flex'}
                        alignItems={'flex-start'}
                        flexDirection={'column'}
                    >
                        <Text>{label}</Text>
                        <Text fontWeight={'normal'} w={orientation === 'horizontal' ? !isMobile ? '15vw' : 'full' : 'full'} fontSize={'14px'} color={'#475467'}>
                            {description}
                        </Text>
                    </Field.Label>
                </Box>
                <Textarea
                    {...textareaProps}
                    name={field.name}
                    ref={field.ref}
                    value={field.value ?? value}
                    onChange={(e) => field.onChange(e.target.value)}
                    onBlur={(e) => {
                        if (trimOnBlur) {
                            const v = (e.target.value ?? '').trim();
                            if (v !== field.value) field.onChange(v);
                        }
                        field.onBlur();
                    }}
                    disabled={disabled}
                    placeholder={placeholder}
                    readOnly={readOnly}
                    p={3}
                    color={readOnly ? '#475467' : 'black'}
                    bg={readOnly ? '#F9FAFB' : 'white'}
                    border={'1px solid #D0D5DD'}
                    rounded={'8px'}
                    minH={minH}
                    w={width}
                    size='sm'
                />
                {fieldState.error?.message && <Field.ErrorText>{fieldState.error.message}</Field.ErrorText>}
            </Field.Root>
        </div>
    );
}

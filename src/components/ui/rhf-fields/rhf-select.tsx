import * as React from 'react';
import { Control, FieldPath, FieldValues, Controller } from 'react-hook-form';
import { Field, Select, Portal, Text, Box, useSelectContext, Flex } from '@chakra-ui/react';
import { Avatar } from '../avatar';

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

type RHFSelectProps<T extends FieldValues> = BaseProps<T> & {
    collection: any;
    isLoading?: boolean;
    multiple?: boolean;
    arrayValue?: boolean;
    renderItem?: (item: Option) => React.ReactNode;
    triggerHeight?: string;
    errorTextFallback?: string;
    avatar?: boolean;
    value?: any;
    labelWidth?: string | number;
};


export function RHFSelect<T extends FieldValues>({
    name,
    control,
    label,
    collection,
    placeholder = 'Select',
    isLoading = false,
    multiple = false,
    arrayValue = true,
    disabled = false,
    renderItem,
    triggerHeight = '3rem',
    fieldProps,
    errorTextFallback,
    description,
    readOnly,
    width,
    orientation = 'horizontal',
    avatar,
    labelWidth,
    bg = 'white',
    value
}: RHFSelectProps<T>) {
    const SelectValue = () => {
        const select = useSelectContext();
        const items = select.selectedItems as Array<{
            label: string;
            avatar: string;
            name: string;
            image: string;
        }>;

        const [selectedItems, setSelectedItems] = React.useState<
            Array<{ label: string; avatar: string; name: string; image: string }>
        >([]);

        React.useEffect(() => {
            if (items) {
                setSelectedItems(items);
            }
        }, [items]);

        if (!items || items.length === 0) {
            return (
                <Select.ValueText
                    fontSize="14px"
                    placeholder={placeholder}
                    p={2}
                    _placeholder={{ color: "#667085" }}
                    color="#101828"
                >
                    {placeholder}
                </Select.ValueText>
            );
        }

        return (
            <Flex gap={2} h={'fit'} wrap="wrap" p={2}>
                {selectedItems.map((item, index) => (
                    <Flex
                        key={index}
                        align="center"
                        border={'1px solid #D0D5DD'}
                        borderRadius="md"
                        p="4px 8px"
                    >
                        <Avatar className='size-6' src={item.avatar || item.image} name={item.label || item.name} />
                        <Text ml={2} fontWeight={'medium'} fontSize="14px">
                            {item.label || item.name}
                        </Text>
                    </Flex>
                ))}
            </Flex>
        );
    };

    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => {
                const errorMsg = (fieldState.error?.message as string | undefined) ?? errorTextFallback;

                const currentValue = field.value ?? value;

                const valueForSelect = multiple
                    ? (currentValue ?? [])
                    : arrayValue
                        ? (currentValue ?? [])
                        : [currentValue ?? ''];

                return (
                    <div>
                        <Field.Root orientation={orientation} justifyContent={'start'} invalid={!!fieldState.error} {...fieldProps}>
                            <Box>
                                <Field.Label
                                    pb={0}
                                    w={labelWidth ?? 'fit'}
                                    color='#344054'
                                    display={'flex'}
                                    alignItems={'flex-start'}
                                    flexDirection={'column'}
                                >
                                    <Text>{label}</Text>
                                    {description && <Text fontWeight={'normal'} w={orientation === 'horizontal' ? !isMobile ? '15vw' : 'full' : 'full'} fontSize={'14px'} color={'#475467'}>
                                        {description}
                                    </Text>}
                                </Field.Label>
                            </Box>
                            <Select.Root
                                multiple={multiple}
                                collection={collection}
                                name={field.name}
                                value={valueForSelect}
                                border={'1px solid #D0D5DD'}
                                rounded={'md'}
                                width={width}
                                disabled={disabled}
                                readOnly={readOnly}
                                color={readOnly ? '#475467' : 'black'}
                                bg={readOnly ? '#F9FAFB' : bg}
                                onInteractOutside={() => field.onBlur()}
                                onValueChange={(event) => {
                                    if (multiple) {
                                        field.onChange(event.value);
                                    } else {
                                        const v = event.value[0] ?? '';
                                        field.onChange(arrayValue ? [v] : v);
                                    }
                                }}
                            >
                                {multiple && <Select.HiddenSelect />}
                                <Select.Control>
                                    <Select.Trigger h={avatar ? 'fit' : triggerHeight}>
                                        {isLoading ? (
                                            <Text p={1}>Loading...</Text>
                                        ) : (
                                            avatar ? <SelectValue /> : <Select.ValueText placeholder={placeholder} fontSize={'14px'} p={2} _placeholder={{ color: '#667085' }} color='#101828' />
                                        )}
                                    </Select.Trigger>
                                    <Select.IndicatorGroup>
                                        <Select.Indicator />
                                        <Select.ClearTrigger />
                                    </Select.IndicatorGroup>
                                </Select.Control>

                                <Portal>
                                    <Select.Positioner w={width} >
                                        <Select.Content p={2} w={'96%'} zIndex='9999' bg='white'>
                                            {collection.items.map((item: Option) => (
                                                <Select.Item
                                                    justifyContent={'start'}
                                                    item={item as any}
                                                    key={item.value ?? item.label ?? item.title ?? item.name}
                                                    p={1}
                                                    mb={1}
                                                    w={'full'}
                                                    color='#101828'
                                                >
                                                    {avatar &&
                                                        <Avatar
                                                            name={item.label || item.title || item.name}
                                                            src={item.avatar || item.image}
                                                            size='xs'
                                                        />
                                                    }
                                                    {renderItem ? renderItem(item) : item.label || item.title || item.name}
                                                    <Select.ItemIndicator />
                                                </Select.Item>
                                            ))}
                                        </Select.Content>
                                    </Select.Positioner>
                                </Portal>
                            </Select.Root>
                            {errorMsg && <Field.ErrorText>{errorMsg}</Field.ErrorText>}
                        </Field.Root>
                    </div>
                );
            }}
        />
    );
}


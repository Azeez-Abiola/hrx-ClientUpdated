'use client';

import type { ButtonProps, GroupProps, InputProps, StackProps } from '@chakra-ui/react';
import {
  Box,
  HStack,
  IconButton,
  Input,
  Stack,
  mergeRefs,
  useControllableState,
  Field,
} from '@chakra-ui/react';
import { Control, FieldPath, FieldValues, useController } from 'react-hook-form';
import React, { forwardRef, useRef } from 'react';
import { LuEye, LuEyeOff } from 'react-icons/lu';
import { InputGroup } from './input-group';

export interface PasswordVisibilityProps {
  defaultVisible?: boolean;
  visible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
  visibilityIcon?: { on: React.ReactNode; off: React.ReactNode };
}

export interface PasswordInputProps<T extends FieldValues> extends InputProps, PasswordVisibilityProps {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  rootProps?: GroupProps;
}

const PasswordInputInner = <T extends FieldValues>(
  props: PasswordInputProps<T>,
  ref: React.ForwardedRef<HTMLInputElement>,
) => {
  const {
    label,
    control,
    name,
    rootProps,
    defaultVisible,
    visible: visibleProp,
    onVisibleChange,
    visibilityIcon = { on: <LuEye />, off: <LuEyeOff /> },
    ...rest
  } = props;

  const { field, fieldState } = useController({
    name,
    control,
    defaultValue: rest.defaultValue as any,
  });

  const [visible, setVisible] = useControllableState({
    value: visibleProp,
    defaultValue: defaultVisible || false,
    onChange: onVisibleChange,
  });

  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <Field.Root w='full' invalid={!!fieldState.error}>
      <InputGroup
        width='full'
        endElement={
          <VisibilityTrigger
            disabled={rest.disabled}
            onPointerDown={(e) => {
              if (rest.disabled) return;
              if (e.button !== 0) return;
              e.preventDefault();
              setVisible(!visible);
            }}
            className='absolute top-4 right-1'
          >
            {visible ? visibilityIcon.off : visibilityIcon.on}
          </VisibilityTrigger>
        }
        {...rootProps}
      >
        <Stack w='full'>
          {label && (
            <Field.Label className='font-medium text-sm'>{label}</Field.Label>
          )}
          <Input
            {...rest}
            {...field}
            ref={mergeRefs(ref, inputRef, field.ref)}
            type={visible ? "text" : "password"}
            placeholder='••••••••'
            aria-label='Password'
            border={'1px solid #D0D5DD'}
            className='shadow-[0px_1px_2px_0px_#1018280D] rounded-[8px] p-2 h-[3rem]'
          />
          {fieldState.error && (
            <Field.ErrorText>{fieldState.error.message}</Field.ErrorText>
          )}
        </Stack>
      </InputGroup>
    </Field.Root>
  );
};

export const PasswordInput = forwardRef(PasswordInputInner) as <T extends FieldValues>(
  props: PasswordInputProps<T> & { ref?: React.Ref<HTMLInputElement> },
) => React.ReactElement;

const VisibilityTrigger = forwardRef<HTMLButtonElement, ButtonProps>(
  function VisibilityTrigger(props, ref) {
    return (
      <IconButton
        tabIndex={-1}
        ref={ref}
        aspectRatio='square'
        size='sm'
        variant='ghost'
        height='calc(100% - {spacing.2})'
        aria-label='Toggle password visibility'
        {...props}
      />
    );
  },
);

interface PasswordStrengthMeterProps extends StackProps {
  max?: number;
  value: number;
}

export const PasswordStrengthMeter = forwardRef<HTMLDivElement, PasswordStrengthMeterProps>(
  function PasswordStrengthMeter(props, ref) {
    const { max = 4, value, ...rest } = props;

    const percent = (value / max) * 100;
    const { label, colorPalette } = getColorPalette(percent);

    return (
      <Stack align='flex-end' gap='1' ref={ref} {...rest}>
        <HStack width='full' ref={ref} {...rest}>
          {Array.from({ length: max }).map((_, index) => (
            <Box
              key={index}
              height='1'
              flex='1'
              rounded='sm'
              data-selected={index < value ? '' : undefined}
              layerStyle='fill.subtle'
              colorPalette='gray'
              _selected={{
                colorPalette,
                layerStyle: 'fill.solid',
              }}
            />
          ))}
        </HStack>
        {label && <HStack textStyle='xs'>{label}</HStack>}
      </Stack>
    );
  },
);

function getColorPalette(percent: number) {
  switch (true) {
    case percent < 33:
      return { label: 'Low', colorPalette: 'red' };
    case percent < 66:
      return { label: 'Medium', colorPalette: 'orange' };
    default:
      return { label: 'High', colorPalette: 'green' };
  }
}
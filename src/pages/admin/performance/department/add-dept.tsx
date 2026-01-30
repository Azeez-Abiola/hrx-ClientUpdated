import { useForm } from "react-hook-form"
import { Box, Flex, Image, Stack } from "@chakra-ui/react"
import bgCircles from '/bgs/circles.png'
import { CloseButton } from "@/components/ui/close-button"
import { PageTitle } from "@/components/ui/page-title"
import { RHFInput, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields"
import { Button } from "@/components/ui/button"
import useDepartmentStore from "@/store/department"

export const AddDepartment = ({ onClose }: { onClose: () => void }) => {
  const { control, handleSubmit, reset, watch } = useForm<{
    name: string; description: string
  }>({
    mode: 'onChange',
    defaultValues: {
      name: '',
      description: ''
    }
  });

  const name = watch("name");
  const description = watch("description");
  const isEmpty = !name?.trim() || !description?.trim();

  const { createDepartment, fetchDepartments, creating } = useDepartmentStore();

  return (
    <Box bg='white' bgImage={`url(${bgCircles})`} bgRepeat='no-repeat' p={6} rounded='12px'>
      <Flex justifyContent='space-between'>
        <Image src='/icons/stacks.svg' w='34px' h='34px' alt='department' />
        <CloseButton onClick={onClose} />
      </Flex>
      <PageTitle title="Add Department" fontSize='18px' py={4} />
      <form
        onSubmit={handleSubmit(async ({ name, description }) => {
          await createDepartment(name, description);
          await fetchDepartments();
          reset();
          onClose();
        })}
      >
        <Stack gap={4}>
          <RHFInput
            label="Name"
            name='name'
            control={control}
            orientation="vertical"
          />
          <RHFTextarea
            label="Description"
            placeholder="Provide a brief description of the department."
            name='description'
            control={control}
            orientation="vertical"
          />
          <Flex justify='end'>
            <Button type="submit" disabled={isEmpty || creating} loading={creating}>
              Save
            </Button>
          </Flex>
        </Stack>
      </form>
    </Box>
  )
}
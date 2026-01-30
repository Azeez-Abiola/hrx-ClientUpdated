import { PageTitle } from "@/components/ui/page-title"
import { RHFInput } from "@/components/ui/rhf-fields/rhf-fields"
import type { ApplicationFormData } from "@/schemas"
import { useForm } from "react-hook-form"
import { Flex, HStack, Stack } from "@chakra-ui/react"
import { FiEdit } from "react-icons/fi"
import { Button } from "@/components/ui/button"
import { LuTrash2 } from "react-icons/lu"
import { Divider } from "@/components/ui/divider"
import { useState } from "react"
import { TbCancel } from "react-icons/tb"

export const JobDetails = () => {
  const [readOnly, setReadOnly] = useState(true)
  const {
    control,
  } = useForm<ApplicationFormData>({
  })
  return (
    <>
      <Flex justifyContent={'space-between'} alignContent={'center'} borderBlock={'1px solid #EAECF0'} py={'1rem'}>
        <PageTitle title="Job Details" fontSize={'18px'} />
        <HStack>

          <Button variant="ghost" icon={readOnly ? <FiEdit /> : <TbCancel />} onClick={() => setReadOnly(!readOnly)} >
            {readOnly ? 'Edit' : 'Cancel'}
          </Button>
          <Button variant="ghost" icon={<LuTrash2 />} children='Delete' />
        </HStack>
      </Flex>
      <Stack gap={4} my={4}>
        <RHFInput name="jobTitle" control={control} width={'90%'} readOnly={readOnly} value={roles.title} label="Job Title" />
        <Divider />
        <RHFInput name="department" control={control} width={'90%'} readOnly={readOnly} value={roles.department} label="Department" />
        <Divider />
        <RHFInput name="location" control={control} width={'90%'} readOnly={readOnly} value={roles.location} label="Location" />
        <Divider />
        <RHFInput name="gender" control={control} width={'90%'} readOnly={readOnly} value={roles.gender} label="Gender" />
        <Divider />
        <RHFInput name="status" control={control} width={'90%'} readOnly={readOnly} value={roles.status} label="Status" />
        <Divider />
      </Stack>
      {!readOnly && <Button variant="primary" onClick={() => setReadOnly(true)} icon={<FiEdit />} children='Save' />}
    </>
  )
}

const roles = {
  title: 'Maintenance Supervisor (Electrical)',
  department: 'Operations',
  description:
    'Carry out maintenance of all electrical and automated equipments and their controls while ensuring high equipment relaibility, high product quality, zero safety.',
  location: 'Kano',
  gender: 'Both',
  status: 'Open',
};

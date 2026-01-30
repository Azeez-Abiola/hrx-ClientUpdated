import { useEffect } from "react"
import { CloseButton } from "@/components/ui/close-button"
import { PageTitle } from "@/components/ui/page-title"
import { Box, createListCollection, Flex, HStack, Image } from "@chakra-ui/react"
import bgCircles from '/bgs/circles.png'
import { RHFInput, RHFSelect, RHFTextarea } from "@/components/ui/rhf-fields/rhf-fields"
import { useForm } from "react-hook-form"
import { SmallFileUpload } from "@/components/ui/file-upload"
import useUserStore from "@/store/users"
import { Button } from "@/components/ui/button"
import { showSuccessToast } from "@/components/ui/toast"

export const CreateAnnouncement = ({ onClose }: { onClose?: () => void }) => {
    const { control } = useForm();

    const { users, fetchAllUsers, loading } = useUserStore();

    useEffect(() => {
        if (Array.isArray(users) ? users.length === 0 : !users?.results) {
            fetchAllUsers();
        }
    }, [users, fetchAllUsers]);

    const userList = createListCollection({
        items: (Array.isArray(users) ? users : users?.results || []).map((d) => ({
            label: `${d.firstName} ${d.lastName}`,
            value: d._id
        }))
    });

    const handleCancel = () => {
        showSuccessToast('Announcement canceled!');
        onClose?.();
    }

    return (
        <Box bg='white' bgImage={`url(${bgCircles})`} bgRepeat='no-repeat' p={6} rounded='12px'>
            <Flex justifyContent='space-between'>
                <Image src='/icons/key-result.svg' alt='key result' />
                <CloseButton onClick={onClose} />
            </Flex>
            <PageTitle title="Announcement" fontSize='18px' py={4} />
            <form className="max-w-[552px] flex flex-col gap-3 m-auto">
                <RHFSelect control={control} name="notify" label="Notify" collection={userList} orientation="vertical" multiple isLoading={loading} />
                <Flex gap={4}>
                    <RHFSelect control={control} name="type" label="Announcement Type" collection={announcementTypeCollection} orientation="vertical" width='269px' />
                    <SmallFileUpload label="Image Upload" />
                </Flex>
                <RHFInput control={control} name="subject" label="Subject" placeholder="Add a Subject" orientation="vertical" />
                <RHFTextarea control={control} name="body" label="Message" placeholder="Say something" orientation="vertical" />
                <HStack mt={4}>
                    <Button variant='outline' className="w-full" onClick={handleCancel}>Cancel</Button>
                    <Button variant="purple" className="w-full" onClick={() => showSuccessToast('Announcement created!')}>Submit</Button>
                </HStack>
            </form>
        </Box>
    )
}

const announcementTypeCollection = createListCollection({
    items: [
        { label: 'Announcement', value: 'announcement' },
        { label: 'Event', value: 'event' },
        { label: 'Policy', value: 'policy' },
    ]
})
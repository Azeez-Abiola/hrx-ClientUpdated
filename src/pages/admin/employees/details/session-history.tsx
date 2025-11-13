import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Flex, HStack, Skeleton, Text, VStack } from "@chakra-ui/react";
import { PageTitle } from "@/components/common/page-title";
import { MoreButton } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { MdOutlineHourglassEmpty } from "react-icons/md";
import useUserStore from "@/store/users";
import { formatDateTime } from "@/utils/lib";
import { User } from "@/utils/model";
import { Paginator } from "@/components/ui/paginator";
import { Error } from '@/components/ui/error';
import _ from "lodash";

interface SessionHistoryItemProps {
  icon: string;
  device: string;
  placeDateTime: string;
}

const SessionHistoryItem = ({ icon, device, placeDateTime }: SessionHistoryItemProps) => {
  return (
    <Box>
      <Divider />
      <Flex justify='space-between'>
        <HStack>
          <img src={icon} alt={icon} />
          <Text color='#344054'>{device}</Text>
        </HStack>
        <Text color='#344054'>{placeDateTime}</Text>
      </Flex>
    </Box>
  )
};

const iconFor = (uaOrDevice: string) =>
  /iphone|android|mobile|phone/i.test(uaOrDevice) ? "/icons/phone-gray.svg" : "/icons/monitor-gray.svg";

const SessionHistory = ({ user }: { user?: User }) => {
  const { id: userId } = useParams<{ id: string }>();
  const { userSessions, loading, fetchUserSessions, sessionsError } = useUserStore();
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    if (userId) fetchUserSessions({ userId, page, limit });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, page, limit]);

  const items = useMemo(() => {
    const rows = userSessions?.results ?? [];
    return rows.map((s) => ({
      icon: iconFor(s.userAgent || s.deviceName || ""),
      device: s.deviceName || s.userAgent || "Unknown device",
      placeDateTime: `${s.location || "Unknown location"} • ${formatDateTime(s.loginAt)}`,
    }));
  }, [userSessions]);

  const totalPages = userSessions?.pageCount ?? 1;

  if (sessionsError) return <Error />;


  return (
    <>
      <Flex justify='space-between' align='center' mb={5}>
        <PageTitle
          title='Session History'
          subText={`We’ll alert you via ${user?.email} if there is any unusual activity on your account.`}
          fontSize='18px'
        />
        <MoreButton />
      </Flex>

      {loading ? (
        Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} w="full" height="65px" rounded='md' mb={6} />
        ))
      ) : items.length ? (
        <>
          {items.map((s, i) => (
            <SessionHistoryItem key={i} icon={s.icon} device={s.device} placeDateTime={s.placeDateTime} />
          ))}
          {totalPages > 1 && (
            <Paginator current={page} total={totalPages} onChange={setPage} />

          )}
        </>
      ) : (
        <VStack mt={10}>
          <MdOutlineHourglassEmpty size={45} />
          <Text className="text-[#6A6C88]">No session history available.</Text>
        </VStack>
      )}
    </>
  );
};

export default SessionHistory;
import { Link } from 'react-router-dom';
import { Badge, Box, Flex, HStack, Image, Skeleton, Stack, Text } from '@chakra-ui/react';
import { Button, ButtonVariant, MoreButton } from '@/components/ui/button';
import { UserAvatars } from '@/components/collection/user-avatars';
import graph from '/icons/graph.svg';
import { LuArrowRight } from 'react-icons/lu';
import greenArrow from "/icons/arrow-green.svg";
import { cn } from '@/utils/lib';
import { useNavigate } from 'react-router-dom';
import { CgCalendar } from 'react-icons/cg';
import { Modal } from '@/components/ui/modal';
export interface CardProps {
  icon?: string;
  title?: string;
  isTitleBold?: boolean;
  subText?: string;
  number?: number | string;
  unitLabel?: string;
  users?: string[];
  button?: boolean;
  buttonText?: string;
  modal?: boolean;
  modalTriggerContent?: string;
  modalContent?: React.ReactNode;
  modalButtonVariant?: ButtonVariant
  badge?: boolean;
  menu?: boolean;
  link?: boolean;
  linkText?: string;
  linkUrl?: string;
  trend?: boolean;
  trendChange?: string;
  trendText?: string
  graph?: boolean
  date?: string;
  isDateHighlighted?: boolean
  width?: string | number
  onClick?: () => void
}

interface MetricCardProps {
  cardData: CardProps[];
  defaultWidth?: string | number;
  loading?: boolean;
}

const TrendRow = ({ change, text }: { change?: string; text?: string }) => (
  <HStack gap={1}>
    <span className="flex items-center text-[#067647] gap-1">
      <img src={greenArrow} alt="green arrow" />
      {change}
    </span>
    <span className="text-[#475467]">{text}</span>
  </HStack>
);

const Title = ({ text, bold = false }: { text?: string; bold?: boolean }) => (
  <Text fontSize='sm' fontWeight={bold ? 'bold' : 'medium'} color='gray.600'>
    {text}
  </Text>
);

const SubText = ({ text }: { text?: string }) => (
  <Text fontSize='sm' fontWeight='medium' color='#808080' className='absolute bottom-8'>
    {text}
  </Text>
)

const DateHighlight = ({ text }: { text?: string }) => (
  <Flex
    justify={'center'}
    align={'center'}
    rounded={'full'}
    bg={'#ECFDF3'}
    fontSize={'14px'}
    p={'6px 12px'}
    fontWeight={'medium'}
    border={'1px solid #ABEFC6'}
    color={'#067647'}
  >
    <CgCalendar className='mr-1' color='#17B26A' /> {text}
  </Flex>
)

const MetricCard = ({ cardData, defaultWidth = 'full', loading = false }: MetricCardProps) => {
  const navigate = useNavigate();
  return (
    <Flex w='full' gap={4} justify='start' wrap='wrap'>
      {loading ? (
        <HStack>
          {[...Array(cardData?.length || 4)].map((_, index) => (
            <Skeleton key={index} w={defaultWidth} height="188px" rounded='12px' />
          ))}
        </HStack>
      ) : null}

      {!loading && cardData.map((card, index) => {
        const showTrendUnderNumber = !!card.trend && !!card.graph;
        const { isTitleBold = false } = card;

        return (
          <Box
            key={index}
            minW='311px'
            maxW='400px'
            w={card.width ?? defaultWidth}
            bg='white'
            boxShadow='xs'
            borderRadius='12px'
            borderColor='#EAECF0'
            p='24px'
            position='relative'
            onClick={() => navigate(card.linkUrl ?? '#')}
            cursor={card.linkUrl ? 'pointer' : 'default'}
          >
            <Stack gap={4}>
              <HStack justify='space-between' align='center'>
                {card.icon ? <Image src={card.icon} boxSize='48px' /> : <Title text={card.title} bold={isTitleBold} />}
                {card.menu && <MoreButton bg='transparent' />}
              </HStack>

              {card.icon && <Title text={card.title} bold={isTitleBold} />}

              <HStack align='center' justify={(card.button || card.link || card.trend) ? 'space-between' : 'start'} gap={4}>
                <Stack gap={0}>
                  <div className='flex items-end gap-2'>
                    {card.number !== undefined && card.number !== null && (
                      <Text fontSize='36px' fontWeight='bold' color='black'>
                        {card.number}
                      </Text>
                    )}
                    {card.unitLabel && (
                      <Text fontSize='22px' fontWeight='semibold' color='black' pb={1.5}>
                        {card.unitLabel}
                      </Text>
                    )}
                    {card.date && card.isDateHighlighted && <DateHighlight text={card.date} />}
                  </div>

                  {showTrendUnderNumber && (
                    <TrendRow change={card.trendChange} text={card.trendText} />
                  )}
                </Stack>

                {card.trend && !card.graph && (
                  <TrendRow change={card.trendChange} text={card.trendText} />
                )}

                {card.link && (
                  <Link to={card.linkUrl ?? '#'} className='flex items-center gap-1 text-[#475467]'>
                    {card.linkText} <LuArrowRight />
                  </Link>
                )}

                {card.users && <UserAvatars users={card.users} />}

                {card.button && (
                  <div className={cn(card.date && !card.isDateHighlighted && 'absolute right-6 top-8')}>
                    <Button variant='outline'>
                      {card.buttonText}
                    </Button>
                  </div>
                )}

                {card.modal && (
                  <Modal
                    triggerContent={card.modalTriggerContent}
                    modalContent={card.modalContent}
                    triggerVariant={card.modalButtonVariant || 'primary'}
                  />
                )}

                {card.badge && <Badge />}

                {card.graph && <img src={graph} alt='graph' />}
              </HStack>

              <HStack justify='space-between'>
                <SubText text={card.subText} />
                {card.date && !card.isDateHighlighted && (
                  <Text className='font-bold text-lg absolute right-6 bottom-8'>{card.date}</Text>
                )}
              </HStack>
            </Stack>
          </Box>
        );
      })}
    </Flex>
  );
};

export default MetricCard;
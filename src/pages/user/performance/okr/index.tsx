import { useNavigate } from "react-router-dom";
import { PageTitle } from "@/components/ui/page-title"
import { Button } from "@/components/ui/button";
import { Box, Flex, HStack, Stack, Text, VStack } from "@chakra-ui/react";
import { Divider } from "@/components/ui/divider";
import { SectionBox } from "@/components/ui/section-box";
import { SearchInput } from "@/components/ui/search-input";
import { InlineProgress } from "@/components/ui/inline-progress";
import { FaPlus } from "react-icons/fa6";
import { GoClock } from "react-icons/go";
import { BsChat } from "react-icons/bs";
import { LuFolder } from "react-icons/lu";
import gradientBg from "@/assets/bgs/gradient-bg.png";
import { Badge } from "@/components/ui/badge";

const MetaRow: React.FC<{ left: React.ReactNode; right: React.ReactNode }> = ({ left, right }) => (
  <Flex align="center" justify="space-around" h="56px">
    <HStack>{left}</HStack>
    <Divider orientation="vertical" h="56px" />
    <HStack>{right}</HStack>
  </Flex>
);

const OKR = () => {
  const navigate = useNavigate()
  return (
    <>
      <Flex justify='space-between'>
        <PageTitle title="My Performance" subText="View and manage your Objectives and Key Results." />
        <HStack>
          <Button variant="outline" children='Appraisal' onClick={() => navigate('/user/performance/appraisal')} />
          <Button variant="primary" children='Add Objective' onClick={() => navigate('/user/performance/okr/new')} />
        </HStack>
      </Flex>

      <Divider />

      <Stack gap={4}>
        <Box bgImage={`url(${gradientBg})`} className="h-[107px] p-4 rounded-[8px] flex items-center justify-between">
          <PageTitle title='Overall Performance' subText="3 of 6 completed" titleColor="white" subTextColor="white" fontSize='23px' />
          <InlineProgress w='810px' value={72} rangeProps={{ bg: "#00732A" }} showPercent />
        </Box>

        <SectionBox p={0}>
          <Flex roundedTop='12px' className="bg-[#FAFBFD] p-3 items-center justify-between">
            <PageTitle title='Objectives' fontSize='20px' />
            <SearchInput />
          </Flex>
          <Divider my={0} />

          <Box p={4}>
            <Flex wrap='wrap' gap={3} justify='center'>
              {okrs.map((okr, i) => (
                <SectionBox w='360px' p={0} key={i} cursor='pointer' onClick={() => navigate('/user/performance/okr/objective')}>
                  <HStack px={3} gap={5} h='76px'>
                    <Badge variant='success' size='lg'>{okr.id}</Badge>
                    <PageTitle title={okr.title} fontSize='18px' />
                  </HStack>

                  <Divider my={0} />

                  <Box bg='#F9FAFB'>
                    {(okr.objectives ?? []).map((obj, j) => {
                      const rows: [React.ReactNode, React.ReactNode][] = [
                        [
                          (<><img src="/icons/opened.svg" alt="open" /><Badge variant='success' size='lg'>Opened</Badge></>),
                          (<><GoClock color="#8E8E93" /><span className="font-semibold">{obj.deadline}</span><span className="text-[#8E8E93]">&nbsp;Deadline</span></>),
                        ],
                        [
                          (<><img src="/icons/menu.svg" alt="list" /><span className="font-semibold">{obj.keyResults}</span><span className="text-[#8E8E93]">Key Results</span></>),
                          (<><LuFolder color="#8E8E93" /><span className="font-semibold">{obj.docs}</span><span className="text-[#8E8E93]">Docs</span></>),
                        ],
                        [
                          (<><BsChat color="#8E8E93" /><span className="font-semibold">{obj.comments}</span><span className="text-[#8E8E93]">Comments</span></>),
                          (<><img src="/icons/calendar.svg" alt="calendar" /><span className="font-semibold">{obj.createdAt}</span></>),
                        ],
                      ];

                      return (
                        <Box key={j}>
                          {rows.map(([left, right], idx) => (
                            <Box key={idx}>
                              <MetaRow left={left} right={right} />
                              {idx < rows.length - 1 && <Divider my={0} />}
                            </Box>
                          ))}
                        </Box>
                      );
                    })}
                  </Box>

                  <Divider my={0} />
                  <InlineProgress w='247px' value={okr.value} rangeProps={{ bg: "#00732A" }} showPercent />
                </SectionBox>
              ))}
              <SectionBox border='1px dashed #EAECF0' bg='#F9FAFB' className="flex items-center justify-center w-[360px]">
                <VStack className="text-[#8E8E93]">
                  <FaPlus />
                  <Text>Add Objective</Text>
                </VStack>
              </SectionBox>
            </Flex>
          </Box>

          <Divider my={0} />
          <Text p={5}>Paginator goes here.</Text>
        </SectionBox>
      </Stack>
    </>
  )
}

const okrs = [
  {
    id: 1,
    title: 'Dulux E-commerce Solution',
    value: '30/30%',
    objectives: [
      {
        deadline: '08/25',
        keyResults: 8,
        docs: 12,
        comments: 8,
        createdAt: 'Jan 15, 2025',
      }
    ]
  },
  {
    id: 2,
    title: 'Grand Cereal website Redesign ',
    value: '4/12%',
    objectives: [
      {
        deadline: '07/25',
        keyResults: 8,
        docs: 12,
        comments: 8,
        createdAt: 'Mar 25, 2025',
      }
    ]
  },
  {
    id: 3,
    title: 'UACR Website Redesign',
    value: '15/30%',
    objectives: [
      {
        deadline: '09/25',
        keyResults: 8,
        docs: 12,
        comments: 8,
        createdAt: 'Jul 17, 2025',
      }
    ]
  },
  {
    id: 4,
    title: 'Create a Human Resources solution UAC ',
    value: '20/20%',
    objectives: [
      {
        deadline: '10/25',
        keyResults: 8,
        docs: 12,
        comments: 8,
        createdAt: 'Sept 5, 2025',
      }
    ]
  },
  {
    id: 5,
    title: 'OPS Compass Design',
    value: '1/8%',
    objectives: [
      {
        deadline: '18/25',
        keyResults: 8,
        docs: 12,
        comments: 8,
        createdAt: 'Dec 15, 2025',
      }
    ]
  }
]

export default OKR;
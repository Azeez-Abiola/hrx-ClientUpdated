import React from "react";
import { Box, Heading, VStack, Tabs, Text, useMediaQuery } from "@chakra-ui/react";
import { Divider } from "@/components/ui/divider";
import { LiaLaptopSolid } from "react-icons/lia";
import { AnimatedTabContent } from "@/components/common/tab/animated-tab-content";
import { BioData } from "./biodata";
import { DataConsentForm } from "./data-consent-form";
import { BankDetails } from "./bank-details";
import { EmergencyContactForm } from "./emergency-contact";
import { MedicalConsent } from "./medical-consent";
import { LifeInsurance } from "./life-insurance";
import { Documents } from "./documents";

type FormTab = {
  label: string;
  value: string;
  component: React.ReactElement<any>;
};

const formTabs: FormTab[] = [
  { label: 'Bio Data', value: 'bio-data', component: <BioData /> },
  { label: 'Data Consent', value: 'consent-form', component: <DataConsentForm /> },
  { label: 'Bank Details', value: 'bank-details', component: <BankDetails /> },
  { label: 'Emergency Contact', value: 'emergency-contact', component: <EmergencyContactForm /> },
  { label: 'Medical Exam Consent', value: 'medical-exam', component: <MedicalConsent /> },
  { label: 'Life Insurance', value: 'insurance-form', component: <LifeInsurance /> },
  { label: 'Documents', value: 'documents', component: <Documents /> }
];

const Onboarding = () => {
  const [activeTab, setActiveTab] = React.useState("bio-data");

  const getNext = (currentValue: string) => {
    const index = formTabs.findIndex(t => t.value === currentValue);
    return formTabs[index + 1]?.value ?? null;
  };

  const getPrev = (currentValue: string) => {
    const index = formTabs.findIndex(t => t.value === currentValue);
    return formTabs[index - 1]?.value ?? null;
  };

  const [isDesktop] = useMediaQuery(["(min-width: 1024px)"], { ssr: false, fallback: [false] });
  if (!isDesktop) {
    return (
      <Box
        minH="100vh"
        bg="white"
        display="flex"
        alignItems="center"
        justifyContent="center"
        px={6}
        textAlign="center"
      >
        <VStack gap={4}>
          <LiaLaptopSolid size={60} />
          <Heading fontSize="24px" color="#101828">
            Laptop Required
          </Heading>
          <Text color="#475467" maxW="420px">
            The onboarding process must be completed on a laptop or desktop
            device. Please switch to a larger screen to continue.
          </Text>
        </VStack>
      </Box>
    );
  }


  return (
    <Box className="bg-white mx-auto relative" maxW='1200px'>
      <Box className="pt-6 w-full bg-white" zIndex={100}>
        <VStack>
          <Heading className="text-[#101828] font-semibold text-[30px]">
            Onboarding Forms
          </Heading>
          <Text className="text-[#475467]">
            Carefully fill all forms with accurate information.
          </Text>
        </VStack>
        <Divider mt={4} mb={0} />
      </Box>

      <Box py={6}>
        <Tabs.Root
          value={activeTab}
          onValueChange={(details) => setActiveTab(details.value)}
          orientation="vertical"
          variant='plain'
          gap={10}
        >
          <Box className="flex gap-4 fixed">
            <Tabs.List>
              {formTabs.map((tab, i) => (
                <Tabs.Trigger key={i} value={tab.value}
                  className={`
                p-4 text-left text-[#475467] font-medium rounded-none
                data-[selected]:border-l-2
                data-[selected]:border-[#EF0909]
                data-[selected]:text-[#EF0909]
                data-[selected]:font-semibold
                `}
                >
                  {tab.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            <Divider orientation='vertical' h='100vh' my={0} />
          </Box>

          <Box flex={1} maxW='961px' ml='15rem' overflowY={'auto'}>
            {formTabs.map((tab, i) => (
              <AnimatedTabContent value={tab.value} key={i}>
                {React.cloneElement(
                  tab.component as React.ReactElement<{
                    goNext?: () => void;
                    goBack?: () => void;
                  }>,
                  {
                    goNext: () => {
                      const next = getNext(tab.value);
                      if (next) setActiveTab(next);
                    },
                    goBack: () => {
                      const prev = getPrev(tab.value);
                      if (prev) setActiveTab(prev);
                    }
                  }
                )}
              </AnimatedTabContent>
            ))}
          </Box>
        </Tabs.Root>
      </Box>
    </Box>
  )
}

export default Onboarding;
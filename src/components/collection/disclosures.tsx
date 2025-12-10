import { Text } from "@chakra-ui/react"

export const ConflictOfInterestDisclosure = () => {
  return (
    <Text className="text-dark py-2">
      Under UACN Code of Business Conduct all employees are expected to act loyally and faithfully to the company, making business decisions in the best interest of the company. Employees are expected to avoid personal activities and financial interests or dealings that could conflict with their responsibilities or duties or make any secret profit or achieve other unnecessary benefits or deprive the company of legitimate information for personal gain.<br /><br />
      All employees, their spouses, fathers, mothers, siblings, and children/wards shall not do business with UACN as a Service Provider (Supplier, Contractor, Consultant, Professional Adviser etc.). An employee’s spouse, father, mother, sibling, and child/wards can be a distributor of the company’s products with full disclosure by the employee to the company through his/her Line Manager.<br /><br />
      Furthermore, an employee whose spouse/child/ward/parent(s)/sibling is employed in UAC or any Business Unit shall make the disclosure to the company through his/her Line Manager.<br /><br />
      Employees who find themselves in the above situations are expected to complete and sign a Disclosure Form which will be endorsed by their Line Manager and the Managing Director.
    </Text>
  )
};

export const DataConsentDisclosure = () => {
  return (
    <>
      <Text className="text-dark py-2">
        I am an employee of <b>UACN PLC</b>, and I understand that <b>UACN PLC</b> will collect, process, store and use my personal data (and other sensitive or confidential data) as identified herein for the performance of my employment contract and other lawful purposes including but not limited to personnel administration, health management scheme, payroll services, tax requirements, and other related purposes in line with the <b>UACN PLC</b> Data Privacy and Protection Policy and the Nigerian Data Protection Regulations 2019 (NDPR).<br /><br />
        I am also aware that the personal data required by <b>UACN PLC</b> for the purposes mentioned herein include: my name, gender, hometown, state of origin, nationality, date of birth, house address, previous experience, skills and educational qualifications, convictions, next of kin and their contact details, disability information, medical report, bank details, phone number, passport photography, curriculum vitae and other related data.<br /><br />
        I am aware that <b>UACN PLC</b> may share my personal data with its affiliates, agents, regulatory authorities or third-party service providers, within or outside Nigeria, in furtherance of my employment relationship or in compliance with provisions of applicable laws. I am also aware that <b>UACN PLC</b> will retain the personal data as long as necessary for the purpose for which it is collected.<br /><br />
      </Text>

      <Text className="text-dark py-2"> I am also aware that I have the rights to:</Text>
      <ol className="text-dark list-decimal list-inside px-4">
        <li>Request for and access personal data collected and stored by UACN PLC.</li>
        <li>Withdraw consent at any time.</li>
        <li>Object to automated decision making.</li>
        <li>Request rectification and modification of my data kept by UACN PLC.</li>
        <li>Request for deletion of data.</li>
        <li>Be informed of and entitled to provide consent prior to the processing of data for purposes other than that for which the personal data were collected.</li>
        <li>Request the movement of my data by UACN PLC to third parties.</li>
        <li>Request that UACN PLC restricts its processing of my information.</li>
      </ol>

      <Text className="text-dark py-2">
        I also confirm that I have read and understood the <b>UACN PLC</b> Data Privacy and Protection Policy and the <b>UACN PLC</b> Employee Privacy Notice.<br /><br />
        In consideration of all the information stated herein that are within my knowledge, I hereby consent to the collection, processing, use and transfer of my personal data for the purposes stated herein.
      </Text>
    </>
  )
};

export const MedicalExamDisclosure = () => {
  return (
    <Text className="text-dark py-2">
      I understand that as an employee of <b>UACN PLC</b>, I am required for Health, Safety and Environment reasons to undertake a physical medical examination by a medical examiner appointed by <b>UACN PLC</b>, certifying me to be medically and physically fit to perform the duties detailed in my job description. I also understand that I may provide the medical examiner additional information relating to my ability to perform the job.
      By signing this consent form, I confirm that I have read and understood the contents of this form and that I voluntarily give my consent to undergo the medical examination as part of the pre-employment medical screening process and/or periodic medical examination during the course of my employment with UACN PLC.
      <br /> <br />
      In view of the above and in line with Section 26(2)(a) of the National Health Act, I voluntarily consent to a physical medical examination to be conducted at the request of UACN PLC. I also consent and grant permission for the medical report to be forwarded to you by Ikeja Medical Centre, Ikeja, Lagos.
    </Text>
  )
};

export const CodeOfConductDisclosure = () => {
  return (
    <Text className="text-dark py-2">
      I acknowledge that I have received, read and I understand the contents of the Employee Handbook and Code of Conduct.
    </Text>
  )
};
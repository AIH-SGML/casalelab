import { JobPosting, Prose, Section } from "./JobPosting";

const linkClass =
  "font-semibold text-[#4b9b63] hover:text-[#34754a] hover:underline underline-offset-2 transition-colors";

const callUrl =
  "https://www.polimi.it/dottorato/futuri-dottorandi/ammissione/bandi-e-posizioni-aperte/ciclo-42/3-bando";
const projectUrl =
  "https://www.polimi.it/fileadmin/user_upload/dottorato/bandi/bandi_aggiuntivi/ciclo42/3_dic26/bandi/SCHEDA_5865-DADS-BIOLOGICALLY_INFORMED.PDF";
const applicationCallUrl =
  "https://www.polimi.it/fileadmin/user_upload/dottorato/bandi/bandi_aggiuntivi/ciclo42/3_dic26/bandi/5865_5672_APPLICATION_DADS_BIOLOGICALLY_INFORMED_AI_FOR_INTEGRATING_PROTEOMICS_A.pdf";

const PhdProteomicsGenetics = () => (
  <JobPosting
    title="Fully Funded PhD Position"
    location="Politecnico di Milano / Human Technopole"
    status={<span className="font-semibold text-[#4b9b63]">Applications are OPEN</span>}
  >
    <Section title="Overview">
      <Prose>
        We are recruiting a fully funded PhD student to join the Casale Lab at{" "}
        <strong>Human Technopole in Milan</strong>, through the{" "}
        <a href={callUrl} target="_blank" rel="noreferrer" className={linkClass}>
          PhD Programme in Data Analytics and Decision Sciences (DADS) at Politecnico di Milano
        </a>
        .
      </Prose>
      <Prose>
        The student will be enrolled in the DADS PhD programme at Politecnico di Milano,
        with research carried out at Human Technopole.
      </Prose>
    </Section>

    <Section title="Application Information">
      <ul className="space-y-1.5 text-sm text-foreground leading-relaxed">
        <li className="flex gap-2">
          <span className="shrink-0 text-foreground/40 select-none">•</span>
          <span><strong>Application deadline:</strong> 14 January 2027, 14:00 CET (Italian time)</span>
        </li>
        <li className="flex gap-2">
          <span className="shrink-0 text-foreground/40 select-none">•</span>
          <span><strong>Starting date:</strong> 1 February 2027</span>
        </li>
        <li className="flex gap-2">
          <span className="shrink-0 text-foreground/40 select-none">•</span>
          <span><strong>Duration:</strong> 3 years, extendable by 1 year</span>
        </li>
        <li className="flex gap-2">
          <span className="shrink-0 text-foreground/40 select-none">•</span>
          <span>
            <strong>Official call:</strong>{" "}
            <a href={callUrl} target="_blank" rel="noreferrer" className={linkClass}>
              42nd PhD cycle — 3rd call
            </a>
          </span>
        </li>
        <li className="flex gap-2">
          <span className="shrink-0 text-foreground/40 select-none">•</span>
          <span>
            <strong>Project ID:</strong> 5865-5672
          </span>
        </li>
      </ul>
    </Section>

    <Section title="Research project">
      <a
        href={projectUrl}
        target="_blank"
        rel="noreferrer"
        className="block border border-border rounded-sm p-5 hover:bg-muted/50 transition-colors"
      >
        <h3 className="font-semibold text-foreground leading-snug transition-colors hover:text-[#4b9b63]">
          Biologically Informed AI for Integrating Proteomics and Genetics to Understand Human Disease
        </h3>
        <p className="text-xs text-foreground/50 mt-1.5">Project description PDF</p>
      </a>
    </Section>

    <Section title="Apply">
      <Prose>
        Submit your application through{" "}
        <a href="https://www.polimi.it/servizionline/" target="_blank" rel="noreferrer" className={linkClass}>
          Politecnico di Milano Online Services
        </a>{" "}
        by <strong>14 January 2027 at 14:00 CET</strong>. Register for an account, then select
        the PhD call application service and the project listed above.
      </Prose>
      <Prose>
        Please read the{" "}
        <a href={applicationCallUrl} target="_blank" rel="noreferrer" className={linkClass}>
          official project call in English
        </a>{" "}
        for eligibility criteria, required documents, application fees, and submission instructions.
      </Prose>
    </Section>
  </JobPosting>
);

export default PhdProteomicsGenetics;

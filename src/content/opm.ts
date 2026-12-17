/**
 * OPM Retirements case study — all the words and pictures for the page.
 * To change copy, edit the text below. To swap a picture, replace the file in
 * src/assets/opm/ with a new one that has the same name.
 */
import type { CaseStudy } from "./types";

import hero from "../assets/opm/hero-tile.jpg";
import logoMark from "../assets/logos/mark-opm.png";
import mapping1 from "../assets/opm/mapping-1.jpg";
import mapping2 from "../assets/opm/mapping-2.jpg";
import mapping3 from "../assets/opm/mapping-3.jpg";
import retirementMap from "../assets/opm/retirement-map.png";
import retirementFlow from "../assets/opm/retirement-flow-blur.jpg";
import serviceHistory from "../assets/opm/service-history-phone.jpg";
import optionA from "../assets/opm/option-a-card.jpg";
import permutations from "../assets/opm/permutations.png";
import goingUnderground from "../assets/opm/going-underground.jpg";
import caseReview from "../assets/opm/case-review-blur.jpg";
import sixMonths from "../assets/opm/six-months-instant.jpg";
import portal from "../assets/opm/portal-screenshot.png";
import tweet from "../assets/opm/tweet-card.png";
import annuityEstimate from "../assets/opm/annuity-estimate.jpg";

const opm: CaseStudy = {
  slug: "opm",
  title: "Retiring the paper era",
  headline: "Reimagining how America’s federal workforce retires",
  summary:
    "I had the privilege to partner with a team to transform a decades-old paper process into a digital experience. What once took months, now takes days.",
  meta: [
    { label: "Client", value: ["U.S. Office of Personnel Management"] },
    { label: "Year", value: ["2025 – 2026"] },
    { label: "Role", value: ["Product design", "User research"] },
    {
      label: "Teamwork made it possible",
      value: [
        "Joe Gebbia, Yat Choi, Dennis Li, Gabe Valdivia, Marimar Cabrero, the entire OPM leadership team and several team members across the OPM team.",
      ],
    },
  ],
  logo: logoMark,
  hero: {
    kind: "image",
    image: hero,
    aspect: "880 / 560",
    alt: "Rows of retirement file cabinets in the underground mine where OPM kept paper records",
  },
  blocks: [
    {
      type: "text",
      heading: "A little context",
      paragraphs: [
        "The Office of Personnel Management (OPM) is essentially the HR agency for the federal government, overseeing retirement benefits for a workforce of 2.3 million federal employees.",
        "For decades, retiring from the federal government meant filling out lengthy paper forms, navigating complicated benefit elections and waiting months for a pension to be finalized. Behind the scenes, thousands of specialists worked across disconnected systems, manually piecing together employment histories, interpreting retirement law and calculating benefits.",
        "The team had tried three other modernization attempts with various agencies.",
        "I joined a small team with an ambitious goal: to bring federal retirement online and rethink how the entire system worked. But we wanted to push it further. Could someone retire in six seconds?",
      ],
    },
    {
      type: "text",
      heading: "A system buried in decades of complexity",
      paragraphs: [
        "Calculating a federal pension requires an extraordinary amount of information. An employee’s salary history, years of service, military service, insurance elections and survivor benefits can all influence what they receive every month for the rest of their life.",
        "Much of that information lived across disconnected government systems. Older records were stored hundreds of feet underground in a former limestone mine in Boyers, Pennsylvania. The knowledge needed to make sense of it was equally fragmented, embedded in legislation, legacy software and the minds of experienced retirement specialists.",
        "Before we could design anything, we had to understand how it all fit together.",
      ],
    },
    {
      type: "media",
      layout: "one-big-two-small",
      images: [
        { src: mapping1, alt: "Paper retirement case files spread across a conference table" },
        { src: mapping2, alt: "A whiteboard covered in sticky notes mapping the retirement process" },
        { src: mapping3, alt: "A whiteboard sketch of the retirement system" },
      ],
      lead: "Learning from the people who knew it best.",
      caption: [
        "We spent time with the people responsible for making federal retirement work. We interviewed subject-matter experts, sat alongside retirement specialists and worked through complicated retirement scenarios with the people who had spent their careers understanding them.",
        "Together, we began mapping the relationships between employees, HR departments, payroll providers and OPM. We traced where information originated, how it was verified, where it was duplicated and why certain decisions required human intervention. What initially appeared to be a complicated application was actually a much larger systems problem.",
      ],
    },
    {
      type: "media",
      layout: "single",
      images: [{ src: goingUnderground, alt: "The team working alongside OPM retirement specialists at the underground records facility" }],
      lead: "Going underground.",
      caption: [
        "To understand the other side of retirement, we traveled to Boyers, Pennsylvania, home to OPM’s underground retirement records facility. Seeing the physical infrastructure behind federal retirement made the problem tangible in a way no process diagram could.",
      ],
    },
    {
      type: "media",
      layout: "single",
      images: [{ src: retirementMap, alt: "A large flow diagram of every step in a retirement application" }],
      lead: "Making sense of it all.",
      caption: [
        "We traced every retirement path, from early voluntary to death in service, through each step of the application. We learned the rules, found where pulling a retirement package together got tedious, and saw how information bounced between systems. Once we understood the full picture, we knew where to simplify and where to add a human touch.",
      ],
    },
    {
      type: "media",
      layout: "single",
      images: [{ src: retirementFlow, alt: "The new retirement application on desktop and the confirmation screen on a phone" }],
      lead: "Designing for one of life’s biggest transitions.",
      caption: [
        "Behind every retirement application is someone who has been planning this moment for decades. We didn’t want to simply recreate a paper form on a screen. We wanted to create an experience that helped people make informed decisions about their future. We wanted people to finish their application feeling cared for, not processed.",
      ],
    },
    {
      type: "highlights",
      items: [
        {
          image: { src: serviceHistory, alt: "A phone showing the service history screen, already filled in from OPM records" },
          lead: "Reducing the burden.",
          text: "The government already knows who you are. We pre-filled the application with existing records, so employees spent less time typing and more time reviewing what mattered.",
        },
        {
          image: { src: optionA, alt: "A life insurance option card explaining Option A in plain language, with its monthly cost" },
          lead: "Make the complicated feel approachable.",
          text: "Retirement decisions can affect a family for life. We turned complex policy into plain language, with guidance right when people need it.",
        },
      ],
    },
    {
      type: "media",
      layout: "single",
      images: [{ src: annuityEstimate, alt: "A phone showing the live annuity estimate opening to break down gross annuity, deductions and the survivor benefit" }],
      video: {
        src: "/videos/opm-annuity-estimate.mp4",
        poster: "/videos/opm-annuity-estimate-poster.jpg",
        gif: "/videos/opm-annuity-estimate.gif",
        clip: [0, 0, 880, 560],
        frame: [0, 0, 880, 560],
      },
      lead: "See the impact of every decision.",
      caption: [
        "Retirement shouldn’t involve making life-changing financial decisions without understanding their consequences. We designed a live annuity estimator that allowed employees to see how their benefit elections could affect their monthly retirement income as they made them.",
      ],
    },
    {
      type: "media",
      layout: "single",
      images: [{ src: permutations, alt: "Dozens of screens mapping every version of the application" }],
      lead: "Designing for the exceptions, too.",
      caption: [
        "No two retirements are exactly alike. Military service, a disability claim, a surviving spouse, decades of changing legislation can all influence someone’s path through the application. We mapped the different scenarios, working closely with subject-matter experts to understand which questions mattered, when they mattered and what happened downstream.",
        "The goal was to make the experience feel simple without oversimplifying the rules that governed it. The digital application needed to replace the paper process, not become another option alongside it.",
      ],
    },
    {
      type: "media",
      layout: "single",
      images: [{ src: caseReview, alt: "The rebuilt case review tool showing a summary and documents side by side" }],
      lead: "Designing for the people behind the process.",
      caption: [
        "Submitting an application was only half the problem. Someone still had to review it. We learned to review a retirement case ourselves, following the same steps as OPM’s specialists, and saw where their time went: hunting for records, comparing documents, retyping information and applying complex rules. They didn’t need to be replaced by technology. They needed better technology.",
        "So we redesigned the review tool around how they actually worked. We brought information into one place, added side-by-side document review and explored automation and AI-assisted verification. The simplest changes mattered most: fewer screens, less retyping and faster access to what they needed to decide. Every step we removed gave specialists more time for the cases that truly needed their expertise.",
      ],
    },
    {
      type: "media",
      layout: "single",
      aspect: "880 / 560",
      images: [{ src: sixMonths, alt: "A teammate celebrating at their desk the moment a case was calculated instantly" }],
      lead: "The six-second moment.",
      caption: [
        "Once we had redesigned both sides of the experience, we could begin asking a bigger question. What if the government already had everything it needed to calculate someone’s retirement? Rather than sending every application through the same manual process, we could identify routine cases where the necessary information was already available and could be verified.",
        "I’ll never forget the moment our system calculated a retirement case instantly and matched the result of an experienced adjudicator. It was a small moment in a very large project, but it represented something much bigger.",
        "A process that once took months could, under the right conditions, happen in seconds.",
      ],
    },
    {
      type: "media",
      layout: "browser",
      background: "#8a8a8a url(/images/opm-blur-bg.jpg) center / cover no-repeat",
      browserUrl: "retire.opm.gov/portal",
      images: [
        { src: portal, alt: "The retire.opm.gov portal home page" },
        { src: tweet, alt: "OPM’s post announcing the last day of paper retirement processing" },
      ],
      lead: "The end of an era.",
      caption: [
        "Federal retirement ran on paper for decades. Now it’s digital from start to finish. Within two months of launching retire.opm.gov, nearly every agency had switched over and OPM stopped accepting paper applications. Retirees get a guided application filled in from records the government already has, adjudicators have a tool built around how they actually work, and thousands of routine cases are decided instantly.",
        { lead: "What I’ll take with me.", text: "The most important thing I learned on this project had very little to do with technology. Real change comes from working alongside the people you design for. Learning their world deeply enough to ask better questions. Building relationships strong enough to earn their trust." },
        "I played a small part in an extraordinary team effort, and I’m grateful to have helped change something that matters to millions of people.",
      ],
    },
  ],
};

export default opm;

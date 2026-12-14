export type ExperienceItem = {
  role: string;
  organization: string;
  type: string;
  period?: string;
  summary: string;
  highlights: string[];
};

export const experienceItems: ExperienceItem[] = [
  {
    role: "Digital Transformation Intern",
    organization: "PT DENSO Indonesia",
    type: "Internship",
    period: "August 2026 - Present",
    summary:
      "Contributing to digital transformation in Production Engineering by developing tools for PLC data collection and SMD assembly line monitoring.",
    highlights: [
      "Contributed to DX Universal Data Logger, which automatically collects data from PLCs and shared folders and sends it to the DX database. The system includes a web console and REST APIs for configuring PLC data collection, deploying configurations to edge devices, and monitoring device health.",
      "Worked on a Node-RED pipeline that reads data from Omron and Keyence PLCs, buffers readings in SQLite, and sends batches to an ingestion API backed by SQL Server.",
      "Built DX Monitoring System, a dashboard that tracks SMD line KPIs, target attainment, output, machine status, and work in progress. It also helps teams investigate quality issues through PCB process and inspection histories.",
      "Built a robotic process automation (RPA) solution to extract data from machine applications.",
    ],
  },
  {
    role: "Web Developer Intern",
    organization: "Nutrifood",
    type: "Internship",
    period: "3 months",
    summary:
      "Contributed to the development of an admin dashboard using Django and supported the presentation of data through clear visualizations.",
    highlights: [
      "Implemented and refined features in a Django-based dashboard.",
      "Prepared and presented data through dashboard visualizations.",
      "Tested, debugged, and improved features based on project requirements.",
    ],
  },
];

// The six main projects shown on the home page, in order.
// "ready: true" means the case study page exists and the tile is clickable.
export type ProjectSlug = "opm" | "thrive" | "google-fi" | "bobbie" | "nextnav" | "radpad";

export interface Project {
  slug: ProjectSlug;
  title: string;
  mobileTitle?: string;
  summary: string;
  ready: boolean;
}

export const projects: Project[] = [
  {
    slug: "opm",
    title: "U.S. Office of Personnel Management",
    summary: "Reimagining how America’s federal workforce retires. Transforming a paper process that took months into a digital one measured in days.",
    ready: true,
  },
  {
    slug: "thrive",
    title: "Thrive Mobile",
    summary: "A wireless carrier that keeps people connected to their health.",
    ready: true,
  },
  {
    slug: "google-fi",
    title: "Google Fi",
    summary: "Led design for Google Fi’s launch on iPhone and every Android device.",
    ready: true,
  },
  {
    slug: "bobbie",
    title: "Bobbie",
    summary: "Helped establish Bobbie as the first DTC infant formula company in the US, on a mission to shake the stigma around how we feed our babies.",
    ready: true,
  },
  {
    slug: "nextnav",
    title: "NextNav",
    summary: "Partnered with NextNav to bring their 3D location technology to life, helping them raise a $120M Series E.",
    ready: true,
  },
  {
    slug: "radpad",
    title: "RadPad",
    summary: "Took leases and move-in payments fully online for renters and landlords.",
    ready: true,
  },
];

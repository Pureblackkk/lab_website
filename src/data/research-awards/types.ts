export interface ResearchItem {
  id: string;
  year: string;
  timeDate: string;
  title: string;
  author: string;
  abstract: string;
  detailsLink: string;
  pdfLink: string;
  image: string;
  videoUrl?: string;
  tags: string[];
  labels: string[];
}

export interface TagCount {
  tag: string;
  count: number;
}

export interface GroupedItems {
  year: string;
  items: ResearchItem[];
}

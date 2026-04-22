export interface ResearchItem {
  id: string;
  time: string;
  title: string;
  author: string;
  abstract: string;
  detailsLink: string;
  pdfLink: string;
  image: string;
  tags: string[];
}

export interface TagCount {
  tag: string;
  count: number;
}

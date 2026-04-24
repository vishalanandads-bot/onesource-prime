export interface ServiceCard {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Industry {
  id: string;
  icon: string;
  name: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  rating: number;
  review: string;
  avatar: string;
}

export interface WhyUsPoint {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

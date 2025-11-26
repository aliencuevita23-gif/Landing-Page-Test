import { LucideIcon } from "lucide-react";

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  tag: string;
  imageUrl: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: LucideIcon;
}
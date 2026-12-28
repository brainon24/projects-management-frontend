export interface GridItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  icon?: string;
  backgroundColor?: string;
  onClick?: () => void;
}

export interface GridAction {
  label: string;
  href: string;
}

export interface GridSectionProps {
  title?: string;
  subtitle?: string;
  action?: GridAction;
  items: GridItem[];
  variant?: 'services' | 'about' | 'clients';
  className?: string;
  itemClassName?: string;
  backgroundColor?: string;
  style?: React.CSSProperties;
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
}
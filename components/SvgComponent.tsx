import { SvgName } from '@/assets/svgs/svgName';
import { ArrowRight, ExternalLink, LinkedIn, Mail } from '@/assets/svgs';

interface SvgComponentProps {
  type: SvgName;
  className?: string;
  width?: number;
  height?: number;
}

const iconMap = {
  [SvgName.ArrowRight]: ArrowRight,
  [SvgName.ExternalLink]: ExternalLink,
  [SvgName.LinkedIn]: LinkedIn,
  [SvgName.Mail]: Mail,
};

export function SvgComponent({ type, className, width = 24, height = 24 }: SvgComponentProps) {
  const Icon = iconMap[type];
  return <Icon className={className} width={width} height={height} />;
}

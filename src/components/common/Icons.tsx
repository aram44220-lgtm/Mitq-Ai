import {
  Atom,
  BookOpen,
  Calculator,
  Feather,
  FlaskConical,
  Globe,
  Landmark,
  Languages,
  Laptop,
  Leaf,
} from 'lucide-react';

interface SubjectIconProps {
  icon: string;
  className?: string;
  color?: string;
}

export function SubjectIcon({ icon, className = 'w-6 h-6', color }: SubjectIconProps) {
  const style = color ? { color } : undefined;
  switch (icon) {
    case 'calculator':
      return <Calculator className={className} style={style} strokeWidth={2.2} />;
    case 'feather':
      return <Feather className={className} style={style} strokeWidth={2.2} />;
    case 'landmark':
      return <Landmark className={className} style={style} strokeWidth={2.2} />;
    case 'atom':
      return <Atom className={className} style={style} strokeWidth={2.2} />;
    case 'flask-conical':
      return <FlaskConical className={className} style={style} strokeWidth={2.2} />;
    case 'leaf':
      return <Leaf className={className} style={style} strokeWidth={2.2} />;
    case 'globe':
      return <Globe className={className} style={style} strokeWidth={2.2} />;
    case 'laptop':
      return <Laptop className={className} style={style} strokeWidth={2.2} />;
    case 'book-open':
      return <BookOpen className={className} style={style} strokeWidth={2.2} />;
    case 'languages':
      return <Languages className={className} style={style} strokeWidth={2.2} />;
    default:
      return <BookOpen className={className} style={style} strokeWidth={2.2} />;
  }
}

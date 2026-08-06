import { Badge } from '@/components/ui/badge';
import { UserRole } from '@/types';
import { ShieldCheck, GraduationCap, UserCheck, Users } from 'lucide-react';

interface RoleBadgeProps {
  role: UserRole;
  showIcon?: boolean;
}

export function RoleBadge({ role, showIcon = true }: RoleBadgeProps) {
  switch (role) {
    case 'ADMIN':
      return (
        <Badge variant="danger" className="gap-1 shadow-sm">
          {showIcon && <ShieldCheck className="w-3.5 h-3.5" />}
          <span>Administrator</span>
        </Badge>
      );
    case 'TEACHER':
      return (
        <Badge variant="default" className="gap-1 shadow-sm">
          {showIcon && <UserCheck className="w-3.5 h-3.5" />}
          <span>Teacher</span>
        </Badge>
      );
    case 'STUDENT':
      return (
        <Badge variant="success" className="gap-1 shadow-sm">
          {showIcon && <GraduationCap className="w-3.5 h-3.5" />}
          <span>Student</span>
        </Badge>
      );
    case 'PARENT':
      return (
        <Badge variant="warning" className="gap-1 shadow-sm">
          {showIcon && <Users className="w-3.5 h-3.5" />}
          <span>Parent</span>
        </Badge>
      );
    default:
      return <Badge variant="secondary">{role}</Badge>;
  }
}

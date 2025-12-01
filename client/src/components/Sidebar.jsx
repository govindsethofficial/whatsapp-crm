import { NavLink } from 'react-router-dom';
import {
  ChatBubbleLeftRightIcon,
  CloudArrowUpIcon,
  DocumentDuplicateIcon,
  HomeIcon,
  PhoneArrowUpRightIcon,
  UsersIcon
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', to: '/', icon: HomeIcon },
  { name: 'Contacts', to: '/contacts', icon: UsersIcon },
  { name: 'Messaging', to: '/messaging', icon: ChatBubbleLeftRightIcon },
  { name: 'PDF Blasts', to: '/pdf', icon: CloudArrowUpIcon },
  { name: 'Logs', to: '/logs', icon: DocumentDuplicateIcon },
  { name: 'Follow-ups', to: '/follow-ups', icon: PhoneArrowUpRightIcon }
];

export const Sidebar = () => (
  <nav className="hidden md:flex md:w-64 md:flex-col bg-white border-r border-slate-200">
    <div className="px-6 py-6">
      <p className="text-xl font-semibold text-brand">Pulse CRM</p>
      <p className="text-sm text-slate-500">WhatsApp automation desk</p>
    </div>
    <div className="flex-1 px-3">
      {navigation.map((item) => (
        <NavLink
          key={item.name}
          to={item.to}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${
              isActive
                ? 'bg-brand/10 text-brand'
                : 'text-slate-600 hover:bg-slate-100'
            }`
          }
        >
          <item.icon className="w-5 h-5" />
          {item.name}
        </NavLink>
      ))}
    </div>
  </nav>
);


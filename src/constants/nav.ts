import {
  Boxes,
  FileBarChart,
  FileCheck,
  FileText,
  PieChart,
  UserCircle2,
} from 'lucide-react';
import { ROUTE_PATH } from '@/constants/routes';
import type { NavItem } from '@/types/nav';

export const NAV_ITEMS: NavItem[] = [
  { title: 'Quản lý doanh thu', url: ROUTE_PATH.REVENUE, icon: FileText },
  { title: 'Quản lý chi phí', url: ROUTE_PATH.COST, icon: FileCheck },
  {
    title: 'Lập tờ khai thuế',
    url: ROUTE_PATH.TAX_DECLARATION,
    icon: FileBarChart,
  },
  { title: 'Báo cáo', url: ROUTE_PATH.REPORT, icon: PieChart },
  {
    title: 'Danh mục vật tư, HH',
    url: ROUTE_PATH.MATERIAL_LIST,
    icon: Boxes,
    items: [
      { title: 'Đơn vị tính', url: ROUTE_PATH.UNIT, icon: FileText },
      { title: 'Nhóm HH&DV', url: ROUTE_PATH.GROUP_MATERIAL, icon: FileText },
      { title: 'HH & DV', url: ROUTE_PATH.MATERIAL, icon: FileText },
    ],
  },
  {
    title: 'Quản lý hộ kinh doanh',
    url: ROUTE_PATH.BUSINESS_HOUSEHOLD,
    icon: UserCircle2,
  },
];

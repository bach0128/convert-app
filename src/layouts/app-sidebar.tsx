import { ChevronDown, PanelRight, UserCircle2 } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import logo from '@/assets/images/logo.jpg';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { NAV_ITEMS } from '@/constants/nav';
import { ROUTE_PATH, buildPath } from '@/constants/routes';
import { USER_ROLE } from '@/constants/status';
import { useCurrentUser, useLogout } from '@/features/auth';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/types/nav';

type AppSidebarProps = {
  isOpen: boolean;
  onToggle: () => void;
};

export function AppSidebar({ isOpen, onToggle }: AppSidebarProps) {
  const user = useCurrentUser();
  const logout = useLogout();

  // A regular user only manages their own business household.
  const resolveUrl = (item: NavItem) =>
    item.url === ROUTE_PATH.BUSINESS_HOUSEHOLD && user?.role === USER_ROLE.USER
      ? buildPath(ROUTE_PATH.SINGLE_BUSINESS_HOUSEHOLD, user.id)
      : item.url;

  return (
    <aside
      className={cn(
        'relative inset-y-0 top-0 left-0 z-10 flex max-w-(--width-side-bar) flex-col truncate bg-[#F8F8F8] px-3 py-6 transition-all duration-300 ease-in-out',
        isOpen ? 'w-[240px]' : 'w-[70px] items-center px-4'
      )}
    >
      <div className="flex items-center justify-between">
        <img
          src={logo}
          alt="logo"
          className={cn('h-10 w-10 transition-all', !isOpen && 'w-0')}
        />
        <Button
          variant="ghost"
          size="icon"
          aria-label="Thu gọn / mở rộng menu"
          onClick={onToggle}
        >
          <PanelRight />
        </Button>
      </div>

      <nav className={cn('mt-3 flex flex-col', isOpen ? 'gap-1' : 'gap-2')}>
        {NAV_ITEMS.map((item) =>
          item.items?.length ? (
            <NavGroup key={item.title} item={item} isOpen={isOpen} />
          ) : (
            <NavLink
              key={item.title}
              to={resolveUrl(item)}
              end
              className="hover:rounded hover:bg-yellow-base"
            >
              {({ isActive }) => (
                <div
                  className={cn(
                    'flex w-full items-center text-center',
                    isOpen ? 'gap-0.5 pl-1.5' : 'flex-col gap-0',
                    isActive && isOpen && 'rounded bg-yellow-base'
                  )}
                >
                  <div
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded',
                      isActive && 'bg-yellow-base'
                    )}
                  >
                    <item.icon size={20} />
                  </div>
                  <p
                    className={cn(
                      'w-full text-start font-medium transition duration-100',
                      !isOpen && 'hidden'
                    )}
                  >
                    {item.title}
                  </p>
                </div>
              )}
            </NavLink>
          )
        )}
      </nav>

      <div className="mt-6 flex items-end gap-2 truncate">
        <DropdownMenu>
          <DropdownMenuTrigger className="flex w-full cursor-pointer items-center gap-2 rounded-sm p-1 hover:bg-yellow-base">
            <UserCircle2 size={18} />
            <span className={cn(!isOpen && 'hidden')}>{user?.name}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[200px]">
            <DropdownMenuItem onClick={logout}>Đăng xuất</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}

type NavGroupProps = {
  item: NavItem;
  isOpen: boolean;
};

function NavGroup({ item, isOpen }: NavGroupProps) {
  return (
    <Collapsible>
      <CollapsibleTrigger
        className={cn(
          'flex w-full cursor-pointer items-center select-none hover:rounded hover:bg-yellow-base',
          isOpen ? 'gap-0.5 pl-1.5' : 'flex-col gap-0'
        )}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded">
          <item.icon size={20} />
        </div>
        <p
          className={cn(
            'inline-flex w-full items-center text-start font-medium transition duration-100',
            !isOpen && 'hidden'
          )}
        >
          {item.title} <ChevronDown size={18} />
        </p>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <div className={cn('ml-8 flex flex-col', isOpen ? 'gap-1' : 'gap-0')}>
          {item.items?.map((subItem) => (
            <NavLink
              key={subItem.title}
              to={subItem.url}
              end
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-1 px-2 hover:rounded hover:bg-yellow-base',
                  isActive && 'rounded bg-yellow-base'
                )
              }
            >
              <div className="flex h-6 w-6 items-center justify-center rounded text-[14px] text-black">
                <subItem.icon size={16} />
              </div>
              <p
                className={cn(
                  'font-medium transition duration-100',
                  !isOpen && 'hidden'
                )}
              >
                {subItem.title}
              </p>
            </NavLink>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

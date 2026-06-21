import { useEffect, useState, type ReactNode } from 'react';
import {
  Activity,
  Award,
  BarChart3,
  Brush,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Database,
  Gamepad2,
  List,
  ListPlus,
  Medal,
  Search,
  Share2,
  Shield,
  Star,
  Trophy,
  type LucideIcon,
} from 'lucide-react';

const CODMUNITY_HORIZONTAL_LOGO_URL = 'https://assets.codmunity.gg/optimized/new-codmunity-logo-horizontal.svg';
const CODMUNITY_ICON_LOGO_URL = 'https://assets.codmunity.gg/images/logo.webp';
const APP_STORE_LOGO_URL = 'https://assets.codmunity.gg/optimized/appstore-logo.svg';
const GOOGLE_PLAY_LOGO_URL = 'https://assets.codmunity.gg/optimized/google-play-logo.svg';
const ENGLISH_FLAG_URL = 'https://assets.codmunity.gg/optimized/english.webp';
const MOBILE_SIDEBAR_QUERY = '(max-width: 900px)';

const platformItems = [
  {
    label: 'Call of Duty',
    logo: 'https://assets.codmunity.gg/optimized/mg-callofduty-logo.webp?size=97x32&quality=50&format=avif',
  },
  {
    label: 'Delta Force',
    logo: 'https://assets.codmunity.gg/optimized/mg-deltaforce-logo.webp?size=97x32&quality=50&format=avif',
  },
  {
    label: 'Forza Horizon 6',
    logo: 'https://assets.codmunity.gg/optimized/Game_Forza_Black.webp?size=97x32&quality=50&format=avif',
  },
  {
    label: 'Battlefield 6',
    logo: 'https://assets.codmunity.gg/optimized/mg-battlefield-6-logo.webp?size=97x32&quality=50&format=avif',
  },
];

type AppShellProps = {
  children: ReactNode;
};

type SidebarItem = {
  label: string;
  icon: LucideIcon;
  active?: boolean;
};

type SidebarSection = {
  title: string;
  items: SidebarItem[];
};

const sidebarSections: SidebarSection[] = [
  {
    title: 'Meta & Loadouts',
    items: [
      { label: 'Meta Ranking', icon: Crosshair },
      { label: 'Black Ops Royale', icon: Star },
      { label: 'Tier Lists', icon: List },
    ],
  },
  {
    title: 'Stats & Tools',
    items: [
      { label: 'Stats Comparator', icon: BarChart3 },
      { label: 'Camo Tracker', icon: Brush, active: true },
      { label: 'Tier List Creator', icon: ListPlus },
      { label: 'Database', icon: Database },
    ],
  },
  {
    title: 'Competitive',
    items: [
      { label: 'TOP 250', icon: Trophy },
      { label: 'Calendar', icon: CalendarDays },
      { label: 'World Series of Warzone', icon: Medal },
      { label: 'Resurgence Series', icon: Shield },
      { label: 'Esports World Cup', icon: Award },
      { label: 'Pulze Check', icon: Activity },
    ],
  },
  {
    title: 'Creators',
    items: [
      { label: 'Explore Creators', icon: Gamepad2 },
      { label: 'Social sharing', icon: Share2 },
    ],
  },
];

export function AppShell({ children }: AppShellProps) {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.matchMedia(MOBILE_SIDEBAR_QUERY).matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_SIDEBAR_QUERY);
    const handleChange = (event: MediaQueryListEvent) => setCollapsed(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <div className={collapsed ? 'app-shell app-shell--collapsed' : 'app-shell'}>
      <aside className={collapsed ? 'sidebar sidebar--collapsed' : 'sidebar'} aria-label="CODMunity navigation">
        <div className="sidebar__top">
          <div className="sidebar__brand" aria-label="CODMunity">
            <img className="sidebar__brand-horizontal" src={CODMUNITY_HORIZONTAL_LOGO_URL} alt="CODMunity" />
            <img className="sidebar__brand-mark" src={CODMUNITY_ICON_LOGO_URL} alt="CODMunity icon" />
          </div>
          <button
            className="sidebar__toggle"
            type="button"
            onClick={() => setCollapsed((current) => !current)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <div className="sidebar__user">
          <div className="sidebar__avatar" aria-hidden="true">
            LA
          </div>
          <div className="sidebar__user-copy">
            <strong>Leo Augustto</strong>
            <span>Create a loadout</span>
          </div>
        </div>

        <nav className="sidebar__nav">
          {sidebarSections.map((section) => (
            <section className="sidebar__section" key={section.title}>
              <h2>{section.title}</h2>
              <div className="sidebar__items">
                {section.items.map((item) => (
                  <button
                    className={item.active ? 'sidebar__item sidebar__item--active' : 'sidebar__item'}
                    type="button"
                    key={item.label}
                    title={item.label}
                    aria-current={item.active ? 'page' : undefined}
                  >
                    <item.icon size={19} strokeWidth={2.15} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </nav>
      </aside>

      <div className="app-content">
        <header className="global-topbar" aria-label="Global navigation">
          <div className="global-topbar__inner">
            <div className="global-topbar__platforms" aria-label="Games and platforms">
              {platformItems.map((item) => (
                <span key={item.label} title={item.label}>
                  <img src={item.logo} alt={item.label} />
                </span>
              ))}
            </div>

            <label className="global-search" aria-label="Global search">
              <input type="search" placeholder="Search creator or weapons..." />
              <Search size={17} />
            </label>

            <div className="global-topbar__actions" aria-label="App downloads and language">
              <span className="global-topbar__store-badge" aria-label="App Store">
                <img src={APP_STORE_LOGO_URL} alt="App Store" />
              </span>
              <span className="global-topbar__store-badge" aria-label="Google Play">
                <img src={GOOGLE_PLAY_LOGO_URL} alt="Google Play" />
              </span>
              <span className="global-topbar__flag" aria-label="English">
                <img src={ENGLISH_FLAG_URL} alt="English" />
              </span>
            </div>
          </div>
        </header>

        <main className="page">{children}</main>
      </div>
    </div>
  );
}

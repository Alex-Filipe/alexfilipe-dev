import { useEffect, useRef, useState } from "react";
import { uiLabels } from "../../i18n/labels";
import type { Language, NavigationItem, Profile, Theme } from "../../types/portfolio";

type SiteHeaderProps = {
  activeHref: string;
  language: Language;
  navigationItems: NavigationItem[];
  onLanguageChange: (language: Language) => void;
  onThemeChange: (theme: Theme) => void;
  profile: Profile;
  theme: Theme;
};

const languageOptions: Array<{ label: string; language: Language; flag: string }> = [
  { label: "Português do Brasil", language: "pt-BR", flag: "🇧🇷" },
  { label: "English", language: "en-US", flag: "🇺🇸" },
];

const themeOptions: Array<{ icon: string; theme: Theme }> = [
  { icon: "☾", theme: "dark" },
  { icon: "☼", theme: "light" },
];

export function SiteHeader({
  activeHref,
  language,
  navigationItems,
  onLanguageChange,
  onThemeChange,
  profile,
  theme,
}: SiteHeaderProps) {
  const labels = uiLabels[language];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // The menu only collapses on small screens (see responsive.css). While it is
  // open, Escape or a tap outside the header closes it.
  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header" ref={headerRef}>
      <a className="brand" href="#about" aria-label={labels.home}>
        {profile.name}
      </a>

      <button
        aria-controls="site-menu"
        aria-expanded={isMenuOpen}
        aria-label={labels.menu}
        className="menu-toggle"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        ref={toggleRef}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d={isMenuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>

      <div className={isMenuOpen ? "header-actions is-open" : "header-actions"} id="site-menu">
        <nav className="site-nav" aria-label={labels.primaryNav}>
          {navigationItems.map((item) => {
            const isActive = item.href === activeHref;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={isActive ? "is-active" : ""}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="language-switcher" aria-label={labels.languageSwitcher}>
          {languageOptions.map((option) => (
            <button
              aria-label={option.label}
              aria-pressed={language === option.language}
              className={language === option.language ? "is-active" : ""}
              key={option.language}
              onClick={() => onLanguageChange(option.language)}
              type="button"
            >
              <span aria-hidden="true">{option.flag}</span>
            </button>
          ))}
        </div>

        <div className="theme-switcher" aria-label={labels.themeSwitcher}>
          {themeOptions.map((option) => (
            <button
              aria-label={option.theme === "dark" ? labels.themeDark : labels.themeLight}
              aria-pressed={theme === option.theme}
              className={theme === option.theme ? "is-active" : ""}
              key={option.theme}
              onClick={() => onThemeChange(option.theme)}
              type="button"
            >
              {option.icon}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

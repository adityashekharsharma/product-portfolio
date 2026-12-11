export interface SubModuleItem {
  name: string;
  brief: string;
}

export interface ModuleGroupCatalog {
  shortLabel: string;
  items: SubModuleItem[];
}

export interface KeyHighlightCopy {
  title: string;
  detail: string;
}

export interface KeyHighlightItem extends KeyHighlightCopy {
  icon: string;
}

/** Fixed PrimeIcons paired with localized Key Highlights from the `catalog` i18next namespace. */
export const PRODUCT_HIGHLIGHT_ICONS: Record<string, readonly string[]> = {
  'school-erp': ['pi-sitemap', 'pi-mobile', 'pi-id-card', 'pi-lock'],
  iums: ['pi-key', 'pi-chart-bar', 'pi-verified', 'pi-building'],
  finance: ['pi-shield', 'pi-book', 'pi-sync', 'pi-percentage'],
  'hr-bridge': ['pi-users', 'pi-wallet', 'pi-briefcase', 'pi-comments'],
};

export type CoreMenuType = 
  | 'navigation'    // Top navigation, responsive nav, split nav
  | 'sidebar'       // Fixed sidebar, collapsible, icon-based  
  | 'tabs'          // Horizontal tabs, vertical tabs, full-page
  | 'accordion'     // Collapsible sections
  | 'bottomNav'     // Mobile bottom navigation
  | 'breadcrumb'    // Navigation breadcrumbs
  | 'megaMenu'      // Complex dropdown menus
  | 'pagination'    // Page navigation
  | 'dropdown'      // Context menus, select dropdowns
  | 'toolbar'       // Icon bars, button groups
  | 'drawer'        // Off-canvas menus, side drawers
  | 'stepper'       // Step-by-step navigation
  | 'search'        // Search bars, search menus
  | 'stickyMenu';   // Sticky/floating menus

export type CustomMenuType = string & { __menutype?: 'MenuType' };
export type MenuTypeTaxonomy = CoreMenuType | CustomMenuType;
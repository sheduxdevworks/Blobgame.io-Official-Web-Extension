import { THEME_TOKENS_CSS } from './theme/ThemeTokens.js';
import { buildMenuPageLayoutCss } from './menu/MenuFeaturePageLayoutStyles.js';
import { buildMenuToolbarCss } from './menu/MenuFeatureToolbarStyles.js';
import { buildMenuGameShellCss } from './menu/MenuFeatureGameShellStyles.js';
import { buildMenuSettingsLayoutCss } from './menu/MenuFeatureSettingsLayout.js';
import { buildMenuSettingsCss } from './menu/MenuFeatureSettingsStyles.js';

export function buildMenuCss({ className, hiddenClass, toolbarClass }) {
  return [
    THEME_TOKENS_CSS,
    buildMenuPageLayoutCss({ className, hiddenClass, toolbarClass }),
    buildMenuToolbarCss({ className, hiddenClass, toolbarClass }),
    buildMenuSettingsLayoutCss({ className }),
    buildMenuGameShellCss({ className }),
    buildMenuSettingsCss({ className, hiddenClass, toolbarClass }),
  ].join('\n\n').trim();
}

import { test, expect } from '@playwright/test';

import { CheckboxPage } from '../pages/checkbox.page';


test('CheckBox Validation', async ({ page }) => {

    const cb = new CheckboxPage(page);

    cb.selectCheckbox(0);
    
});
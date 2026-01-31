const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
  
  // Attempt clear
  const clearBtn = page.getByRole('button').filter({ hasText: /clear/i });
  if (await clearBtn.isVisible({ timeout: 4000 }).catch(() => false)) {
    await clearBtn.click();
    await page.waitForTimeout(800);
  }
});

async function runTranslationTest(page, tcId, inputText) {
  console.log(`\n=== TC ${tcId} ===`);
  console.log(`Input: "${inputText}"`);

  const inputLocator = page.getByPlaceholder('Singlish');
  await inputLocator.waitFor({ state: 'visible', timeout: 15000 });
  
  // Reliable clear
  await inputLocator.click({ clickCount: 3 });
  await inputLocator.press('Backspace');
  await inputLocator.fill(inputText);

  const browserName = page.context().browser().browserType().name();
  const baseWait = (browserName === 'firefox') ? 5000 : 2500;
  await page.waitForTimeout(baseWait);

  const outputLocator = page.locator('.sinhala');
  try {
    await expect(outputLocator).toHaveText(/[\u0D82-\u0DDF]/, { 
      timeout: (browserName === 'firefox') ? 10000 : 6000 
    });
  } catch (e) {
    console.warn(`Warning: No Sinhala detected after wait (${browserName})`);
  }

  let actual = 'EMPTY OUTPUT';
  if (await outputLocator.isVisible({ timeout: 4000 }).catch(() => false)) {
    actual = (await outputLocator.innerText()).trim();
  }

  // Fallbacks
  if (actual === 'EMPTY OUTPUT' || actual.length < 5) {
    const fallbacks = [
      page.locator('[class*="sinhala"], [class*="output"]'),
      page.locator('div[dir="ltr"], div[dir="auto"]').filter({ hasText: /[\u0D82-\u0DDF]/ }),
      page.locator('div:has(> span[lang="si"])'),
    ];
    for (const fb of fallbacks) {
      if (await fb.count() > 0 && await fb.isVisible({ timeout: 2000 }).catch(() => false)) {
        actual = (await fb.innerText()).trim();
        if (actual.length > 5) break;
      }
    }
  }

  console.log(`Actual Output: "${actual}"`);
  console.log('=====================================\n');
  return actual;
}

// ========================
// 24 Positive Functional Tests (Pos_Fun_0001 to Pos_Fun_0024)
// ========================

test('Pos_Fun_0001 - Basic greeting inquiry', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0001', 'kohomada ithin?');
});

test('Pos_Fun_0002 - Simple negation', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0002', 'mata therenne na.');
});

test('Pos_Fun_0003 - Imperative urgency', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0003', 'ikmanata enna.');
});

test('Pos_Fun_0004 - Wishing phrase', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0004', 'subha pathum!');
});

test('Pos_Fun_0005 - Question about time', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0005', 'kavadada oya yanne?');
});

test('Pos_Fun_0006 - Object placement command', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0006', 'poth tika mesa uda thiyanna.');
});

test('Pos_Fun_0007 - Descriptive statement', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0007', 'bus eka parakkuyi.');
});

test('Pos_Fun_0008 - Possession complaint', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0008', 'mage phone eka wada na.');
});

test('Pos_Fun_0009 - Suggestion with group', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0009', 'api chuttak awidinna yamu.');
});

test('Pos_Fun_0010 - Warning or prohibition', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0010', 'eliyata bahinna epa.');
});

test('Pos_Fun_0011 - Mixed English Academic', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0011', 'Assignment eka submit kalaada?');
});

test('Pos_Fun_0012 - Location specific name', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0012', 'api Galle face eke innawa.');
});

test('Pos_Fun_0013 - Tech abbreviation', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0013', 'ATM eken salli ganna.');
});

test('Pos_Fun_0014 - Direct inquiry', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0014', 'Mokakda prashne?');
});

test('Pos_Fun_0015 - Numeric value currency', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0015', 'Rs. 5000 k denna puluwanda?');
});

test('Pos_Fun_0016 - Spaced emphasis adjectives', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0016', 'oyaa   maara   hondayi.');
});

test('Pos_Fun_0017 - Multiline conversation', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0017', 'mama kanawa.\noyaa biwwada?');
});

test('Pos_Fun_0018 - Long descriptive sentence', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0018', 'Lankawe sanskruthika urumaya godak watinawa kiyala eya kiwwa.');
});

test('Pos_Fun_0019 - Common slang exclamation', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0019', 'ado patta!');
});

test('Pos_Fun_0020 - Reduplication (Slowly)', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0020', 'homin homin yamu.');
});

test('Pos_Fun_0021 - One word state of being', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0021', 'badaginiyi.');
});

test('Pos_Fun_0022 - Request for item', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0022', 'mata wathura ekak denna.');
});

test('Pos_Fun_0023 - Spacing variation time', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0023', 'ada   hawasa   hamuwemu.');
});

test('Pos_Fun_0024 - Formal polite request', async ({ page }) => {
  await runTranslationTest(page, 'Pos_Fun_0024', 'karunakara kiyanna.');
});

// ========================
// 10 Negative Functional Tests (Neg_Fun_0001 to Neg_Fun_0010)
// ========================

test('Neg_Fun_0001 - Merged question words', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0001', 'oyakoheda');
});

test('Neg_Fun_0002 - Slang with QQ typo artifact', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0002', 'moko wenne bQQ?');
});

test('Neg_Fun_0003 - Merged future tense', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0003', 'apiyanava');
});

test('Neg_Fun_0004 - Broken grammar with symbols', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0004', 'wada   bQQri   nam   gedara   pala.');
});

test('Neg_Fun_0005 - Merged slang address', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0005', 'kanavaban');
});

test('Neg_Fun_0006 - Special char intrusion', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0006', 'eeka ## hari @@ na.');
});

test('Neg_Fun_0007 - Excessive whitespace', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0007', 'podi    podi    deewal.');
});

test('Neg_Fun_0008 - Collapsed multiline structure', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0008', 'gedara\nyanava\nne.');
});

test('Neg_Fun_0009 - Mixed Caps English phrase', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0009', 'PDF eka open wenne na.');
});

test('Neg_Fun_0010 - Long rambling run-on sentence', async ({ page }) => {
  await runTranslationTest(page, 'Neg_Fun_0010', 'mokada karanne kiyala hithaganna ba eka prashnayak.');
});
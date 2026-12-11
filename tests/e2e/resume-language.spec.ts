import { expect, test } from 'playwright/test'

const baseURL = process.env.RESUME_E2E_BASE_URL ?? 'http://127.0.0.1:4321'

test.use({ locale: 'zh-CN', channel: process.env.RESUME_E2E_BROWSER_CHANNEL })

test('简历跟随网站语言，手动切换后仍可用普通链接返回网站语言', async ({ page }) => {
  await page.goto(baseURL, { waitUntil: 'domcontentloaded' })
  const navigation = page.locator('.nav-links')
  await navigation.getByRole('combobox').press('ArrowDown')
  await page.locator('.ant-select-dropdown').getByText('English', { exact: true }).click()
  await navigation.getByRole('link', { name: /Resume$/ }).click()

  const resume = page.locator('main.resume-page')
  await expect(resume).toHaveAttribute('lang', 'en')
  await expect(resume.getByRole('heading', { name: 'Education', exact: true })).toBeVisible()
  await expect(resume.getByRole('heading', { name: 'Languages', exact: true })).toBeVisible()
  await page.reload()
  await expect(resume).toHaveAttribute('lang', 'en')

  await resume.getByRole('link', { name: /中文$/ }).click()
  await expect(resume).toHaveAttribute('lang', 'zh-CN')
  await expect(resume.getByRole('heading', { name: '教育背景', exact: true })).toBeVisible()
  await expect(resume.getByRole('heading', { name: '语言能力', exact: true })).toBeVisible()
  await page.goto(baseURL + '/resume')
  await expect(resume).toHaveAttribute('lang', 'en')

  await resume.getByRole('link', { name: /Back to home$/ }).click()
  await navigation.getByRole('combobox').press('ArrowDown')
  await page.locator('.ant-select-dropdown').getByText('简体中文', { exact: true }).click()
  await navigation.getByRole('link', { name: /简历$/ }).click()
  await expect(resume).toHaveAttribute('lang', 'zh-CN')
})

test('中英文直链及打印保留明确选择的语言', async ({ page }) => {
  await page.goto(baseURL + '/resume')
  await expect(page.locator('main.resume-page')).toHaveAttribute('lang', 'zh-CN')
  await page.getByRole('link', { name: /English$/ }).click()
  await expect(page.locator('main.resume-page')).toHaveAttribute('lang', 'en')

  await page.goto(baseURL + '/resume/print?lang=en')
  await expect(page.getByRole('heading', { name: 'Education', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Languages', exact: true })).toBeVisible()

  await page.goto(baseURL + '/resume/print?lang=zh')
  await expect(page.getByRole('heading', { name: '教育背景', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: '语言能力', exact: true })).toBeVisible()
})

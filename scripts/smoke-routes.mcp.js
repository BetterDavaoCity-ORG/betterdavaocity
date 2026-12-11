// Smoke test for the routes in docs/agent-workflow.md. Run it through the
// Playwright MCP (browser_run_code_unsafe with filename set to this file)
// while `npm run dev` serves on port 5173. Passes when every route has an
// h1, nothing overflows at 390 px, and `problems` is empty.
async page => {
  const BASE = 'http://localhost:5173';
  const ROUTES = [
    '/',
    '/services',
    '/services/business/apply-for-barangay-clearance-and-mayors-business-permits',
    '/government/departments',
    '/government/departments/city-health-office',
    '/government/officials',
    '/hotlines',
  ];
  await page.setViewportSize({ width: 390, height: 844 });
  const problems = [];
  page.on('console', m => {
    if (m.type() === 'error' || m.type() === 'warning') {
      problems.push(`${page.url()} ${m.type()}: ${m.text()}`);
    }
  });
  page.on('pageerror', e => problems.push(`${page.url()} crash: ${e.message}`));
  const routes = [];
  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: 'networkidle' });
    const h1 = await page
      .locator('h1')
      .first()
      .textContent({ timeout: 10000 })
      .catch(() => null);
    const overflowX = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    if (!h1) problems.push(`${route}: no h1`);
    if (overflowX) problems.push(`${route}: overflows horizontally at 390 px`);
    routes.push({ route, h1 });
  }
  return { ok: problems.length === 0, problems, routes };
}

import { expect, test } from '@playwright/test';

test('inicio carga la navegación principal', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/DEVSA/i);
  await expect(page.locator('header')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Servicios' }).first()).toBeVisible();
});

test('servicios muestra categorías principales', async ({ page }) => {
  await page.goto('/servicios');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tecnología');
  await expect(page.getByRole('heading', { name: 'Desarrollo de software a medida' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Facturación electrónica' })).toBeVisible();
});

test('contacto muestra formulario y consentimiento', async ({ page }) => {
  await page.goto('/contacto');
  await expect(page.getByRole('heading', { name: 'Hablemos de tu próximo proyecto.' })).toBeVisible();
  await expect(page.getByLabel('Nombre completo *')).toBeVisible();
  await expect(page.getByLabel('Correo electrónico *')).toBeVisible();
  await expect(page.getByRole('checkbox')).not.toBeChecked();
});

test('ruta inexistente muestra página 404 personalizada', async ({ page }) => {
  await page.goto('/ruta-inexistente');
  await expect(page.getByRole('heading', { name: 'Esta página no existe.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Volver al inicio' })).toBeVisible();
});

test('móvil no presenta desbordamiento horizontal', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(overflow).toBe(false);
});

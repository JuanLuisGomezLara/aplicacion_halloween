import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';

test('navegación, eventos, reutilización, filtros e imágenes', async ({ page }) => {
  const errores: string[] = [];
  page.on('pageerror', error => errores.push(error.message));
  mkdirSync('entrega/capturas', { recursive: true });
  await page.goto('/tabs/tab1');
  await expect(page.locator('app-tab1 h1')).toContainText('Compaña');
  await expect(page.locator('app-tab1 lib-monster-card')).toHaveCount(1);
  await page.screenshot({ path: 'entrega/capturas/01-inicio-escritorio.png', fullPage: true });
  await page.getByRole('button', { name: 'Entrar en la leyenda' }).click();
  await expect(page).toHaveURL(/tabs\/tab2/);
  await expect(page.locator('app-tab2 lib-monster-card')).toHaveCount(3);
  await page.screenshot({ path: 'entrega/capturas/02-historia-escritorio.png', fullPage: true });
  await page.locator('app-tab2').getByRole('button', { name: 'Descubrir el relato' }).first().click();
  await expect(page.locator('ion-alert')).toBeVisible();
  await expect(page.locator('ion-alert')).toContainText('tradición oral gallega');
  await page.getByRole('button', { name: 'Volver a la historia' }).click();
  await expect(page.locator('ion-alert')).toHaveCount(0);
  await page.locator('ion-tab-button[tab="tab3"]').click();
  await expect(page).toHaveURL(/tabs\/tab3/);
  await expect(page.locator('app-tab3 lib-monster-card')).toHaveCount(3);
  await page.screenshot({ path: 'entrega/capturas/03-galeria-escritorio.png', fullPage: true });
  await page.getByRole('button', { name: 'Símbolos', exact: true }).click();
  await expect(page.locator('app-tab3 lib-monster-card')).toHaveCount(1);
  await expect(page.locator('app-tab3 lib-monster-card h2')).toHaveText('La piedra que protege');
  await page.getByRole('button', { name: 'Mirar más de cerca' }).click();
  await expect(page.locator('ion-alert')).toContainText('cruceiro');
  await page.getByRole('button', { name: 'Cerrar', exact: true }).click();
  await page.getByRole('button', { name: 'Caminos', exact: true }).click();
  await expect(page.locator('app-tab3 lib-monster-card')).toHaveCount(2);
  await page.getByRole('button', { name: 'Todas las escenas' }).click();
  await expect(page.locator('app-tab3 lib-monster-card')).toHaveCount(3);
  const imagenes = await page.locator('app-tab3 img').evaluateAll(imgs => imgs.every(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0));
  expect(imagenes).toBe(true);
  expect(errores).toEqual([]);
});

test('móvil: pestañas visibles y contenido sin desbordamiento', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const tab of ['tab1', 'tab2', 'tab3']) {
    await page.goto('/tabs/' + tab);
    await expect(page.locator('app-' + tab + ' h1')).toBeVisible();
    await expect(page.locator('ion-tab-bar')).toBeVisible();
    const sinDesbordamiento = await page.locator('app-' + tab + ' main').evaluate(el => el.scrollWidth <= el.clientWidth);
    expect(sinDesbordamiento).toBe(true);
    await page.screenshot({ path: 'entrega/capturas/04-movil-' + tab + '.png', fullPage: true });
  }
});

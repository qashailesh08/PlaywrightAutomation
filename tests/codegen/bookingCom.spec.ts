import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.booking.com/');
  // cut notifiaction
  await page.locator("//div[@class='fd1bba3c6c a5d282bede']//button[@type='button']").click();
  // check page contains 'Find your next stay'
  expect(page.getByTestId('herobanner-title1')).toContainText('Find your next stay');
  // Check page title mateched with expected title
  await expect(page).toHaveTitle('Booking.com | Official site | The best hotels, flights, car rentals & accommodations ')
  // click on where are you going?
  const selectDest = page.locator("input[name='ss']");
  await selectDest.fill('luc');
  // select destination
  await page.locator("//div[text()='Lucknow']").click();

  // select '9' June 
  await page.locator("//span[@aria-label='Tu 9 June 2026']").click();
  // select '10' July
  await page.locator("//span[@aria-label='Fr 10 July 2026']").click();

  // Select People
  await page.getByTestId('occupancy-config').click();
  // select 1 adult
  page.locator("(//div[@id=':Rdamr5:']//button[@type='button'])[4]").click();

});
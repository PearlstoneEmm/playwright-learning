import { test, expect } from '../Fixtures/fixtures';
import { students, invalidStudents, dobAsShown } from '../utils/students';

test.describe('DemoQA - Practice Form', () => {
  test.beforeEach(async ({ page, practiceFormFixture }) => {
    // Block ad networks - their banners cover the Submit button and slow the page down
    await page.route(/(googlesyndication|doubleclick|adplus|googletagservices|ads\.)/, r => r.abort());
    await practiceFormFixture.goto();
  });

  test('submits the form and shows the entered data', async ({ practiceFormFixture: form }) => {
    const student = students.valid;

    await form.fillForm(student);
    await form.submit();

    await expect(form.modalTitle).toHaveText('Thanks for submitting the form');
    await expect(form.resultValue('Student Name')).toHaveText(`${student.firstName} ${student.lastName}`);
    await expect(form.resultValue('Student Email')).toHaveText(student.email);
    await expect(form.resultValue('Gender')).toHaveText(student.gender);
    await expect(form.resultValue('Mobile')).toHaveText(student.mobile);
    await expect(form.resultValue('Date of Birth')).toHaveText(dobAsShown(student.dob));
    await expect(form.resultValue('Subjects')).toHaveText(student.subjects.join(', '));
    await expect(form.resultValue('Hobbies')).toHaveText(student.hobbies.join(', '));
    await expect(form.resultValue('Address')).toHaveText(student.address);
    await expect(form.resultValue('State and City')).toHaveText(`${student.state} ${student.city}`);

    await form.closeModal();
  });

  test('does not submit with a 9-digit mobile number', async ({ practiceFormFixture: form }) => {
    await form.fillForm(invalidStudents.shortMobile);
    await form.submit();

    const isValid = await form.mobileInput.evaluate((el: HTMLInputElement) => el.checkValidity());
    expect(isValid).toBe(false);
    await expect(form.modal).toBeHidden();
  });

  test('does not submit an empty form', async ({ practiceFormFixture: form }) => {
    await form.submit();

    await expect(form.modal).toBeHidden();
  });
});

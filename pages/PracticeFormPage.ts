import { Page, Locator, expect } from '@playwright/test';
import { Gender, Hobby, StudentData } from '../utils/students';

const DEMOQA_URL = process.env.DEMOQA_URL ?? 'https://demoqa.com';

// Maps visible labels to the numeric ids DemoQA uses in its element ids
const GENDER_ID: Record<Gender, string> = { Male: '1', Female: '2', Other: '3' };
const HOBBY_ID: Record<Hobby, string> = { Sports: '1', Reading: '2', Music: '3' };

export class PracticeFormPage {
  readonly page: Page;

  // Navigation
  readonly formsCard: Locator;
  readonly practiceFormMenu: Locator;
  readonly pageHeader: Locator;

  // Form fields
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly mobileInput: Locator;
  readonly dobInput: Locator;
  readonly dobMonthSelect: Locator;
  readonly dobYearSelect: Locator;
  readonly subjectsInput: Locator;
  readonly uploadPictureInput: Locator;
  readonly currentAddressInput: Locator;
  readonly stateDropdown: Locator;
  readonly cityDropdown: Locator;
  readonly submitButton: Locator;

  // Result modal
  readonly modal: Locator;
  readonly modalTitle: Locator;
  readonly closeModalButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.formsCard = page.getByRole('link', { name: 'Forms' });
    this.practiceFormMenu = page.getByRole('link', { name: 'Practice Form' });
    this.pageHeader = page.getByRole('heading', { name: 'Practice Form' });

    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.emailInput = page.locator('#userEmail');
    this.mobileInput = page.locator('#userNumber');
    this.dobInput = page.locator('#dateOfBirthInput');
    this.dobMonthSelect = page.locator('.react-datepicker__month-select');
    this.dobYearSelect = page.locator('.react-datepicker__year-select');
    this.subjectsInput = page.locator('#subjectsInput');
    this.uploadPictureInput = page.locator('#uploadPicture');
    this.currentAddressInput = page.locator('#currentAddress');
    this.stateDropdown = page.locator('#state');
    this.cityDropdown = page.locator('#city');
    this.submitButton = page.locator('#submit');

    this.modal = page.getByRole('dialog');
    this.modalTitle = page.locator('#example-modal-sizes-title-lg');
    this.closeModalButton = page.locator('#closeLargeModal');
  }

  // ---------- Dynamic locators ----------

  /** The radio input is hidden behind its label, so click the label. */
  genderLabel(gender: Gender): Locator {
    return this.page.locator(`label[for="gender-radio-${GENDER_ID[gender]}"]`);
  }

  genderRadio(gender: Gender): Locator {
    return this.page.locator(`#gender-radio-${GENDER_ID[gender]}`);
  }

  hobbyLabel(hobby: Hobby): Locator {
    return this.page.locator(`label[for="hobbies-checkbox-${HOBBY_ID[hobby]}"]`);
  }

  hobbyCheckbox(hobby: Hobby): Locator {
    return this.page.locator(`#hobbies-checkbox-${HOBBY_ID[hobby]}`);
  }

  /** Day cell in the open calendar, ignoring greyed-out days from the previous/next month. */
  calendarDay(day: number): Locator {
    const dd = String(day).padStart(3, '0');
    return this.page.locator(
      `.react-datepicker__day--${dd}:not(.react-datepicker__day--outside-month)`
    );
  }

  /** Option in whichever react-select dropdown is open (Subjects, State, City). */
  option(name: string): Locator {
    return this.page.getByRole('option', { name, exact: true });
  }

  /** Value cell in the submitted-data table, e.g. resultValue('Student Name'). */
  resultValue(label: string): Locator {
    return this.modal
      .getByRole('row')
      .filter({ has: this.page.getByRole('cell', { name: label, exact: true }) })
      .getByRole('cell')
      .nth(1);
  }

  // ---------- Actions ----------

  async goto() {
    await this.page.goto(DEMOQA_URL);
    await this.formsCard.click();
    await this.practiceFormMenu.click();
    await expect(this.page).toHaveURL(/automation-practice-form/);
    await expect(this.pageHeader).toBeVisible();
  }

  async selectGender(gender: Gender) {
    await this.genderLabel(gender).click();
    await expect(this.genderRadio(gender)).toBeChecked();
  }

  async selectDateOfBirth(day: number, month: string, year: number) {
    await this.dobInput.click();
    await this.dobMonthSelect.selectOption({ label: month });
    await this.dobYearSelect.selectOption(String(year));
    await this.calendarDay(day).click();
  }

  async addSubject(subject: string) {
    await this.subjectsInput.fill(subject);
    await this.option(subject).click();
  }

  async selectHobby(hobby: Hobby) {
    await this.hobbyLabel(hobby).click();
    await expect(this.hobbyCheckbox(hobby)).toBeChecked();
  }

  async selectStateAndCity(state: string, city: string) {
    await this.stateDropdown.click();
    await this.option(state).click();
    await this.cityDropdown.click(); // City is disabled until a State is chosen
    await this.option(city).click();
  }

  async fillForm(data: StudentData) {
    await this.firstNameInput.fill(data.firstName);
    await this.lastNameInput.fill(data.lastName);
    await this.emailInput.fill(data.email);
    await this.selectGender(data.gender);
    await this.mobileInput.fill(data.mobile);
    await this.selectDateOfBirth(data.dob.day, data.dob.month, data.dob.year);
    for (const subject of data.subjects) await this.addSubject(subject);
    for (const hobby of data.hobbies) await this.selectHobby(hobby);
    // if (data.picture) await this.uploadPictureInput.setInputFiles(data.picture);
    await this.currentAddressInput.fill(data.address);
    await this.selectStateAndCity(data.state, data.city);
  }

  async submit() {
    await this.submitButton.click();
  }

  async closeModal() {
    await this.closeModalButton.click();
    // await expect(this.modal).toBeHidden();
  }
}

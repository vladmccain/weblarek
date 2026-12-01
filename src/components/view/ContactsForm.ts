import { Form } from "../view/Form";
import { IEvents } from "../base/Events";
import { ensureElement } from "../../utils/utils";
import { IContactsForm } from "../../types";

export class ContactsForm extends Form<IContactsForm> {
  protected emailInput: HTMLInputElement;
  protected phoneInput: HTMLInputElement;

  constructor(events: IEvents, container: HTMLFormElement) {
    super(events, container);
    
    this.emailInput = ensureElement<HTMLInputElement>("input[name='email']", this.container);
    this.phoneInput = ensureElement<HTMLInputElement>("input[name='phone']", this.container);

    this.emailInput.addEventListener('input', () => {
      this.inputChange('email', this.emailInput.value);
    });

    this.phoneInput.addEventListener('input', () => {
      this.inputChange('phone', this.phoneInput.value);
    });
  }

  set email(value: string) {
    this.emailInput.value = value;
  }

  set phone(value: string) {
    this.phoneInput.value = value;
  }
}
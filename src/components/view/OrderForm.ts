import { Form } from "../view/Form";
import { IEvents } from "../base/Events";
import { ensureElement } from "../../utils/utils";
import { IOrderForm, TPayment } from "../../types";

export class OrderForm extends Form<IOrderForm> {
  protected cardButton: HTMLButtonElement;
  protected cashButton: HTMLButtonElement;
  protected addressInput: HTMLInputElement;
  
  constructor(events: IEvents, container: HTMLFormElement) {
    super(events, container);

    this.cardButton = ensureElement<HTMLButtonElement>("button[name='card']", this.container);
    this.cashButton = ensureElement<HTMLButtonElement>("button[name='cash']", this.container);
    this.addressInput = ensureElement<HTMLInputElement>("input[name='address']", this.container);

    this.cardButton.addEventListener('click', () => {
      this.inputChange('payment', 'card');
    });

    this.cashButton.addEventListener('click', () => {
      this.inputChange('payment', 'cash');
    });

    this.addressInput.addEventListener('input', () => {
      this.inputChange('address', this.addressInput.value);
    });
  }

  set payment(value: TPayment | null) {
    this.cardButton.classList.toggle('button_alt-active', value === 'card');
    this.cashButton.classList.toggle('button_alt-active', value === 'cash');
  }

  set address(value: string) {
    this.addressInput.value = value;
  }
}
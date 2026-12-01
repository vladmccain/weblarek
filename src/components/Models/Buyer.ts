import { IEvents } from '../base/Events';
import { TPayment, IBuyer, ValidationError } from '../../types/index';

export class Buyer {
  private payment: TPayment | '' = '';
  private email: string = '';
  private phone: string = '';
  private address: string = '';

  constructor(protected events: IEvents) {}

  setPayment(payment: TPayment): void {
    this.payment = payment;
    this.events.emit('buyer:change');
  }

  setEmail(email: string): void {
    this.email = email;
    this.events.emit('buyer:change');
  }

  setPhone(phone: string): void {
    this.phone = phone;
    this.events.emit('buyer:change');
  }

  setAddress(address: string): void {
    this.address = address;
    this.events.emit('buyer:change');
  }

  getOrderData(): IBuyer {
    return {
      payment: this.payment as TPayment,
      email: this.email,
      phone: this.phone,
      address: this.address,
    };
  }

  clearBuyer(): void {
    this.payment = '';
    this.email = '';
    this.phone = '';
    this.address = '';
    this.events.emit('buyer:change');
  }

  validate(): ValidationError {
    const errors: ValidationError = {};

    if (!this.payment) {
      errors.payment = 'Выберите тип оплаты';
    }
    if (!this.email) {
      errors.email = 'Укажите адрес электронной почты';
    }
    if (!this.phone) {
      errors.phone = 'Укажите номер телефона';
    }
    if (!this.address) {
      errors.address = 'Укажите адрес доставки';
    }

    return errors;
  }
}
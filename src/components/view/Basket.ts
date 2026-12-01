import { Component } from "../base/Component";
import { IEvents } from "../base/Events";
import { ensureElement } from "../../utils/utils";
import { IBasket } from "../../types";
import { currency } from "../../utils/constants";

export class Basket extends Component<IBasket> {
  protected listElement: HTMLUListElement;
  protected orderButton: HTMLButtonElement;
  protected totalElement: HTMLElement;

  constructor(protected events: IEvents, container: HTMLElement) {
    super(container);

    this.listElement = ensureElement<HTMLUListElement>(".basket__list", this.container);
    this.orderButton = ensureElement<HTMLButtonElement>(".basket__button", this.container);
    this.totalElement = ensureElement<HTMLElement>(".basket__price", this.container);

    this.orderButton.addEventListener('click', () => {
      this.events.emit("order:open");
    });
  }

  set buttonDisabled(value: boolean) {
  this.orderButton.disabled = value;
  }

  set items(items: HTMLElement[]) {
    this.listElement.replaceChildren(...items);
  }

  set total(value: number) {
    this.totalElement.textContent = `${value} ${currency}`;
  }
}
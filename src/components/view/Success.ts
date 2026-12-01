import { Component } from "../base/Component";
import { ensureElement } from "../../utils/utils";
import { IEvents } from "../base/Events";
import { ISuccess } from "../../types";
import { currency } from "../../utils/constants";

export class Success extends Component<ISuccess> {
  protected closeButton: HTMLButtonElement;
  protected descriptionElement: HTMLElement;

  constructor(protected events: IEvents, container: HTMLElement) {
    super(container);

    this.closeButton = ensureElement<HTMLButtonElement>(".order-success__close", this.container);
    this.descriptionElement = ensureElement<HTMLElement>(".order-success__description", this.container);

    this.closeButton.addEventListener('click', () => {
      this.events.emit("success:close");
    });
  }

  set total(value: number) {
    this.descriptionElement.textContent = `Списано ${value} ${currency}`;
  }
}
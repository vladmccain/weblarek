import { Component } from "../base/Component";
import { ensureElement } from "../../utils/utils";
import { IEvents } from "../base/Events";
import { IForm } from "../../types";

export abstract class Form<T extends IForm> extends Component<T> {
  protected submitButton: HTMLButtonElement;
  protected errorsElement: HTMLElement;

  constructor(protected events: IEvents, container: HTMLFormElement) {
    super(container);
    
    this.submitButton = ensureElement<HTMLButtonElement>(".modal__actions button", this.container);
    this.errorsElement = ensureElement<HTMLElement>(".form__errors", this.container);

    this.container.addEventListener('submit', (event: SubmitEvent) => {
      event.preventDefault();
      const formName = this.container.getAttribute("name");
      this.events.emit(`${formName}:submit`);
    });
  }

  protected inputChange(field: keyof T, value: string): void {
  this.events.emit('form:change', { [field]: value });
  }

  set valid(value: boolean) {
    this.submitButton.disabled = !value;
  }

  set errors(value: string) {
    this.errorsElement.textContent = value;
  }
}
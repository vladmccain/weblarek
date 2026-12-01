import { Card } from "../view/Card";
import { ensureElement } from "../../utils/utils";
import { ICardCatalog, ICardActions } from "../../types";
import { categoryMap, CDN_URL } from "../../utils/constants";

export class CardCatalog extends Card<ICardCatalog> {
  protected categoryElement: HTMLElement;
  protected imageElement: HTMLImageElement;

  constructor(container: HTMLElement, actions?: ICardActions) {
    super(container);

    this.categoryElement = ensureElement<HTMLElement>(".card__category", this.container);
    this.imageElement = ensureElement<HTMLImageElement>(".card__image", this.container);

    if (actions?.onClick) {
      container.addEventListener('click', actions.onClick);
    }
  }

  set category(value: string) {
    this.categoryElement.textContent = value;
    for (const key in categoryMap) {
      this.categoryElement.classList.toggle(
        categoryMap[key as keyof typeof categoryMap],
        key === value
      );
    }
  }
  
  set image(value: string) {
    this.setImage(this.imageElement, `${CDN_URL}${value}`);
  }
}
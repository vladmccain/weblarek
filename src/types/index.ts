export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export type TPayment = 'card' | 'cash';

export type ValidationError = Partial<Record<keyof IBuyer, string>>;

export interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}

export interface IBuyer {
  payment: TPayment;
  email: string;
  phone: string;
  address: string;
}

export interface IProductListResponse {
  items: IProduct[];
  total: number;
}

export interface IOrderResponse {
  id: string;
  total: number;
}

export interface IOrderRequest {
  payment: TPayment;
  email: string;
  phone: string;
  address: string;
  total: number;
  items: string[];
}


export type ICard = Pick<IProduct, 'title' | 'price'>;

export type ICardPreview = Pick<IProduct, 'description' | 'image' | 'category'> & {
  buttonText: string;
  buttonDisabled: boolean;
};

export type ICardCatalog = Pick<IProduct, 'image' | 'category'>;

export interface ICardBasket {
  index?: number;
}

export interface ICardActions {
  onClick?: (event: MouseEvent) => void;
}

export interface IForm {
  valid: boolean;
  errors: string;
}

export interface IGallery {
  catalog: HTMLElement[];
}

export interface IHeader {
  counter: number;
}

export interface IModal {
  content: HTMLElement;
}

export interface IBasket {
  valid: boolean;
  items: HTMLElement[];
  total: number;
  buttonDisabled: boolean;
}

export interface ISuccess {
  total: number;
}

export interface IContactsForm extends IForm {
  email: string;
  phone: string;
}

export interface IOrderForm extends IForm {
  payment: TPayment | null;
  address: string;
}
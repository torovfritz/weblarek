import type { IBuyer } from '../../types/index';

export class Buyer {
  private data: IBuyer = {
    payment: '',
    email: '',
    phone: '',
    address: '',
  }

  setData(data: Partial<IBuyer>): void {
    Object.assign(this.data, data);
  }

  getData(): IBuyer {
    return this.data;
  }

  clear(): void {
    Object.assign(this.data, {
      payment: '',
      email: '',
      phone: '',
      address: '',
    });
  }

  validate(): Partial<Record<keyof IBuyer, string>> {
    const errors: Partial<Record<keyof IBuyer, string>> = {};

    if (this.data.payment === '') {
      errors.payment = 'Выберите способ оплаты';
    }
    if (this.data.email.trim() === '') {
      errors.email = 'Укажите email';
    }
    if (this.data.phone.trim() === '') {
      errors.phone = 'Укажите телефон';
    }
    if (this.data.address.trim() === '') {
      errors.address = 'Укажите адрес доставки';
    }

    return errors;
  }
}

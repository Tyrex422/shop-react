import { useRef, useState } from 'react';
import Modal from './Modal.jsx';

// Модальное окно заявки (бывший js/main.js). Валидация — встроенная (checkValidity) + aria-invalid.
export default function OrderDialog({ open, product, onClose, onSent }) {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});

  const submit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    setErrors({});
    if (!form.checkValidity()) {
      const next = {};
      [...form.elements].forEach((el) => {
        if (el.willValidate && !el.checkValidity()) next[el.name] = el.validationMessage;
      });
      setErrors(next);
      form.reportValidity();
      return;
    }
    form.reset();
    onSent();
    onClose();
  };

  const err = (name) => errors[name];
  const invalid = (name) => (err(name) ? 'true' : undefined);

  return (
    <Modal
      open={open}
      onClose={onClose}
      className="order-dialog"
      aria-labelledby="order-dialog-title"
    >
      <div className="order-dialog__header">
        <h2 className="order-dialog__title" id="order-dialog-title">
          Оформление заявки
        </h2>
        <button
          className="order-dialog__close"
          type="button"
          aria-label="Закрыть окно"
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>

      <p className="order-dialog__product" hidden={!product}>
        Товар: <strong>{product}</strong>
      </p>

      <form ref={formRef} className="order-form" onSubmit={submit} noValidate>
        <input name="selected-product" type="hidden" value={product || ''} readOnly />

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-name">
            Имя
          </label>
          <input
            className="order-form__input"
            id="order-name"
            name="name"
            type="text"
            placeholder="Введите ваше имя"
            minLength={2}
            autoComplete="given-name"
            required
            aria-describedby="order-name-error"
            aria-invalid={invalid('name')}
          />
          <p className="order-form__error" id="order-name-error" hidden={!err('name')}>
            {err('name')}
          </p>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-email">
            E-mail
          </label>
          <input
            className="order-form__input"
            id="order-email"
            name="email"
            type="email"
            placeholder="example@mail.ru"
            autoComplete="email"
            required
            aria-describedby="order-email-error"
            aria-invalid={invalid('email')}
          />
          <p className="order-form__error" id="order-email-error" hidden={!err('email')}>
            {err('email')}
          </p>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-phone">
            Телефон
          </label>
          <input
            className="order-form__input"
            id="order-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            placeholder="+7 (900) 000-00-00"
            pattern={String.raw`^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$`}
            autoComplete="tel"
            required
            aria-describedby="order-phone-hint order-phone-error"
            aria-invalid={invalid('phone')}
          />
          <small className="order-form__hint" id="order-phone-hint">
            Формат: +7 (900) 000-00-00
          </small>
          <p className="order-form__error" id="order-phone-error" hidden={!err('phone')}>
            {err('phone')}
          </p>
        </div>

        <div className="order-form__row">
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="order-date">
              Дата связи
            </label>
            <input className="order-form__input" id="order-date" name="date" type="date" />
          </div>
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="order-topic">
              Тема заявки
            </label>
            <select
              className="order-form__select"
              id="order-topic"
              name="topic"
              required
              aria-describedby="order-topic-error"
              aria-invalid={invalid('topic')}
              defaultValue=""
            >
              <option value="">Выберите тему</option>
              <option value="product">Заказ книги</option>
              <option value="consultation">Консультация</option>
              <option value="delivery">Доставка</option>
            </select>
            <p className="order-form__error" id="order-topic-error" hidden={!err('topic')}>
              {err('topic')}
            </p>
          </div>
        </div>

        <div className="order-form__field">
          <label className="order-form__label" htmlFor="order-comment">
            Комментарий
          </label>
          <textarea
            className="order-form__textarea"
            id="order-comment"
            name="comment"
            rows={3}
            placeholder="Количество, подарочная упаковка или пожелания (необязательно)"
          />
        </div>

        <div className="order-form__field order-form__field--checkbox">
          <label className="order-form__checkbox-label">
            <input
              className="order-form__checkbox"
              id="order-agreement"
              name="agreement"
              type="checkbox"
              required
              aria-describedby="order-agreement-error"
              aria-invalid={invalid('agreement')}
            />
            <span>
              Я согласен на обработку персональных данных и принимаю{' '}
              <a href="#" className="order-form__link" onClick={(e) => e.preventDefault()}>
                политику конфиденциальности
              </a>
            </span>
          </label>
          <p className="order-form__error" id="order-agreement-error" hidden={!err('agreement')}>
            {err('agreement')}
          </p>
        </div>

        <div className="order-form__actions">
          <button className="button button--secondary" type="button" onClick={onClose}>
            Отмена
          </button>
          <button className="button button--primary" type="submit">
            Отправить заявку
          </button>
        </div>
      </form>
    </Modal>
  );
}

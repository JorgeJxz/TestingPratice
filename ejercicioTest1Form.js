import { LitElement, html } from 'lit';

class MyLoginForm extends LitElement {
  static properties = {
    email:    { type: String },
    password: { type: String },
    loading:  { type: Boolean },
  };

  constructor() {
    super();
    this.email    = '';
    this.password = '';
    this.loading  = false;
  }

  get isEmailValid() {
    return this.email.includes('@');
  }

  get isPasswordValid() {
    return this.password.length >= 6;
  }

  get canSubmit() {
    return this.isEmailValid && this.isPasswordValid;
  }

  handleEmailInput(e) {
    this.email = e.target.value;
  }

  handlePasswordInput(e) {
    this.password = e.target.value;
  }

  handleSubmit() {
    if (!this.canSubmit) return;
    this.loading = true;
    this.dispatchEvent(
      new CustomEvent('login-submit', {
        detail: { email: this.email, password: this.password },
        bubbles: true,
      })
    );
  }

  render() {
    return html`
      <input
        data-field="email"
        type="email"
        .value=${this.email}
        @input=${this.handleEmailInput}
      />

      ${!this.isEmailValid && this.email.length > 0
        ? html`<span data-error="email">Email no válido</span>`
        : ''}

      <input
        data-field="password"
        type="password"
        .value=${this.password}
        @input=${this.handlePasswordInput}
      />

      ${!this.isPasswordValid && this.password.length > 0
        ? html`<span data-error="password">Mínimo 6 caracteres</span>`
        : ''}

      <button
        data-action="submit"
        ?disabled=${!this.canSubmit || this.loading}
        @click=${this.handleSubmit}
      >
        ${this.loading ? 'Cargando...' : 'Entrar'}
      </button>
    `;
  }
}

customElements.define('my-login-form', MyLoginForm);
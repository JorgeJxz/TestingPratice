// my-counter.test.js
import { fixture, html, expect, elementUpdated, oneEvent } from '@open-wc/testing';
import './ejercicioTest1Form.js';

describe('my-counter', () => {

  it('tarea 1 — estado inicial', async () => {
    const el = await fixture(html`<my-login-form></my-login-form>`);

    expect(el.email).to.equal('');
    expect(el.password).to.equal('');
    expect(el.loading).to.be.false;
  });

  it('tarea 2 — botón deshabilitado', async () => {
    const el = await fixture(html`<my-login-form></my-login-form>`);
    const button = el.shadowRoot.querySelector('button');
    
    expect(button.disabled).to.be.true;
  });

  it('tarea 3 — muestra error cuando el email no tiene @', async () => {
    const el = await fixture(html`<my-login-form></my-login-form>`);
    el.email = 'testemail.com';
    await elementUpdated(el);

    const errorSpan = el.shadowRoot.querySelector('[data-error="email"]');
    expect(errorSpan).to.exist;
    expect(errorSpan.textContent).to.equal('Email no válido');
  });

  it('tarea 3.1 - no muestra el error cuando el email es válido', async () => {
    const el = await fixture(html`<my-login-form></my-login-form>`);
    el.email = 'usuario@gmail.com';
    await elementUpdated(el);

    const errorSpan = el.shadowRoot.querySelector('[data-error="email"]');
    expect(errorSpan).to.not.exist;
  });

  it('tarea 4 - Contraseña corta muestra el error ', async () => {
    const el = await fixture(html`<my-login-form></my-login-form>`);
    el.password = '123';
    await elementUpdated(el);
    
    const errorSpan = el.shadowRoot.querySelector('[data-error="password"]');
    expect(errorSpan).to.exist;
    expect(errorSpan.textContent).to.equal('Mínimo 6 caracteres');
  });

  it('tarea 5 - botón habilitado con email y contraseña válidos', async () => {
    const el = await fixture(html`<my-login-form></my-login-form>`);
    el.email = 'usuario@gmail.com';
    el.password = 'contraseña123';
    await elementUpdated(el);
    const btn = el.shadowRoot.querySelector('[data-action="submit"]');
    expect(btn.disabled).to.be.false;

  });

  it('tarea 6 - evento login-submit con email y contraseña', async () => {
    const el = await fixture(html`<my-login-form></my-login-form>`);
    el.email = 'usuario@gmail.com';
    el.password = 'contraseña123';

    await elementUpdated(el);

    setTimeout(() => el.shadowRoot.querySelector('[data-action="submit"]').click());
    const event = await oneEvent(el, 'login-submit');

    expect(event).to.exist;
    expect(event.detail.email).to.equal('usuario@gmail.com');
    expect(event.detail.password).to.equal('contraseña123');
  });

  it('tarea 7 - botón deshabilitado y muestra "Cargando..." al hacer submit', async () => {
    const el = await fixture(html`<my-login-form></my-login-form>`);
    el.email = 'usuario@gmail.com';
    el.password = 'contraseña123';
    await elementUpdated(el);

    el.shadowRoot.querySelector('[data-action="submit"]').click();
    await elementUpdated(el);

    expect(el.shadowRoot.querySelector('[data-action="submit"]').disabled).to.be.true;
    expect(el.shadowRoot.querySelector('[data-action="submit"]').textContent.trim()).to.equal('Cargando...');
  });

});

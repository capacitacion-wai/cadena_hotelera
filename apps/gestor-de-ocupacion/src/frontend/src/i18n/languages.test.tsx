// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { useTranslation } from 'react-i18next'
import { I18nextProvider } from 'react-i18next'
import { MemoryRouter } from 'react-router-dom'
import Layout from '../components/Layout'
import i18n from './index'

function TextoHuespedes() {
  const { t } = useTranslation()
  return <h1>{t('guests.title')}</h1>
}

describe('idiomas de la interfaz', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es')
  })

  afterEach(async () => {
    cleanup()
    await i18n.changeLanguage('es')
  })

  it('permite cambiar entre español, inglés y portugués desde el selector', async () => {
    render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter>
          <Layout brand={{ short: 'HV', title: 'Hoteles Valencia' }} navItems={[]} navGroups={[]}>
            <TextoHuespedes />
          </Layout>
        </MemoryRouter>
      </I18nextProvider>,
    )

    expect(screen.getByRole('heading', { name: 'Huéspedes alojados' })).toBeInTheDocument()
    const selector = screen.getByRole('group', { name: 'Idioma' })
    fireEvent.click(within(selector).getByRole('button', { name: 'EN' }))
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Guests currently staying' })).toBeInTheDocument())

    const selectorEn = screen.getByRole('group', { name: 'Language' })
    fireEvent.click(within(selectorEn).getByRole('button', { name: 'PT' }))
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Hóspedes alojados' })).toBeInTheDocument())
    expect(screen.getByRole('group', { name: 'Idioma' })).toBeInTheDocument()
  })
})

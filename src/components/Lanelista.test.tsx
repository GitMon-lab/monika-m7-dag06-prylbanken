import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Lanelista from './Lanelista.tsx'
import { prylar } from '../data/prylar.ts'
import type { Lan } from '../types.ts'

const lan: Lan[] = [
    { pryl: prylar[0], dagar: 3 },
    { pryl: prylar[1], dagar: 1 }
]

describe('Lanelista', () => {
    it('visar rubriken Mina lån och ett tomt-meddelande', () => {
        render(<Lanelista lan={[]} dispatch={() => {}} />)
        expect(
            screen.getByRole('heading', { level: 2, name: 'Mina lån' })
        ).toBeInTheDocument()
        expect(
            screen.getByText('Du har inte lånat något än.')
        ).toBeInTheDocument()
    })
    it('visar en rad per lån med namn och dagar', () => {
        render(<Lanelista lan={lan} dispatch={() => {}} />)
        expect(screen.getAllByRole('listitem')).toHaveLength(2)
        expect(screen.getByText('Borrmaskin')).toBeInTheDocument()
        expect(screen.getByText('3 dagar')).toBeInTheDocument()
    })
    it('visar totalsumman', () => {
        render(<Lanelista lan={lan} dispatch={() => {}} />)
        expect(screen.getByText('Totalt: 145 kr')).toBeInTheDocument()
    })
    it('skickar andraDagar (fler) när man trycker +', async () => {
        const user = userEvent.setup()
        const dispatch = vi.fn()
        render(<Lanelista lan={lan} dispatch={dispatch} />)
        await user.click(
            screen.getByRole('button', { name: 'Fler dagar: Borrmaskin' })
        )
        expect(dispatch).toHaveBeenCalledWith({
            typ: 'andraDagar',
            id: 1,
            dagar: 4
        })
    })
    it('skickar andraDagar (färre) när man trycker −', async () => {
        const user = userEvent.setup()
        const dispatch = vi.fn()
        render(<Lanelista lan={lan} dispatch={dispatch} />)
        await user.click(
            screen.getByRole('button', { name: 'Färre dagar: Borrmaskin' })
        )
        expect(dispatch).toHaveBeenCalledWith({
            typ: 'andraDagar',
            id: 1,
            dagar: 2
        })
    })
    it('stänger av − vid 1 dag', () => {
        render(<Lanelista lan={lan} dispatch={() => {}} />)
        expect(
            screen.getByRole('button', { name: 'Färre dagar: Stege' })
        ).toBeDisabled()
    })
    it('skickar taBort', async () => {
        const user = userEvent.setup()
        const dispatch = vi.fn()
        render(<Lanelista lan={lan} dispatch={dispatch} />)
        await user.click(screen.getByRole('button', { name: 'Ta bort: Stege' }))
        expect(dispatch).toHaveBeenCalledWith({ typ: 'taBort', id: 2 })
    })
    it('skickar tomma', async () => {
        const user = userEvent.setup()
        const dispatch = vi.fn()
        render(<Lanelista lan={lan} dispatch={dispatch} />)
        await user.click(screen.getByRole('button', { name: 'Töm listan' }))
        expect(dispatch).toHaveBeenCalledWith({ typ: 'tomma' })
    })
})

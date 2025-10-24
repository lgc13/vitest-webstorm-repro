import {describe, expect, test} from 'vitest'
import { render } from 'vitest-browser-react'
import HelloWorld from './HelloWorld.tsx'


describe("HelloWorld", () => {
    test('renders name', async () => {
        const { getByText } = await render(<HelloWorld name="Vitest" />)
        await expect.element(getByText('Hello Vitest!')).toBeInTheDocument()
    })
    test('renders name2', async () => {
        const { getByText } = await render(<HelloWorld name="Vitest" />)
        await expect.element(getByText('Hello Vitest!')).toBeInTheDocument()
    })

})


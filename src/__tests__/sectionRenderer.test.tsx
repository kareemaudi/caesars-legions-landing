import { render } from '@testing-library/react'
import { SectionRenderer } from '../components/preview/SectionRenderer'

it('renders hero section', () => {
  const { getByText } = render(<SectionRenderer section={{ type: 'hero', props: { title: 'T', subtitle: 'S' } }} />)
  expect(getByText('T')).toBeInTheDocument()
})

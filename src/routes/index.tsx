import { createFileRoute } from '@tanstack/react-router'
import Countdown from '../components/Countdown'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return <Countdown />
}

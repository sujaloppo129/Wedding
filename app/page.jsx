import Invitation from '../components/Invitation'

export default function WeddingPage() {
  return <Invitation generatedAt={new Date().toISOString()} />
}

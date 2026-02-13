import { useParams } from 'react-router-dom'
import { PreviewPane } from '../components/preview/PreviewPane'

export function Preview() {
  const { buildId } = useParams()
  return (
    <div>
      <div className="container py-4 text-sm text-black/60">Preview Build: {buildId}</div>
      <PreviewPane />
    </div>
  )
}

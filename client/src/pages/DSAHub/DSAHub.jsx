import { useSelector } from 'react-redux'
import HubPage from '../../components/Layout/HubPage'
import { DSA_TOPICS, HUB_META } from '../../constants/data'
import { selectProgress } from '../../features/progress/progressSlice'

export default function DSAHub() {
  const progress = useSelector(selectProgress)
  return (
    <HubPage
      hub="dsa"
      topics={DSA_TOPICS}
      meta={HUB_META.dsa}
      progress={progress.dsa}
    />
  )
}

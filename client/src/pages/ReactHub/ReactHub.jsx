import { useSelector } from 'react-redux'
import HubPage from '../../components/Layout/HubPage'
import { REACT_TOPICS, HUB_META } from '../../constants/data'
import { selectProgress } from '../../features/progress/progressSlice'

export default function ReactHub() {
  const progress = useSelector(selectProgress)
  return (
    <HubPage
      hub="react"
      topics={REACT_TOPICS}
      meta={HUB_META.react}
      progress={progress.react}
    />
  )
}

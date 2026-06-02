import { useSelector } from 'react-redux'
import HubPage from '../../components/Layout/HubPage'
import { JS_TOPICS, HUB_META } from '../../constants/data'
import { selectProgress } from '../../features/progress/progressSlice'

export default function JSHub() {
  const progress = useSelector(selectProgress)
  return (
    <HubPage
      hub="js"
      topics={JS_TOPICS}
      meta={HUB_META.js}
      progress={progress.js}
    />
  )
}

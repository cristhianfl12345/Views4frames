import Leads from '../pages/Leads'
import { useLocalTheme } from '../context/useLocalTheme'
import { useSearchParams } from 'react-router-dom'

export default function Monitor() {
  const { theme } = useLocalTheme()
  const [searchParams] = useSearchParams()

  const embedKey = searchParams.get("embedKey")
  const isEmbed = !!embedKey
  const isDark = theme === 'dark'

  // Se han eliminado las validaciones de isInIframe, allowedOrigins y isValidParent
  
  return <Leads />
}
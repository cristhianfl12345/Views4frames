import Leads from '../pages/Leads'
import { useLocalTheme } from '../context/useLocalTheme'
import { useSearchParams } from 'react-router-dom'

export default function Monitor() {

  const { theme } = useLocalTheme()
  const [searchParams] = useSearchParams()

  const embedKey = searchParams.get("embedKey")
  const isEmbed = !!embedKey

  const isDark = theme === 'dark'
const isInIframe = window !== window.parent

const allowedOrigins = [
  "http://localhost:5175",
  "https://panel.grupobiznes.pe",
  "https://views4frames.vercel.app"

]

let isValidParent = false

try {
  const parentOrigin = document.referrer
  isValidParent = allowedOrigins.some(origin => parentOrigin.startsWith(origin))
} catch (e) {
  isValidParent = false
}

if (!isInIframe || !isValidParent) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <p>😲</p>
    </div>
  )
}

  return <Leads />
}
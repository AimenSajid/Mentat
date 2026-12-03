import { lazy, Suspense, useEffect, useState } from 'react'
import Landing from './pages/Landing.jsx'
import Chat from './pages/Chat.jsx'

// DEV is replaced with false in production builds, so the sheet and its import drop out.
const ComponentSheet = import.meta.env.DEV ? lazy(() => import('./dev/ComponentSheet.jsx')) : null

// A hash route, so Back returns to Landing and a shared link can open Chat
// without the Worker needing to serve extra paths.
const onChat = () => window.location.hash === '#ask'

export default function App() {
  const [chat, setChat] = useState(onChat)

  useEffect(() => {
    const sync = () => setChat(onChat())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const go = (toChat) => {
    history.pushState(null, '', toChat ? '#ask' : window.location.pathname)
    setChat(toChat)
  }

  if (ComponentSheet && window.location.pathname === '/design-lab/components') {
    return <Suspense><ComponentSheet /></Suspense>
  }

  return chat
    ? <Chat onBack={() => go(false)} />
    : <Landing onStart={() => go(true)} />
}

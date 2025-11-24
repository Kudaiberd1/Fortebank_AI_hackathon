import { Outlet } from 'react-router-dom'

import { Sidebar } from '../components/Sidebar'

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Sidebar />
      <div className="ml-64 min-h-screen bg-slate-950">
        <Outlet />
      </div>
    </div>
  )
}

export default AppLayout


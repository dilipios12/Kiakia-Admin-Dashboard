import React, { useEffect } from 'react'
import { CFooter } from '@coreui/react'

const AppFooter = () => {




  return (
    <CFooter className="px-4">
      <div>
        <span className="ms-1">&copy; 2025 Kia kia projects</span>
      </div>

      <div></div>
      <div className="ms-auto">
        <span className="me-1">Powered by</span>
        kia kia Project
      </div>
      
    </CFooter>
  )
}

export default React.memo(AppFooter)

import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const PageContent = () => {
  return (
    <div className='py-3 flex px-14 justify-between h-[87vh] items-center  gap-10'>
      <LeftContent/>
      <RightContent/>
    </div>
  )
}

export default PageContent

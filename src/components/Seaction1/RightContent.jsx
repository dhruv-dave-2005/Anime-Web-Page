import React from 'react'
import Card from './Cards'

const RightContent = () => {
  const data =[{
    "number" : 1,
    "img" : "https://i.pinimg.com/736x/72/50/49/725049ca9c4a40a25bb995deb40ca7c4.jpg",
    "tag" : "demon "
  },{
    "number" : 2,
    "img" : "https://i.pinimg.com/736x/a1/7b/fd/a17bfd34c91ce31be09968c441754550.jpg",
    "tag" : "onepiece"
  },{
    "number" : 3,
    "img" : "https://i.pinimg.com/originals/8b/36/c1/8b36c11a92334c284929c165d255f25e.png",
    "tag" : "spiderman"
  }]

  let open = [...data,...data]

  return (
    <div id="right" className=' h-full w-2/3 p-4  flex gap-3 overflow-x-auto flex-nowrap'>
      {open.map((elem,idx)=>{

        return <Card deta={elem} id={idx} />
      })}
    </div>
  )
}

export default RightContent

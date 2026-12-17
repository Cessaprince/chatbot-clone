import { ArrowUp, AudioLines, Brain, Globe, Image, Mic, Pencil, Plus } from 'lucide-react'
import React, { useLayoutEffect, useRef, useState } from 'react'

const Home = () => {
  // what the user is typing
  const [text, setText] = useState('')
  // true when the text is more than one line, so the buttons drop to the bottom
  const [isExpanded, setIsExpanded] = useState(false)
  // a direct handle to the textarea so i can measure and change its height
  const textareaRef = useRef(null)

  // runs every time the text or the layout changes
  useLayoutEffect(() => {
    const el = textareaRef.current

    // shrink first, then grow to fit the content
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + 'px'

    // empty box goes back to one line, anything taller than one line expands
    if (text === '') {
      setIsExpanded(false)
    } else if (el.scrollHeight > 34) {
      setIsExpanded(true)
    }
  }, [text, isExpanded])

  return (
    // on phone, it fills the space under the header instead of min-h-screen, and stretches the column
    <div className='min-h-screen flex items-center justify-center max-md:min-h-0 max-md:flex-1 max-md:items-stretch'>
      {/* on phone, everything stacks at the bottom with justify-end*/}
      <div className="flex flex-col gap-[30px] w-full items-center max-md:justify-end max-md:gap-[20px] max-md:pb-[10px]">
        {/* auto margins on phone push the heading to the middle of the empty space*/}
        <h1 className='font-normal text-[24px] max-md:order-1 max-md:my-auto'>Where should we begin?</h1>

        {/* The text box*/}
        {/* order-3 puts it under the options on phone*/}
        <div className="w-[70%] max-md:w-full max-md:order-3 grid grid-cols-[auto_1fr_auto] items-end gap-x-[5px] py-[7px] px-[15px] rounded-[25px] border-[0.2px] border-gray-300 shadow-lg">

          {/* the plus button*/}
          <span className={`p-[8px] hover:bg-gray-100 cursor-pointer rounded-full ${isExpanded ? 'row-start-2 col-start-1' : ''}`}>
            <Plus size={18} />
          </span>

          {/* the textarea*/}
          {/* 16px on phone so iphones don't zoom in when you tap it*/}
          <textarea
            ref={textareaRef}
            rows={1}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder='Ask ChatGPT'
            className={`resize-none outline-none text-[15px] max-md:text-[16px] text-gray-700 leading-[24px] py-[5px] max-h-[200px] overflow-y-auto ${isExpanded ? 'row-start-1 col-span-3 px-[8px]' : ''}`}
          />

          {/* think, mic and audio buttons*/}
          <div className={`flex items-center gap-[5px] ${isExpanded ? 'row-start-2 col-start-3' : ''}`}>
            {/* think is hidden on phone like the real app*/}
            <span className="flex items-center gap-[5px] py-[8px] px-[13px] hover:bg-gray-100 cursor-pointer rounded-[25px] max-md:hidden">
              <Brain size={18} color='gray' />
              <p className="text-gray-400 capitalize">think</p>
            </span>
            <span className="p-[8px] hover:bg-gray-100 cursor-pointer rounded-full">
              <Mic size={18} />
            </span>
            <span className="p-[8px] bg-blue-600 cursor-pointer rounded-full">
              {/* send arrow shows once there's text, audio icon when it's empty*/}
              {text.trim() ? <ArrowUp size={18} color='white' /> : <AudioLines size={18} color='white' />}
            </span>
          </div>
        </div>

        {/* the other models to be clicked*/}
        {/* order-2 puts it right above the text box on phone*/}
        <div className="flex flex-col gap-[20px] items-start w-[70%] max-md:w-full max-md:order-2 max-md:px-[10px] max-md:gap-[25px]">
          <div className="flex items-center group gap-[15px]">
            <Image size={18} color='gray' />
            <p className="text-gray-400 group-hover:text-gray-500 cursor-pointer transition-all duration-300 ease first-letter:capitalize max-md:text-[17px] max-md:text-gray-600">create an image or sticker</p>
          </div>
          <div className="flex items-center group gap-[15px]">
            <Pencil size={18} color='gray' />
            <p className="text-gray-400 group-hover:text-gray-500 cursor-pointer transition-all duration-300 ease first-letter:capitalize max-md:text-[17px] max-md:text-gray-600">write or edit</p>
          </div>
          <div className="flex items-center group gap-[15px]">
            <Globe size={18} color='gray' />
            <p className="text-gray-400 group-hover:text-gray-500 cursor-pointer transition-all duration-300 ease first-letter:capitalize max-md:text-[17px] max-md:text-gray-600">search the web</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
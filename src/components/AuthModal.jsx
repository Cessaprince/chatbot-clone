import React, { useEffect, useState } from 'react'
import { Phone, X } from 'lucide-react'
import googleImg from '../images/googleImg.png'
import appleImg from '../images/appleImg.png'

// these 4 handlers are empty on purpose, plug the real auth in here later
const AuthModal = ({
  isOpen,
  onClose,
  
  onGoogle = () => { },
  onApple = () => { },
  onPhone = () => { },
  onEmailContinue = () => { },
}) => {
  // what the user types in the email box
  const [email, setEmail] = useState('')
  // used for the slide up / fade in animation
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      // reset everything when the modal closes
      setShow(false)
      setEmail('')
      return
    }

    // tiny delay so the browser paints the hidden state first, then animates to the shown state
    const timer = setTimeout(() => setShow(true), 10)

    // escape key closes it too
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)

    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  // nothing to render when it's closed
  if (!isOpen) return null

  const handleContinue = () => {
    if (!email.trim()) return
    onEmailContinue(email.trim())
  }

  return (
    // overlay: dark see-through background, clicking it closes the modal
    // desktop: container centered | phone: container sticks to the bottom (max-md:items-end)
    <div
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center max-md:items-end bg-black/30 transition-opacity duration-300 ${show ? 'opacity-100' : 'opacity-0'}`}>

      {/* the white container, stopPropagation so clicking inside doesn't hit the overlay's onClick*/}
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-[420px] bg-white rounded-[25px] p-[30px] flex flex-col gap-[20px] shadow-2xl transition-transform duration-300 max-md:max-w-none max-md:rounded-b-none max-md:rounded-t-[25px] max-md:p-[20px] max-md:pt-[35px] max-md:pb-[30px] ${show ? 'max-md:translate-y-0' : 'max-md:translate-y-full'}`}>

        {/* close button*/}
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-[15px] right-[15px] p-[8px] rounded-full hover:bg-gray-100 cursor-pointer">
          <X size={20} className="text-gray-600" />
        </button>

        {/* heading and supporting text*/}
        <div className="flex flex-col gap-[8px] items-center text-center px-[10px]">
          <h2 className="font-semibold text-[22px]">Login or signup</h2>
          <p className="text-gray-400 text-sm">You'll get smarter responses and can upload files, images and more.</p>
        </div>

        {/* social / alternative buttons*/}
        <div className="flex flex-col gap-[10px]">
          <button
            type="button"
            onClick={onGoogle}
            className="w-full flex items-center justify-center gap-[10px] border border-gray-300 rounded-[28px] py-[12px] px-[20px] text-[15px] text-gray-600 hover:bg-gray-50 cursor-pointer">
            <img src={googleImg} alt="Google" className="w-[20px] h-[20px] object-contain" />
            Continue with Google
          </button>
          <button
            type="button"
            onClick={onApple}
            className="w-full flex items-center justify-center gap-[10px] border border-gray-300 rounded-[28px] py-[12px] px-[20px] text-[15px] text-gray-600 hover:bg-gray-50 cursor-pointer">
            <img src={appleImg} alt="Apple" className="w-[20px] h-[20px] object-contain" />
            Continue with Apple
          </button>
          <button
            type="button"
            onClick={onPhone}
            className="w-full flex items-center justify-center gap-[10px] border border-gray-300 rounded-[28px] py-[12px] px-[20px] text-[15px] text-gray-600 hover:bg-gray-50 cursor-pointer">
            <Phone size={20} />
            Continue with phone
          </button>
        </div>

        {/* OR divider*/}
        <div className="flex items-center gap-[12px]">
          <div className="flex-1 h-[1px] bg-gray-200"></div>
          <p className="text-xs text-gray-400">OR</p>
          <div className="flex-1 h-[1px] bg-gray-200"></div>
        </div>

        {/* email part*/}
        {/* 16px on phone so iphones don't zoom in when you tap the input*/}
        <div className="flex flex-col gap-[10px]">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="w-full border border-gray-300 rounded-[28px] py-[12px] px-[20px] outline-none text-[15px] max-md:text-[16px] text-gray-700 focus:border-gray-500"
          />
          <button
            type="button"
            onClick={handleContinue}
            disabled={!email.trim()}
            className="w-full bg-black text-white rounded-[28px] py-[12px] text-[15px] font-medium cursor-pointer hover:bg-gray-800 disabled:opacity-40 disabled:cursor-not-allowed">
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}

export default AuthModal
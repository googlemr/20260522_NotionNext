import { useGlobal } from '@/lib/global'
import { useId, useRef, useState } from 'react'

/**
 * 加密文章校验组件
 * @param {validPassword, unlockError} props
 * @returns
 */
export default function ArticleLock(props) {
  const { validPassword, unlockError } = props
  const { locale } = useGlobal()
  const inputId = useId()
  const passwordInputRef = useRef(null)
  const submittingRef = useRef(false)
  const [pending, setPending] = useState(false)
  const [rejected, setRejected] = useState(false)

  const submitPassword = async event => {
    event?.preventDefault()
    if (submittingRef.current) return
    const value = passwordInputRef.current?.value
    if (!value) {
      setRejected(true)
      return
    }
    submittingRef.current = true
    setPending(true)
    setRejected(false)
    try {
      const ok = await validPassword(value)
      if (!ok) {
        setRejected(true)
      }
    } catch {
      setRejected(true)
    } finally {
      submittingRef.current = false
      setPending(false)
    }
  }

  return (
    <div id='container' className='w-full flex justify-center items-center py-24 md:h-96'>
      <form
        onSubmit={event => {
          void submitPassword(event)
        }}
        className='text-center space-y-3 w-full max-w-md px-4'>
        <label htmlFor={inputId} className='block font-bold'>
          {locale.COMMON.ARTICLE_LOCK_TIPS}
        </label>
        <div className='flex'>
          <input
            id={inputId}
            type='password'
            autoComplete='current-password'
            disabled={pending}
            ref={passwordInputRef}
            className='outline-none flex-1 min-w-0 text-sm px-4 rounded-l transition focus:shadow-lg font-light leading-10 text-black dark:text-white dark:bg-gray-600 bg-gray-50 disabled:opacity-60'
          />
          <button
            type='submit'
            disabled={pending}
            className='flex items-center justify-center whitespace-nowrap cursor-pointer px-4 leading-10 rounded-r duration-300 bg-gray-300 dark:bg-gray-500 dark:text-white select-none disabled:opacity-60 disabled:cursor-not-allowed'>
            <i
              className={`duration-200 fas ${pending ? 'fa-spinner fa-spin' : 'fa-key'} dark:text-white`}
            />
            <span className='ml-1.5'>
              {pending ? '验证中...' : locale.COMMON.SUBMIT}
            </span>
          </button>
        </div>
        <div id='tips' className='min-h-[1.5rem]'>
          {rejected && !unlockError && (
            <div
              role='alert'
              className='text-red-500 animate__shakeX animate__animated'>
              {locale.COMMON.PASSWORD_ERROR}
            </div>
          )}
        </div>
      </form>
    </div>
  )
}

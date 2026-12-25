import { useEffect, useRef, useState } from 'react'
import { getIn, useFormikContext } from 'formik'
import { Button, DatePicker, OptionSelector, swiperScrollBar } from '@consus/react-ui'
import { setHours, setMinutes } from 'date-fns'

import { cx } from '../../utils/cx'
import {
  FormControlWrapper,
  type FormControlRenderProps,
} from '../form-control-wrapper/FormControlWrapper'
import { generateQuarters } from './formDateTimeInput.utils'
import { showFormErrors } from '../../utils/form.utils'
import { FormErrorMessage } from '../form-error-message/FormErrorMessage'

export interface FormDateTimeInputProps {
  name?: string
  timeName?: string
  label?: string
  timeOptions?: string[]
  className?: string
  fast?: boolean
}

type SetFieldValue = (field: string, value: unknown) => void

/*
 * El `min-width` apunta a `.react-datepicker-wrapper`, markup que renderiza
 * `react-datepicker` y no este componente: sin ancho mínimo el wrapper colapsa
 * al del texto y la fecha queda cortada. Por eso va como selector descendiente
 * y no como una utility sobre un elemento propio.
 */
const CONTAINER =
  'flex flex-row gap-1 max-mobile:flex-col [&_.react-datepicker-wrapper]:min-w-[113px]'

/** El botón de hora se ajusta al contenido para no estirarse a la altura del datepicker. */
const DATE_PICKER_CONTAINER = 'flex flex-row gap-1 [&_button]:h-fit [&_button]:w-fit'

const defaultTimeOptions: string[] = generateQuarters()

const ErrorMessage = ({ name, timeName }: { name: string; timeName?: string }) => {
  const { touched, errors, submitCount } = useFormikContext()
  if (showFormErrors(touched, errors, submitCount, name)) {
    return <FormErrorMessage>{String(getIn(errors, name) ?? '')}</FormErrorMessage>
  }
  if (timeName && showFormErrors(touched, errors, submitCount, timeName)) {
    return <FormErrorMessage>{String(getIn(errors, timeName) ?? '')}</FormErrorMessage>
  }
  return null
}

/** Apply an `HH:mm` string onto a base date, returning a new `Date`. */
const applyTime = (base: Date, time: string): Date => {
  const [hours, minutes] = time.split(':')
  return setHours(setMinutes(base, Number(minutes)), Number(hours))
}

export const FormDateTimeInput = ({
  name = 'date',
  timeName,
  timeOptions = defaultTimeOptions,
  label,
  className,
  fast,
}: FormDateTimeInputProps) => {
  const { values, setFieldValue } = useFormikContext<Record<string, unknown>>()
  const ref = useRef<HTMLDivElement>(null)
  const [innerTime, setInnerTime] = useState<string | null>(null)

  const setTime = (time: string, set: SetFieldValue) => {
    if (timeName) {
      set(timeName, time)
    } else {
      setInnerTime(time)
    }
  }

  const getTime = (source: Record<string, unknown>): string | null | undefined => {
    if (timeName) {
      return getIn(source, timeName) as string | null | undefined
    }
    return innerTime
  }

  const dateValue = getIn(values, name) as Date | undefined
  const currentTime = getTime(values)

  useEffect(() => {
    if (!dateValue) {
      return
    }
    const localeTime = dateValue.toLocaleTimeString()
    const [hour, minutes] = localeTime.split(':')
    setTime([hour, minutes].join(':').padStart(5, '0'), setFieldValue)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateValue])

  useEffect(() => {
    if (!currentTime) return
    const timeOptionsSelector = ref.current?.getElementsByClassName('time-options')[0]
    const buttonsElements = timeOptionsSelector?.getElementsByTagName('button')
    if (buttonsElements) {
      const [hourExpected, minutesExpected] = currentTime.split(':')
      const goalMinutes = Number(minutesExpected)
      const candidateButtons = [...buttonsElements].filter(
        (button) => button.innerText && button.innerText.split(':')[0] === hourExpected,
      )
      const closest = candidateButtons.reduce<HTMLButtonElement | null>((prevButton, currentButton) => {
        if (!prevButton) return currentButton
        const prevMinutes = Number(prevButton.innerText.split(':').pop())
        const currentMinutes = Number(currentButton.innerText.split(':').pop())
        return Math.abs(currentMinutes - goalMinutes) < Math.abs(prevMinutes - goalMinutes)
          ? currentButton
          : prevButton
      }, null)
      closest?.scrollIntoView()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTime])

  const handleChangeDate = (
    value: Date,
    source: Record<string, unknown>,
    set: SetFieldValue,
  ) => {
    let next = value ?? new Date()
    const time = getTime(source)
    if (time) {
      next = applyTime(next, time)
    }
    set(name, next)
  }

  const handleChangeTime = (time: string, source: Record<string, unknown>, set: SetFieldValue) => {
    setTime(time, set)
    const date = getIn(source, name) as Date | undefined
    if (!date || !time) return
    set(name, applyTime(date, time))
  }

  return (
    <FormControlWrapper
      name={name}
      label={label}
      className={className}
      fast={fast}
      errorMessage={<ErrorMessage name={name} timeName={timeName} />}
    >
      {({ form, field }: FormControlRenderProps) => (
        <div ref={ref} className={CONTAINER}>
          <div className={DATE_PICKER_CONTAINER}>
            <DatePicker
              selected={field.value as Date | null | undefined}
              dateFormat={'dd/MM/yyyy'}
              showTimeSelect={false}
              placeholderText={label}
              inline={false}
              onChange={(value: Date) => handleChangeDate(value, form.values, form.setFieldValue)}
              onBlur={() => form.setFieldTouched(field.name, true)}
            />
            {timeName && (
              <Button variant={'secondary'} intent={'neutral'} onClick={() => {}} type={'button'}>
                {getTime(form.values)}
              </Button>
            )}
          </div>
          <OptionSelector
            className={cx('time-options', swiperScrollBar())}
            options={timeOptions}
            selected={getTime(form.values) ?? undefined}
            onChange={(value) =>
              handleChangeTime((value as string) ?? '', form.values, form.setFieldValue)
            }
          />
        </div>
      )}
    </FormControlWrapper>
  )
}

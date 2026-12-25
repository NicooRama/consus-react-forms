import { useEffect, useRef, useState } from 'react'
import { setHours, setMinutes } from 'date-fns'
import { useFormContext, useFormState, useWatch, get } from 'react-hook-form'
import { swiperScrollBar, OptionSelector, Button, DatePicker } from '@consus/react-ui'

import { cx } from '../../utils/cx'
import {
  HookFormControlWrapper,
  type HookFormRenderProps,
} from '../hook-form-control-wrapper/HookFormControlWrapper'
import { FormErrorMessage } from '../form-error-message/FormErrorMessage'

export interface HookFormDateTimeInputProps {
  name?: string
  timeName?: string
  label?: string
  timeOptions?: string[]
}

/** Inlined from the legacy `formDateTimeInput.utils`: every quarter-hour of the day. */
const generateQuarters = (): string[] => {
  const times: string[] = []
  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < 60; j = j + 15) {
      times.push(`${i.toString().padStart(2, '0')}:${j.toString().padStart(2, '0')}`)
    }
  }
  return times
}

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

const DateTimeErrorMessage = ({ name, timeName }: { name: string; timeName?: string }) => {
  const { control } = useFormContext()
  const { errors, touchedFields, submitCount } = useFormState({ control })
  const showFor = (fieldName: string) =>
    (!!get(touchedFields, fieldName) || submitCount > 0) && !!get(errors, fieldName)
  if (showFor(name)) {
    return <FormErrorMessage>{String(get(errors, name)?.message ?? '')}</FormErrorMessage>
  }
  if (timeName && showFor(timeName)) {
    return <FormErrorMessage>{String(get(errors, timeName)?.message ?? '')}</FormErrorMessage>
  }
  return null
}

export const HookFormDateTimeInput = ({
  name = 'date',
  timeName,
  timeOptions = generateQuarters(),
  label,
}: HookFormDateTimeInputProps) => {
  const { control, setValue, getValues } = useFormContext()
  const dateValue = useWatch({ control, name })
  const watchedTime = useWatch({ control, name: timeName ?? '__noop_time__' })

  const ref = useRef<HTMLDivElement>(null)
  const [innerTime, setInnerTime] = useState<string | null>(null)

  const getTime = (): string | null => (timeName ? (watchedTime as string | null) : innerTime)

  const setTime = (time: string) => {
    if (timeName) {
      setValue(timeName, time, { shouldDirty: true, shouldTouch: true })
    } else {
      setInnerTime(time)
    }
  }

  useEffect(() => {
    const date = dateValue as Date | null | undefined
    if (!date) return
    const localeTime = date.toLocaleTimeString()
    const [hour, minutes] = localeTime.split(':')
    setTime([hour, minutes].join(':').padStart(5, '0'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateValue])

  useEffect(() => {
    const time = getTime()
    if (!time) return
    const timeOptionsSelector = ref.current?.getElementsByClassName('time-options')[0]
    const buttonsElements = timeOptionsSelector?.getElementsByTagName('button')
    if (buttonsElements) {
      const [hourExpected] = time.split(':')
      const goalMinutes = Number(time.split(':')[1])
      const candidateButtons = Array.from(buttonsElements).filter(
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
  }, [getTime()])

  const applyTime = (base: Date, time: string): Date => {
    const [hours, minutes] = time.split(':')
    return setMinutes(setHours(base, Number(hours)), Number(minutes))
  }

  const handleChangeDate = (value: Date) => {
    const baseDate = value ?? new Date()
    const time = getTime()
    const nextDate = time ? applyTime(baseDate, time) : baseDate
    setValue(name, nextDate, { shouldDirty: true, shouldTouch: true })
  }

  const handleChangeTime = (time: string) => {
    setTime(time)
    const date = getValues(name) as Date | null | undefined
    if (!date || !time) return
    setValue(name, applyTime(date, time), { shouldDirty: true, shouldTouch: true })
  }

  return (
    <HookFormControlWrapper name={name} label={label}>
      {({ form, field }: HookFormRenderProps) => (
        <>
          <div ref={ref} className={CONTAINER}>
            <div className={DATE_PICKER_CONTAINER}>
              <DatePicker
                selected={field.value as Date | null}
                dateFormat="dd/MM/yyyy"
                showTimeSelect={false}
                placeholderText={label}
                inline={false}
                onChange={(value: Date) => handleChangeDate(value)}
                onBlur={() => form.setFieldTouched(field.name, true)}
              />
              {timeName && (
                <Button variant="secondary" intent="neutral" onClick={() => {}} type="button">
                  {getTime()}
                </Button>
              )}
            </div>
            <OptionSelector
              className={cx('time-options', swiperScrollBar())}
              options={timeOptions}
              selected={getTime()}
              onChange={(value) => handleChangeTime(value as string)}
            />
          </div>
          <DateTimeErrorMessage name={name} timeName={timeName} />
        </>
      )}
    </HookFormControlWrapper>
  )
}

// Match the timezone configured on the MMWX controller.
export const PROBE_TIME_ZONE = 'Asia/Shanghai'

const clockOptions = { timeZone: PROBE_TIME_ZONE, hourCycle: 'h23', hour: '2-digit', minute: '2-digit' } as const
const clock = new Intl.DateTimeFormat('zh-CN', clockOptions)
const fullClock = new Intl.DateTimeFormat('zh-CN', { ...clockOptions, second: '2-digit' })
const day = new Intl.DateTimeFormat('sv-SE', { timeZone: PROBE_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' })

export function probeClock(value: number | Date, seconds = false): string {
  return (seconds ? fullClock : clock).format(value)
}

export function probeDay(value: number | Date): string {
  return day.format(value)
}

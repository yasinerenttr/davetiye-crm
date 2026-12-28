export const formatDateTR = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('tr-TR')
}

export const normalizeNumericInput = (value) => {
  if (value === '' || value == null) return ''
  return String(value).replace(/[^\d.,]/g, '')
}

export const parseTurkishNumber = (value) => {
  if (typeof value === 'number') return Number.isFinite(value) ? value : 0
  if (value == null) return 0

  const raw = String(value).trim().replace(/[^\d.,-]/g, '')
  if (!raw) return 0

  const hasDot = raw.includes('.')
  const hasComma = raw.includes(',')

  if (hasDot && hasComma) {
    if (raw.lastIndexOf(',') > raw.lastIndexOf('.')) {
      return parseFloat(raw.replace(/\./g, '').replace(',', '.')) || 0
    }
    return parseFloat(raw.replace(/,/g, '')) || 0
  }

  if (hasDot) {
    const parts = raw.split('.')
    if (parts.length > 2) {
      return parseFloat(raw.replace(/\./g, '')) || 0
    }
    const [intPart, fracPart] = parts
    if (/^-?[1-9]\d*$/.test(intPart) && /^\d{3}$/.test(fracPart)) {
      return parseFloat(intPart + fracPart) || 0
    }
    return parseFloat(raw) || 0
  }

  if (hasComma) {
    const parts = raw.split(',')
    if (parts.length > 2) {
      return parseFloat(raw.replace(/,/g, '')) || 0
    }
    const [intPart, fracPart] = parts
    if (/^-?[1-9]\d*$/.test(intPart) && /^\d{3}$/.test(fracPart)) {
      return parseFloat(intPart + fracPart) || 0
    }
    return parseFloat(raw.replace(',', '.')) || 0
  }

  return parseFloat(raw) || 0
}

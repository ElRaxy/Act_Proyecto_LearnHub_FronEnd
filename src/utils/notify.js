const hasSwal = () => typeof window !== 'undefined' && typeof window.Swal !== 'undefined'

const defaultOptions = {
  confirmButtonColor: '#2563eb',
}

export const notifySuccess = async (
  text,
  title = 'Operación completada'
) => {
  if (hasSwal()) {
    await window.Swal.fire({
      icon: 'success',
      title,
      text,
      ...defaultOptions,
    })
    return
  }
  window.alert(text)
}

export const notifyError = async (text, title = 'Error') => {
  if (hasSwal()) {
    await window.Swal.fire({
      icon: 'error',
      title,
      text,
      ...defaultOptions,
    })
    return
  }
  window.alert(text)
}

export const notifyInfo = async (text, title = 'Información') => {
  if (hasSwal()) {
    await window.Swal.fire({
      icon: 'info',
      title,
      text,
      ...defaultOptions,
    })
    return
  }
  window.alert(text)
}

export const confirmAction = async ({
  title = '¿Estás seguro?',
  text = '',
  confirmButtonText = 'Sí, continuar',
  cancelButtonText = 'Cancelar',
} = {}) => {
  if (hasSwal()) {
    const result = await window.Swal.fire({
      icon: 'question',
      title,
      text,
      showCancelButton: true,
      confirmButtonText,
      cancelButtonText,
      confirmButtonColor: '#2563eb',
      cancelButtonColor: '#94a3b8',
      reverseButtons: true,
    })
    return result.isConfirmed
  }

  return window.confirm(text || title)
}

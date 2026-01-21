// Utility function to set admin token
export const setAdminToken = (token: string) => {
  // Set in localStorage
  localStorage.setItem('adminToken', token)
  
  // Set in cookies for middleware access
  document.cookie = `adminToken=${token}; path=/; max-age=${7 * 24 * 60 * 60}` // 7 days
}

// Utility function to remove admin token
export const removeAdminToken = () => {
  localStorage.removeItem('adminToken')
  document.cookie = 'adminToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
}
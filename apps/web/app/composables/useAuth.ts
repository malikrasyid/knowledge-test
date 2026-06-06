export const useAuth = () => {
  const { $api } = useNuxtApp()

  const token =
    useCookie<string | null>(
      'access_token',
    )

  const user = useState<any | null>(
    'auth-user',
    () => null,
  )

  const isAuthenticated = computed(
    () => !!token.value,
  )

  async function login(
    username: string,
    password: string,
  ) {
    const response =
      await $api.post(
        '/auth/login',
        {
          username,
          password,
        },
      )

    token.value =
      response.data.accessToken

    await fetchUser()

    return response.data
  }

  async function fetchUser() {
    if (!token.value) {
      return null
    }

    try {
      const response =
        await $api.get('/auth/me')

      user.value =
        response.data

      return response.data
    } catch {
      clearAuth()

      return null
    }
  }

  function clearAuth() {
    token.value = null
    user.value = null
  }

  async function logout() {
    clearAuth()

    await navigateTo('/login')
  }

  return {
    user,
    token,
    isAuthenticated,

    login,
    logout,
    fetchUser,
    clearAuth,
  }
}
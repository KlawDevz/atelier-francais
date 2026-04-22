import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // refresh session if expired - required for Server Components
  // https://supabase.com/docs/guides/auth/server-side/nextjs
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const isAuthRoute = request.nextUrl.pathname.startsWith('/login')
  const isProtected = 
    request.nextUrl.pathname.startsWith('/adult') || 
    request.nextUrl.pathname.startsWith('/kids') || 
    request.nextUrl.pathname.startsWith('/parent') ||
    request.nextUrl.pathname === '/hub'

  if (!user && isProtected) {
    // no user, potentially respond by redirecting the user to the login page
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  // Verification de la whitelist pour les emails
  if (user && user.email) {
    const allowedEmails = process.env.ALLOWED_EMAILS?.split(',') || []
    if (!allowedEmails.includes(user.email)) {
      await supabase.auth.signOut()
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      url.searchParams.set('error', 'unauthorized')
      return NextResponse.redirect(url)
    }
  }

  // Routing basique selon l'utilisateur
  if (user && isAuthRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/hub'
    return NextResponse.redirect(url)
  }

  // Protection stricte de l'espace parent
  if (user && user.email !== 'james@example.com' && request.nextUrl.pathname.startsWith('/parent')) {
     const url = request.nextUrl.clone()
     url.pathname = '/hub'
     return NextResponse.redirect(url)
  }
  
  // Protection de l'espace adulte
  if (user && user.email !== 'james@example.com' && request.nextUrl.pathname.startsWith('/adult')) {
     const url = request.nextUrl.clone()
     url.pathname = '/kids'
     return NextResponse.redirect(url)
  }

  return supabaseResponse
}
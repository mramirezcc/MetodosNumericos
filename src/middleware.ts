import { defineMiddleware } from 'astro:middleware';
import { getSupabaseClient } from './lib/supabase';

/**
 * Middleware de servidor:
 * Protege todas las rutas bajo /admin verificando sesión real y role === 'admin'
 * en la tabla public.profiles de Supabase.
 *
 * Nota: la ruta /admin tampoco aparece enlazada en la interfaz de estudiantes.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  if (!pathname.startsWith('/admin')) {
    return next();
  }

  const accessToken = context.cookies.get('sb-access-token')?.value;
  const supabase = getSupabaseClient(accessToken);

  if (!supabase || !accessToken) {
    return context.redirect('/login?next=/admin');
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser(accessToken);

  if (userError || !user) {
    return context.redirect('/login?next=/admin');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profileError || profile?.role !== 'admin') {
    return context.redirect('/');
  }

  return next();
});

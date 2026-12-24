'use server';

import { redirect } from 'next/navigation';
import { configured, serverClient } from '../../lib/supabase';

// Runs on the server only. The reset token and the Supabase key never touch the browser's JavaScript.
export async function resetPassword(formData) {
  const tokenHash = String(formData.get('token_hash') || '');
  const password = String(formData.get('password') || '');
  const back = (msg) => redirect(`/reset?token_hash=${encodeURIComponent(tokenHash)}&error=${encodeURIComponent(msg)}`);

  if (!configured || !tokenHash) return back('This reset link is not valid. Request a new one in the app.');
  if (password.length < 8) return back('Password needs at least 8 characters.');

  const client = serverClient();
  const { error } = await client.auth.verifyOtp({ token_hash: tokenHash, type: 'recovery' });
  if (error) return back('This reset link expired or was already used. Request a new one in the app.');

  const { error: updateError } = await client.auth.updateUser({ password });
  if (updateError) return back(updateError.message);

  redirect('/reset/done');
}

'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@workos-inc/authkit-nextjs/components';

export function AuthNotification() {
  const { user } = useAuth();
  const [hasNotified, setHasNotified] = useState(false);

  useEffect(() => {
    if (user && !hasNotified) {
      // Usuario se acaba de autenticar, enviar notificación
      fetch('/api/notify-contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })
        .then(response => response.json())
        .then(data => {
          if (data.sent && data.sent > 0) {
            console.log(`Notificación enviada a ${data.sent} contactos`);
            setHasNotified(true);
          }
        })
        .catch(error => {
          console.error('Error enviando notificación:', error);
        });
    }
  }, [user, hasNotified]);

  return null; // Este componente no renderiza nada
}

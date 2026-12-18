-- Datos de prueba para la tabla leads. NO se ejecuta automáticamente.
-- Aplicar:  docker compose exec -T db psql -U automatiza -d automatiza360 < db/seed.sql
-- Es repetible: borra primero SOLO las filas de prueba (email @seed.test) y las vuelve a crear.

DELETE FROM leads WHERE email LIKE '%@seed.test';

INSERT INTO leads (name, email, message, score, subscribed, created_at) VALUES
  -- Scores distintos (para filtros y ordenación)
  ('Laura Martínez',  'laura@seed.test',   'Quiero automatizar el seguimiento de leads por WhatsApp.', 'caliente', TRUE,  NOW() - INTERVAL '1 hour'),
  ('Javier Ruiz',     'javier@seed.test',  'Tengo una consultora y pierdo mucho tiempo agendando.',     'templado', FALSE, NOW() - INTERVAL '1 day'),
  ('Carolina Soto',   'carolina@seed.test','Solo estoy mirando opciones.',                              'frio',     FALSE, NOW() - INTERVAL '3 days'),

  -- Sin mensaje (campo opcional = NULL) y sin score todavía
  ('Pedro Gómez',     'pedro@seed.test',   NULL,                                                         NULL,       FALSE, NOW() - INTERVAL '2 hours'),

  -- Suscrito vs no suscrito
  ('Ana Suscrita',    'ana@seed.test',     'Me interesan las novedades.',                                NULL,       TRUE,  NOW() - INTERVAL '5 days'),

  -- Caracteres especiales y tildes
  ('José Núñez Peña', 'jose.nunez@seed.test', 'Quiero información sobre "automatización" & CRM. ¿Cuánto cuesta?', 'templado', FALSE, NOW() - INTERVAL '6 days'),

  -- Texto que parece ataque: debe guardarse como texto, nunca ejecutarse (útil para tests de seguridad)
  ('Robert''); DROP TABLE leads;--', 'inject@seed.test', '<script>alert(1)</script>', NULL, FALSE, NOW() - INTERVAL '7 days'),

  -- Límites de longitud
  ('Al',              'min@seed.test',     NULL,                                                         NULL,       FALSE, NOW() - INTERVAL '8 days'),   -- nombre de 2 caracteres (mínimo)
  (repeat('A', 100),  'maxname@seed.test', NULL,                                                        NULL,       FALSE, NOW() - INTERVAL '9 days'),   -- nombre de 100 caracteres (máximo)
  ('Mensaje Largo',   'maxmsg@seed.test',  repeat('x', 1000),                                           NULL,       FALSE, NOW() - INTERVAL '10 days'),  -- mensaje de 1000 caracteres (máximo)

  -- Mismo email dos veces (la tabla lo permite hoy; sirve para decidir si debe ser único)
  ('Duplicado Uno',   'duplicado@seed.test', 'Primera solicitud.',                                       NULL,       FALSE, NOW() - INTERVAL '11 days'),
  ('Duplicado Dos',   'duplicado@seed.test', 'Segunda solicitud, mismo email.',                          NULL,       FALSE, NOW() - INTERVAL '12 days');

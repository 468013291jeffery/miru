# CHAPTER 1｜Un esposo al que nunca has visto
⟦GOAL|Decidir cómo afrontar la asignación anómala y las pistas de la memoria⟧
⟦DONE|flag|eden_01_fact|Conocer la información clave|Narrador: Hay nueve cartas cuidadosamente conservadas, todas dirigidas a ti.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir a Cassian una explicación del pasado; Conservar la información y aplazar el registro; Rechazar el contacto y pedir una revisión independiente; u otra alternativa igualmente viable.|Expresar tu intención|Cassian: No me debes los recuerdos que perdiste. Solo quiero que esta vez decidas por ti misma.⟧

# SCENE｜Salón de emparejamiento de la Torre Central EDEN
⟦BG|bg_c01s01|Salón de emparejamiento de la Torre Central EDEN, 09:00; Presentes: Cassian, encargado del registro; Una enorme pantalla anuncia una coincidencia: 99,8 % de compatibilidad.⟧
⟦TIME|09:00⟧
Narrador: Una enorme pantalla anuncia una coincidencia: 99,8 % de compatibilidad.
Encargado: Felicidades, inspector Cassian. Es su primer encuentro oficial.
Cassian: ¿El primero? Retire los lirios, por favor. Ella es alérgica.
Encargado: Señor, eso no consta en su historial médico.
Cassian: Pues añádalo. Y no la apresure a firmar.
⟦FREE⟧

# SCENE｜Sala privada de espera de la Torre Central
⟦BG|bg_c01s02|Sala privada de espera de la Torre Central, 11:00; Presentes: Cassian; Cassian deja una solicitud de apelación en la mesa y cierra la caja del anillo.⟧
⟦TIME|11:00⟧
Narrador: Cassian deja una solicitud de apelación en la mesa y cierra la caja del anillo.
Cassian: Puedes aplazar el registro. Ya preparé los documentos.
Narrador: Llega un mensaje de Riven a tu terminal personal: No confíes en los archivos. Ya hicieron que lo olvidaras antes.
Narrador: Cassian ve que se ilumina la pantalla, pero no pide verla.
Cassian: Si prefieres resolver eso en privado, puedo salir.
⟦FREE⟧

# SCENE｜Sala de reuniones independiente
⟦BG|bg_c01s03|Sala de reuniones independiente, 14:00; Presentes: Cassian; Hay nueve cartas cuidadosamente conservadas, todas dirigidas a ti.⟧
⟦TIME|14:00⟧
Narrador: Hay nueve cartas cuidadosamente conservadas, todas dirigidas a ti.
Cassian: Si vuelves a olvidarme, permíteme conocerte de nuevo. Así empieza cada carta.
Narrador: Las primeras ocho tienen fechas separadas por meses. La novena está fechada mañana.
Cassian: No me debes los recuerdos que perdiste. Solo quiero que esta vez decidas por ti misma.
⟦SET|eden_01_fact⟧
# CHOICE｜Decidir cómo afrontar la asignación anómala y las pistas de la memoria
#### A｜Pedir a Cassian una explicación del pasado
Narrador: Se abre el acceso a los registros verificables de asignación y a su testimonio personal.
⟦OPT|A|set:eden_01_a⟧
#### B｜Conservar la información y aplazar el registro
Narrador: La apelación sigue disponible; no se formaliza ningún matrimonio.
⟦OPT|B|set:eden_01_b⟧
#### C｜Rechazar el contacto y pedir una revisión independiente
Narrador: Se asigna un representante neutral; la ciudad permanece abierta a la exploración.
⟦OPT|C|set:eden_01_c⟧
#·
Narrador: La novena carta contiene una notificación de tratamiento de memoria que entra en vigor mañana.

# CHAPTER 2｜Nueve cartas sin enviar
⟦GOAL|Elegir cómo verificar las cartas y el historial de tratamiento⟧
⟦DONE|flag|eden_02_fact|Conocer la información clave|Narrador: Cassian deja una llave en la mesa, sin condicionar tu alojamiento.⟧
⟦DONE|say|Expresar una de estas intenciones: Comparar las cartas con registros disponibles; Buscar una opinión independiente en el instituto; Dejar las cartas sin leer por ahora; u otra alternativa igualmente viable.|Expresar tu intención|Cassian: Puedo ayudarte a apelar, pero no tomar una decisión médica por ti.⟧

# SCENE｜Oficina neutral de apelaciones
⟦BG|bg_c02s01|Oficina neutral de apelaciones, 10:00; Presentes: Cassian, representante neutral; Una lista con las fechas de nueve cartas descansa junto a una solicitud oficial.⟧
⟦TIME|10:00⟧
⟦IF|eden_01_a⟧
Narrador: El acuerdo anterior sigue vigente: Se abre el acceso a los registros verificables de asignación y a su testimonio personal.
⟦/IF⟧
⟦IF|eden_01_b⟧
Narrador: El acuerdo anterior sigue vigente: La apelación sigue disponible; no se formaliza ningún matrimonio.
⟦/IF⟧
⟦IF|eden_01_c⟧
Narrador: El acuerdo anterior sigue vigente: Se asigna un representante neutral; la ciudad permanece abierta a la exploración.
⟦/IF⟧
Narrador: Una lista con las fechas de nueve cartas descansa junto a una solicitud oficial.
Representante: Puedes verificar tus registros. No tienes que demostrarle nada a tu pareja.
Cassian: Escribí lo que recuerdo. No significa que conozca toda la historia.
Narrador: La novena notificación figura como pendiente de ejecución.
⟦FREE⟧

# SCENE｜Mostrador de archivos de la Torre Central
⟦BG|bg_c02s02|Mostrador de archivos de la Torre Central, 13:00; Presentes: Archivista; El archivista enumera los registros disponibles después de verificar tu identidad.⟧
⟦TIME|13:00⟧
Narrador: El archivista enumera los registros disponibles después de verificar tu identidad.
Archivista: Los primeros ocho tratamientos sí ocurrieron. Distintos departamentos conservan sus detalles.
Narrador: Cada fecha coincide con una de las cartas.
Archivista: Puedes detener la consulta cuando quieras.
⟦FREE⟧

# SCENE｜Sala común de la residencia independiente
⟦BG|bg_c02s03|Sala común de la residencia independiente, 19:00; Presentes: Cassian; Cassian deja una llave en la mesa, sin condicionar tu alojamiento.⟧
⟦TIME|19:00⟧
Narrador: Cassian deja una llave en la mesa, sin condicionar tu alojamiento.
Cassian: Pase lo que pase con el registro, puedes decidir dónde vivir.
Narrador: La novena notificación está fechada mañana y no incluye confirmación del paciente.
Cassian: Puedo ayudarte a apelar, pero no tomar una decisión médica por ti.
⟦SET|eden_02_fact⟧
# CHOICE｜Elegir cómo verificar las cartas y el historial de tratamiento
#### A｜Comparar las cartas con registros disponibles
Narrador: El encargado facilita fechas y vías legales de consulta.
⟦OPT|A|set:eden_02_a⟧
#### B｜Buscar una opinión independiente en el instituto
Narrador: Se abre una solicitud de acceso al historial médico.
⟦OPT|B|set:eden_02_b⟧
#### C｜Dejar las cartas sin leer por ahora
Narrador: Se devuelven o resguardan las cartas; no se presupone tratamiento.
⟦OPT|C|set:eden_02_c⟧
#·
Narrador: Las fechas de ocho tratamientos coinciden con las cartas; la novena notificación sigue en revisión.

# CHAPTER 3｜Las flores prohibidas
⟦GOAL|Decidir qué hacer con un símbolo antiguo del amor libre⟧
⟦DONE|flag|eden_03_fact|Conocer la información clave|Narrador: Las paredes muestran fotografías antiguas de bodas y festivales, algunas con descripciones revisadas.⟧
⟦DONE|say|Expresar una de estas intenciones: Conservar las flores y preguntar por su historia; Dejarlas en la florería; No participar en la exploración; u otra alternativa igualmente viable.|Expresar tu intención|Archivista: ¿Quieres conocer la historia o prefieres quedarte con la tarjeta?⟧

# SCENE｜Florería de Ciudad Central
⟦BG|bg_c03s01|Florería de Ciudad Central, 10:00; Presentes: Florista, Aiden; Tras el cristal hay un ramo de flores rojas, que no son lirios, sin número de emparejamiento.⟧
⟦TIME|10:00⟧
⟦IF|eden_02_a⟧
Narrador: El acuerdo anterior sigue vigente: El encargado facilita fechas y vías legales de consulta.
⟦/IF⟧
⟦IF|eden_02_b⟧
Narrador: El acuerdo anterior sigue vigente: Se abre una solicitud de acceso al historial médico.
⟦/IF⟧
⟦IF|eden_02_c⟧
Narrador: El acuerdo anterior sigue vigente: Se devuelven o resguardan las cartas; no se presupone tratamiento.
⟦/IF⟧
Narrador: Tras el cristal hay un ramo de flores rojas, que no son lirios, sin número de emparejamiento.
Florista: Antes la gente regalaba estas flores a las personas que elegía amar.
Aiden: No tienen nada de mágico. Simplemente le gustaban a alguien.
Narrador: La terminal de pago exige una revisión cultural adicional.
⟦FREE⟧

# SCENE｜Esquina de la florería
⟦BG|bg_c03s02|Esquina de la florería, 12:00; Presentes: Aiden; Aiden coloca junto al ramo una tarjeta con información histórica pública.⟧
⟦TIME|12:00⟧
Narrador: Aiden coloca junto al ramo una tarjeta con información histórica pública.
Aiden: No te metas en problemas por unas flores. Si quieres saber la historia, pasa por el bar.
Narrador: El ramo carece de certificación de EDEN; no contiene nada peligroso.
Aiden: No hace falta amar a nadie para que te guste una flor.
⟦FREE⟧

# SCENE｜Exposición cultural pública
⟦BG|bg_c03s03|Exposición cultural pública, 16:00; Presentes: Archivista cultural; Las paredes muestran fotografías antiguas de bodas y festivales, algunas con descripciones revisadas.⟧
⟦TIME|16:00⟧
Narrador: Las paredes muestran fotografías antiguas de bodas y festivales, algunas con descripciones revisadas.
Archivista: Puedes consultar la historia cultural. Los registros privados requieren otra autorización.
Narrador: Una vieja etiqueta conserva la dirección del Bar de Medianoche.
Archivista: ¿Quieres conocer la historia o prefieres quedarte con la tarjeta?
⟦SET|eden_03_fact⟧
# CHOICE｜Decidir qué hacer con un símbolo antiguo del amor libre
#### A｜Conservar las flores y preguntar por su historia
Narrador: Se habilita el acceso a su procedencia y a registros culturales públicos.
⟦OPT|A|set:eden_03_a⟧
#### B｜Dejarlas en la florería
Narrador: El ramo no entra en tu vivienda.
⟦OPT|B|set:eden_03_b⟧
#### C｜No participar en la exploración
Narrador: Siguen disponibles otros lugares y personajes.
⟦OPT|C|set:eden_03_c⟧
#·
Narrador: Una etiqueta antigua del ramo lleva la dirección del Bar de Medianoche.

# CHAPTER 4｜El asiento vacío del Bar de Medianoche
⟦GOAL|Descubrir las pistas del pasado que conserva Aiden⟧
⟦DONE|flag|eden_04_fact|Conocer la información clave|Narrador: Aiden anota los datos del evento original.⟧
⟦DONE|say|Expresar una de estas intenciones: Examinar recuerdos públicos vinculados contigo; Mantener el trato de cliente habitual; Marcharte y conservar la dirección; u otra alternativa igualmente viable.|Expresar tu intención|Aiden: Puedes salvar al mundo mañana. Tómate la noche libre.⟧

# SCENE｜Bar de Medianoche
⟦BG|bg_c04s01|Bar de Medianoche, 18:00; Presentes: Aiden, clientes; El asiento junto a la ventana no tiene etiqueta de emparejamiento. Su posavasos lleva una flor roja.⟧
⟦TIME|18:00⟧
⟦IF|eden_03_a⟧
Narrador: El acuerdo anterior sigue vigente: Se habilita el acceso a su procedencia y a registros culturales públicos.
⟦/IF⟧
⟦IF|eden_03_b⟧
Narrador: El acuerdo anterior sigue vigente: El ramo no entra en tu vivienda.
⟦/IF⟧
⟦IF|eden_03_c⟧
Narrador: El acuerdo anterior sigue vigente: Siguen disponibles otros lugares y personajes.
⟦/IF⟧
Narrador: El asiento junto a la ventana no tiene etiqueta de emparejamiento. Su posavasos lleva una flor roja.
Aiden: Hace siete años alguien me pidió que guardara ese sitio. Dijo que volvería algún día.
Narrador: Deja sobre la barra una antigua tarjeta de socio conservada con autorización.
Aiden: No tienes que recordar este lugar. La silla no se ofende.
⟦FREE⟧

# SCENE｜Muro de fotografías del bar
⟦BG|bg_c04s02|Muro de fotografías del bar, 19:00; Presentes: Aiden; El muro conserva fotos de actividades culturales públicas de hace años.⟧
⟦TIME|19:00⟧
Narrador: El muro conserva fotos de actividades culturales públicas de hace años.
Aiden: Recuerdo que preguntaste si en esta ciudad una persona podía ser ella misma.
Aiden: Solo sé lo que vi. No sé adónde fuiste después.
Narrador: El perfil de Riven aparece en una esquina de la fotografía.
⟦FREE⟧

# SCENE｜Mesa junto a la ventana
⟦BG|bg_c04s03|Mesa junto a la ventana, 20:00; Presentes: Aiden; Aiden anota los datos del evento original.⟧
⟦TIME|20:00⟧
Narrador: Aiden anota los datos del evento original.
Aiden: Puedes comprobarlos o usar este sitio solo para venir por algo caliente.
Narrador: Empieza a llover. Nadie en el bar pregunta por tu compatibilidad.
Aiden: Puedes salvar al mundo mañana. Tómate la noche libre.
⟦SET|eden_04_fact⟧
# CHOICE｜Descubrir las pistas del pasado que conserva Aiden
#### A｜Examinar recuerdos públicos vinculados contigo
Narrador: Aiden proporciona la procedencia verificable de los objetos.
⟦OPT|A|set:eden_04_a⟧
#### B｜Mantener el trato de cliente habitual
Narrador: El bar pasa a ser un lugar cotidiano de convivencia.
⟦OPT|B|set:eden_04_b⟧
#### C｜Marcharte y conservar la dirección
Narrador: La exploración posterior sigue disponible.
⟦OPT|C|set:eden_04_c⟧
#·
Narrador: En una foto descolorida de un acto público aparecen tú y Riven al fondo.

# CHAPTER 5｜La fotografía de la resistencia
⟦GOAL|Decidir si contactar a Riven y comprobar tu pasado⟧
⟦DONE|flag|eden_05_fact|Conocer la información clave|Narrador: El archivista verifica el origen y la fecha de la fotografía.⟧
⟦DONE|say|Expresar una de estas intenciones: Escuchar a Riven y verificar la foto; Mantenerte neutral y recibir solo las pruebas; Rechazar la incorporación o el contacto posterior; u otra alternativa igualmente viable.|Expresar tu intención|Riven: Es lo único de tu identidad que puedo confirmar. Lo demás tendrás que preguntarlo en el instituto.⟧

# SCENE｜Centro comunitario del Distrito Libre
⟦BG|bg_c05s01|Centro comunitario del Distrito Libre, 10:00; Presentes: Riven, voluntario; Riven extiende la foto de una reunión pública sin pedirte que reconozcas a nadie.⟧
⟦TIME|10:00⟧
⟦IF|eden_04_a⟧
Narrador: El acuerdo anterior sigue vigente: Aiden proporciona la procedencia verificable de los objetos.
⟦/IF⟧
⟦IF|eden_04_b⟧
Narrador: El acuerdo anterior sigue vigente: El bar pasa a ser un lugar cotidiano de convivencia.
⟦/IF⟧
⟦IF|eden_04_c⟧
Narrador: El acuerdo anterior sigue vigente: La exploración posterior sigue disponible.
⟦/IF⟧
Narrador: Riven extiende la foto de una reunión pública sin pedirte que reconozcas a nadie.
Riven: Recuerdo que nos ayudaste a entender los problemas del sistema.
Voluntario: Algunos miembros tienen otra opinión de tu pasado.
Riven: No tienes que elegir un bando. Empieza con tus propias pruebas.
⟦FREE⟧

# SCENE｜Sala de exposiciones comunitaria
⟦BG|bg_c05s02|Sala de exposiciones comunitaria, 13:00; Presentes: Riven; Las paredes muestran distintas propuestas de reforma de las leyes sobre el amor.⟧
⟦TIME|13:00⟧
Narrador: Las paredes muestran distintas propuestas de reforma de las leyes sobre el amor.
Riven: No todos estamos de acuerdo en cómo hacerlo.
Narrador: Saca un registro de un acto público que conservó.
Riven: Aunque me hayas prometido algo entonces, no tienes que cumplirlo hoy.
⟦FREE⟧

# SCENE｜Sala pública de lectura
⟦BG|bg_c05s03|Sala pública de lectura, 17:00; Presentes: Riven, archivista; El archivista verifica el origen y la fecha de la fotografía.⟧
⟦TIME|17:00⟧
Narrador: El archivista verifica el origen y la fecha de la fotografía.
Archivista: Coincide con la lista del evento, pero no demuestra una relación romántica.
Narrador: Junto a tu nombre figura Enlace técnico de la Torre Blanca.
Riven: Es lo único de tu identidad que puedo confirmar. Lo demás tendrás que preguntarlo en el instituto.
⟦SET|eden_05_fact⟧
# CHOICE｜Decidir si contactar a Riven y comprobar tu pasado
#### A｜Escuchar a Riven y verificar la foto
Narrador: Se obtienen pistas públicas sobre el acto y sus participantes.
⟦OPT|A|set:eden_05_a⟧
#### B｜Mantenerte neutral y recibir solo las pruebas
Narrador: La organización no obtiene compromisos de tu parte.
⟦OPT|B|set:eden_05_b⟧
#### C｜Rechazar la incorporación o el contacto posterior
Narrador: Conservas la vía de investigación independiente.
⟦OPT|C|set:eden_05_c⟧
#·
Narrador: Junto a la foto, una lista te identifica como enlace técnico de la Torre Blanca.

# CHAPTER 6｜Las disculpas del científico
⟦GOAL|Decidir cómo tratar la responsabilidad de Lucien y los datos médicos⟧
⟦DONE|flag|eden_06_fact|Conocer la información clave|Narrador: El representante muestra los registros de consentimiento verificados.⟧
⟦DONE|say|Expresar una de estas intenciones: Solicitar una revisión médica independiente; Escuchar la explicación de Lucien; Terminar el contacto personal; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: El documento queda registrado como prueba en disputa y se suspende el siguiente tratamiento no autorizado.⟧

# SCENE｜Recepción del Instituto Torre Blanca
⟦BG|bg_c06s01|Recepción del Instituto Torre Blanca, 09:00; Presentes: Lucien, representante médico; Lucien sostiene una autorización de acceso al historial; sus dedos se detienen en la firma.⟧
⟦TIME|09:00⟧
⟦IF|eden_05_a⟧
Narrador: El acuerdo anterior sigue vigente: Se obtienen pistas públicas sobre el acto y sus participantes.
⟦/IF⟧
⟦IF|eden_05_b⟧
Narrador: El acuerdo anterior sigue vigente: La organización no obtiene compromisos de tu parte.
⟦/IF⟧
⟦IF|eden_05_c⟧
Narrador: El acuerdo anterior sigue vigente: Conservas la vía de investigación independiente.
⟦/IF⟧
Narrador: Lucien sostiene una autorización de acceso al historial; sus dedos se detienen en la firma.
Lucien: No tienes que aceptar un tratamiento para acceder a tus propios registros.
Representante médico: Los datos clínicos y de investigación se revisan con permisos separados.
Narrador: El nombre de Lucien aparece en dos historiales de tratamiento.
⟦FREE⟧

# SCENE｜Sala de reuniones del Instituto
⟦BG|bg_c06s02|Sala de reuniones del Instituto, 13:00; Presentes: Lucien; Lucien explica la tecnología sin usar tecnicismos innecesarios.⟧
⟦TIME|13:00⟧
Narrador: Lucien explica la tecnología sin usar tecnicismos innecesarios.
Lucien: Puede alterar parte de la memoria emocional. No puede reescribir una vida entera con precisión.
Lucien: Participé en la investigación. No puedo culpar al algoritmo por mi responsabilidad.
Narrador: Separa sus registros de las decisiones que tomaron otros.
⟦FREE⟧

# SCENE｜Oficina del representante médico
⟦BG|bg_c06s03|Oficina del representante médico, 17:00; Presentes: Representante médico, Lucien; El representante muestra los registros de consentimiento verificados.⟧
⟦TIME|17:00⟧
Narrador: El representante muestra los registros de consentimiento verificados.
Representante médico: Este documento dice que la paciente se opuso, pero el tratamiento se aprobó de todos modos.
Lucien: Debí hacer más.
Narrador: El documento queda registrado como prueba en disputa y se suspende el siguiente tratamiento no autorizado.
⟦SET|eden_06_fact⟧
# CHOICE｜Decidir cómo tratar la responsabilidad de Lucien y los datos médicos
#### A｜Solicitar una revisión médica independiente
Narrador: Un representante neutral verifica los registros.
⟦OPT|A|set:eden_06_a⟧
#### B｜Escuchar la explicación de Lucien
Narrador: Puede contar los hechos de su participación sin presuponer tu perdón.
⟦OPT|B|set:eden_06_b⟧
#### C｜Terminar el contacto personal
Narrador: Se conserva tu derecho a acceder a tus propios registros.
⟦OPT|C|set:eden_06_c⟧
#·
Narrador: Un historial de tratamiento señala que la paciente había expresado su oposición.

# CHAPTER 7｜Alguna vez fuiste su enemiga
⟦GOAL|Evaluar las pruebas de tu participación en el diseño de EDEN⟧
⟦DONE|flag|eden_07_fact|Conocer la información clave|Narrador: El boceto original está protegido por una cubierta transparente.⟧
⟦DONE|say|Expresar una de estas intenciones: Verificar tu historial de investigación y políticas; Consultar a los distintos bandos sin tomar partido; Pausar la investigación; u otra alternativa igualmente viable.|Expresar tu intención|Archivista: Podemos rastrear las modificaciones, no reconstruir todos tus pensamientos a partir de una firma.⟧

# SCENE｜Exposición histórica de la Torre Blanca
⟦BG|bg_c07s01|Exposición histórica de la Torre Blanca, 10:00; Presentes: Lucien, archivista; La exposición muestra el proyecto original de EDEN. Algunos nombres de la foto del equipo están ocultos.⟧
⟦TIME|10:00⟧
⟦IF|eden_06_a⟧
Narrador: El acuerdo anterior sigue vigente: Un representante neutral verifica los registros.
⟦/IF⟧
⟦IF|eden_06_b⟧
Narrador: El acuerdo anterior sigue vigente: Puede contar los hechos de su participación sin presuponer tu perdón.
⟦/IF⟧
⟦IF|eden_06_c⟧
Narrador: El acuerdo anterior sigue vigente: Se conserva tu derecho a acceder a tus propios registros.
⟦/IF⟧
Narrador: La exposición muestra el proyecto original de EDEN. Algunos nombres de la foto del equipo están ocultos.
Lucien: El objetivo inicial era reducir conflictos, no prohibir la libertad de elección.
Archivista: Estos registros laborales demuestran tu participación en el proyecto.
Narrador: Tu firma aparece en una esquina de un diseño inicial.
⟦FREE⟧

# SCENE｜Centro comunitario del Distrito Libre
⟦BG|bg_c07s02|Centro comunitario del Distrito Libre, 14:00; Presentes: Riven, voluntario; El voluntario deja en la mesa críticas públicas de los primeros años de EDEN.⟧
⟦TIME|14:00⟧
Narrador: El voluntario deja en la mesa críticas públicas de los primeros años de EDEN.
Voluntario: Algunos creen que todos los desarrolladores deberían responder por el sistema.
Riven: La responsabilidad depende de lo que hizo cada persona, no de su antiguo puesto.
Narrador: Una declaración registra tu oposición anterior, aunque falta verificar su origen completo.
⟦FREE⟧

# SCENE｜Archivo público
⟦BG|bg_c07s03|Archivo público, 18:00; Presentes: Archivista; El boceto original está protegido por una cubierta transparente.⟧
⟦TIME|18:00⟧
Narrador: El boceto original está protegido por una cubierta transparente.
Archivista: Dice que nunca debe realizarse tratamiento de memoria sin consentimiento libre.
Narrador: Ese principio desaparece de la versión oficial.
Archivista: Podemos rastrear las modificaciones, no reconstruir todos tus pensamientos a partir de una firma.
⟦SET|eden_07_fact⟧
# CHOICE｜Evaluar las pruebas de tu participación en el diseño de EDEN
#### A｜Verificar tu historial de investigación y políticas
Narrador: Se habilitan registros de diseño comprobables.
⟦OPT|A|set:eden_07_a⟧
#### B｜Consultar a los distintos bandos sin tomar partido
Narrador: Se conservan los testimonios por separado.
⟦OPT|B|set:eden_07_b⟧
#### C｜Pausar la investigación
Narrador: La vida cotidiana y los demás eventos siguen disponibles.
⟦OPT|C|set:eden_07_c⟧
#·
Narrador: En un boceto temprano, tu letra acompaña una regla contra los tratamientos forzados.

# CHAPTER 8｜El expediente disciplinario del inspector
⟦GOAL|Decidir cómo interpretar las decisiones pasadas de Cassian⟧
⟦DONE|flag|eden_08_fact|Conocer la información clave|Narrador: Cassian cuelga la chaqueta del uniforme y deja té sin aditivos sobre la mesa.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir una revisión de su historial oficial; Dejar que relate sus propias experiencias; Mantener distancia de su pasado personal; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Deja en blanco la hora del próximo encuentro.⟧

# SCENE｜Sala de reuniones de la Agencia de Supervisión Emocional
⟦BG|bg_c08s01|Sala de reuniones de la Agencia de Supervisión Emocional, 09:00; Presentes: Cassian, inspector; Una orden de suspensión aparece entre los expedientes de consulta autorizada.⟧
⟦TIME|09:00⟧
⟦IF|eden_07_a⟧
Narrador: El acuerdo anterior sigue vigente: Se habilitan registros de diseño comprobables.
⟦/IF⟧
⟦IF|eden_07_b⟧
Narrador: El acuerdo anterior sigue vigente: Se conservan los testimonios por separado.
⟦/IF⟧
⟦IF|eden_07_c⟧
Narrador: El acuerdo anterior sigue vigente: La vida cotidiana y los demás eventos siguen disponibles.
⟦/IF⟧
Narrador: Una orden de suspensión aparece entre los expedientes de consulta autorizada.
Inspector: Se negó a ejecutar un traslado para tratamiento que sus superiores consideraban legal.
Cassian: La paciente no había aceptado. No podía garantizar que lograría impedirlo.
Narrador: La fecha de suspensión coincide con una de las cartas.
⟦FREE⟧

# SCENE｜Zona de apelaciones de la Agencia
⟦BG|bg_c08s02|Zona de apelaciones de la Agencia, 13:00; Presentes: Cassian, representante neutral; El representante separa la sanción del resultado de la apelación posterior.⟧
⟦TIME|13:00⟧
Narrador: El representante separa la sanción del resultado de la apelación posterior.
Cassian: También obedecí órdenes legales que hicieron daño. No puedo mostrarte solo la vez que me resistí.
Representante: Puedes revisar los documentos relacionados directamente con tu caso.
Narrador: Un número de expediente oculto se vincula con el octavo tratamiento.
⟦FREE⟧

# SCENE｜Patio común de la residencia
⟦BG|bg_c08s03|Patio común de la residencia, 19:00; Presentes: Cassian; Cassian cuelga la chaqueta del uniforme y deja té sin aditivos sobre la mesa.⟧
⟦TIME|19:00⟧
Narrador: Cassian cuelga la chaqueta del uniforme y deja té sin aditivos sobre la mesa.
Cassian: Antes ponía el orden por encima de los sentimientos de las personas.
Cassian: No voy a pedirte que creas que cambié por completo. Puedes verlo con el tiempo.
Narrador: Deja en blanco la hora del próximo encuentro.
⟦SET|eden_08_fact⟧
# CHOICE｜Decidir cómo interpretar las decisiones pasadas de Cassian
#### A｜Pedir una revisión de su historial oficial
Narrador: Se habilitan los registros accesibles de suspensión y apelación.
⟦OPT|A|set:eden_08_a⟧
#### B｜Dejar que relate sus propias experiencias
Narrador: Se registran por separado el testimonio y los hechos verificados.
⟦OPT|B|set:eden_08_b⟧
#### C｜Mantener distancia de su pasado personal
Narrador: Cassian respeta la decisión y no interfiere con la investigación.
⟦OPT|C|set:eden_08_c⟧
#·
Narrador: Lo suspendieron por intentar detener un tratamiento no autorizado.

# CHAPTER 9｜Una cita sin algoritmo
⟦GOAL|Elegir la convivencia libre o el tiempo a solas⟧
⟦DONE|flag|eden_09_fact|Conocer la información clave|Narrador: El archivista muestra copias de solicitudes de matrimonio presentadas voluntariamente.⟧
⟦DONE|say|Expresar una de estas intenciones: Invitar a una cita a quien también lo desee; Asistir a un acto cultural con amistades; Explorar o descansar a solas; u otra alternativa igualmente viable.|Expresar tu intención|Archivista: Puedes volver mañana si quieres seguir explorando.⟧

# SCENE｜Terraza del Bar de Medianoche
⟦BG|bg_c09s01|Terraza del Bar de Medianoche, 17:00; Presentes: Aiden, Oliver, músico comunitario; Un músico toca una canción de otra época. No hay control de compatibilidad para entrar.⟧
⟦TIME|17:00⟧
⟦IF|eden_08_a⟧
Narrador: El acuerdo anterior sigue vigente: Se habilitan los registros accesibles de suspensión y apelación.
⟦/IF⟧
⟦IF|eden_08_b⟧
Narrador: El acuerdo anterior sigue vigente: Se registran por separado el testimonio y los hechos verificados.
⟦/IF⟧
⟦IF|eden_08_c⟧
Narrador: El acuerdo anterior sigue vigente: Cassian respeta la decisión y no interfiere con la investigación.
⟦/IF⟧
Narrador: Un músico toca una canción de otra época. No hay control de compatibilidad para entrar.
Aiden: Hoy también puedes elegir no salir con nadie. Eso es libertad.
Músico: Más tarde habrá baile. Se suma quien quiera.
Narrador: Un cartel de un antiguo festival cuelga de la pared.
⟦FREE⟧

# SCENE｜Jardín público de las afueras
⟦BG|bg_c09s02|Jardín público de las afueras, 18:30; Presentes: Aiden, Riven; Riven guarda el aviso de reunión mientras la gente pasea por el jardín.⟧
⟦TIME|18:30⟧
Narrador: Riven guarda el aviso de reunión mientras la gente pasea por el jardín.
Riven: A veces la libertad no necesita un discurso. Solo elegir con quién caminar.
Aiden: O caminar a solas. Las dos cosas están bien.
Narrador: Un sendero lleva de la banca a la exposición pública.
⟦FREE⟧

# SCENE｜Exposición de Cultura Libre
⟦BG|bg_c09s03|Exposición de Cultura Libre, 20:00; Presentes: Archivista cultural; El archivista muestra copias de solicitudes de matrimonio presentadas voluntariamente.⟧
⟦TIME|20:00⟧
Narrador: El archivista muestra copias de solicitudes de matrimonio presentadas voluntariamente.
Archivista: No todos fueron necesariamente felices. Pero el sistema no eligió por ellos.
Narrador: Una página describe el antiguo procedimiento de apelación.
Archivista: Puedes volver mañana si quieres seguir explorando.
⟦SET|eden_09_fact⟧
# CHOICE｜Elegir la convivencia libre o el tiempo a solas
#### A｜Invitar a una cita a quien también lo desee
Narrador: Se genera una actividad privada sin confirmar matrimonio automáticamente.
⟦OPT|A|set:eden_09_a⟧
#### B｜Asistir a un acto cultural con amistades
Narrador: Se produce convivencia normal sin presuponer romance.
⟦OPT|B|set:eden_09_b⟧
#### C｜Explorar o descansar a solas
Narrador: Continúan los demás eventos de la ciudad.
⟦OPT|C|set:eden_09_c⟧
#·
Narrador: Un registro antiguo contiene solicitudes de matrimonio voluntario.

# CHAPTER 10｜Otra versión del pasado
⟦GOAL|Elegir cómo verificar testimonios contradictorios⟧
⟦DONE|flag|eden_10_fact|Conocer la información clave|Narrador: Una declaración liberada con tu permiso aparece en la terminal.⟧
⟦DONE|say|Expresar una de estas intenciones: Priorizar los documentos originales; Preguntar a cada parte por separado; Reservarte el juicio; u otra alternativa igualmente viable.|Expresar tu intención|Archivista: Puedes conservarla. No te exige repetir hoy la decisión que tomaste entonces.⟧

# SCENE｜Archivo público
⟦BG|bg_c10s01|Archivo público, 10:00; Presentes: Archivista, Lucien; Dos registros del mismo hecho presentan conclusiones contradictorias.⟧
⟦TIME|10:00⟧
⟦IF|eden_09_a⟧
Narrador: El acuerdo anterior sigue vigente: Se genera una actividad privada sin confirmar matrimonio automáticamente.
⟦/IF⟧
⟦IF|eden_09_b⟧
Narrador: El acuerdo anterior sigue vigente: Se produce convivencia normal sin presuponer romance.
⟦/IF⟧
⟦IF|eden_09_c⟧
Narrador: El acuerdo anterior sigue vigente: Continúan los demás eventos de la ciudad.
⟦/IF⟧
Narrador: Dos registros del mismo hecho presentan conclusiones contradictorias.
Archivista: El resumen oficial y la grabación original tienen fechas distintas.
Lucien: Solo puedo confirmar la parte que presencié.
Narrador: El índice incluye una declaración de la paciente aún sin autorización de publicación.
⟦FREE⟧

# SCENE｜Sala neutral de reuniones
⟦BG|bg_c10s02|Sala neutral de reuniones, 14:00; Presentes: Cassian, Riven, representante neutral; Los dos hombres se sientan frente a frente. El representante fija los límites de sus testimonios.⟧
⟦TIME|14:00⟧
Narrador: Los dos hombres se sientan frente a frente. El representante fija los límites de sus testimonios.
Cassian: Recuerdo que alguien intentó enviarla al instituto ese día.
Riven: Recuerdo que pidió someter la información a revisión pública.
Representante: Ambas cosas podrían ser ciertas. También podrían faltar detalles.
⟦FREE⟧

# SCENE｜Sala de lectura del archivo
⟦BG|bg_c10s03|Sala de lectura del archivo, 17:00; Presentes: Archivista; Una declaración liberada con tu permiso aparece en la terminal.⟧
⟦TIME|17:00⟧
Narrador: Una declaración liberada con tu permiso aparece en la terminal.
Declaración: Nadie debería invocar el amor, el orden o la felicidad para quitarle a otro sus decisiones.
Narrador: La fecha de la grabación es anterior al octavo tratamiento.
Archivista: Puedes conservarla. No te exige repetir hoy la decisión que tomaste entonces.
⟦SET|eden_10_fact⟧
# CHOICE｜Elegir cómo verificar testimonios contradictorios
#### A｜Priorizar los documentos originales
Narrador: Se establece una cronología independiente y sus fuentes.
⟦OPT|A|set:eden_10_a⟧
#### B｜Preguntar a cada parte por separado
Narrador: Se conservan las distintas versiones sin inventar recuerdos.
⟦OPT|B|set:eden_10_b⟧
#### C｜Reservarte el juicio
Narrador: Ninguna relación personal cambia automáticamente.
⟦OPT|C|set:eden_10_c⟧
#·
Narrador: Una grabación original muestra que te opusiste a la intervención forzada antes del tratamiento.

# CHAPTER 11｜La creadora de EDEN
⟦GOAL|Decidir cómo afrontar tu participación en el proyecto original⟧
⟦DONE|flag|eden_11_fact|Conocer la información clave|Narrador: La historia de las políticas autorizadas aparece página por página.⟧
⟦DONE|say|Expresar una de estas intenciones: Solicitar la publicación de las modificaciones originales; Aclarar primero la responsabilidad con un asesor independiente; Dejar la investigación y volver a tu vida; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: El departamento de la novena notificación coincide con la lista de cambios.⟧

# SCENE｜Recepción de archivos originales de la Torre Blanca
⟦BG|bg_c11s01|Recepción de archivos originales de la Torre Blanca, 10:00; Presentes: Lucien, archivista; El archivista muestra los primeros equipos y versiones de EDEN.⟧
⟦TIME|10:00⟧
⟦IF|eden_10_a⟧
Narrador: El acuerdo anterior sigue vigente: Se establece una cronología independiente y sus fuentes.
⟦/IF⟧
⟦IF|eden_10_b⟧
Narrador: El acuerdo anterior sigue vigente: Se conservan las distintas versiones sin inventar recuerdos.
⟦/IF⟧
⟦IF|eden_10_c⟧
Narrador: El acuerdo anterior sigue vigente: Ninguna relación personal cambia automáticamente.
⟦/IF⟧
Narrador: El archivista muestra los primeros equipos y versiones de EDEN.
Lucien: Fuiste una de las primeras diseñadoras, no la única creadora del sistema.
Archivista: El diseño original conservaba la apelación voluntaria y la libertad de elección.
Narrador: Versiones posteriores pusieron la estabilidad por encima de la voluntad individual.
⟦FREE⟧

# SCENE｜Oficina de revisión independiente
⟦BG|bg_c11s02|Oficina de revisión independiente, 14:00; Presentes: Representante neutral, Lucien; El representante separa responsabilidades técnicas y decisiones políticas.⟧
⟦TIME|14:00⟧
Narrador: El representante separa responsabilidades técnicas y decisiones políticas.
Representante: Un puesto anterior no te hace responsable de todas las políticas posteriores.
Lucien: Yo elegí quedarme. Esa responsabilidad es mía, no tuya.
Narrador: La lista de modificaciones señala al comité central de políticas.
⟦FREE⟧

# SCENE｜Sala de información pública de la Torre Central
⟦BG|bg_c11s03|Sala de información pública de la Torre Central, 18:00; Presentes: Archivista, Cassian; La historia de las políticas autorizadas aparece página por página.⟧
⟦TIME|18:00⟧
Narrador: La historia de las políticas autorizadas aparece página por página.
Archivista: El procedimiento de aprobación de tratamientos está bajo revisión formal.
Cassian: Puedo testificar, pero no decidiré si tus datos personales se publican.
Narrador: El departamento de la novena notificación coincide con la lista de cambios.
⟦SET|eden_11_fact⟧
# CHOICE｜Decidir cómo afrontar tu participación en el proyecto original
#### A｜Solicitar la publicación de las modificaciones originales
Narrador: Se recopilan las versiones que pueden publicarse legalmente.
⟦OPT|A|set:eden_11_a⟧
#### B｜Aclarar primero la responsabilidad con un asesor independiente
Narrador: Se preservan las pruebas sin publicarlas.
⟦OPT|B|set:eden_11_b⟧
#### C｜Dejar la investigación y volver a tu vida
Narrador: La investigación pública puede continuar por separado.
⟦OPT|C|set:eden_11_c⟧
#·
Narrador: La lista de cambios identifica al departamento que aprobó el noveno tratamiento.

# CHAPTER 12｜La novena despedida
⟦GOAL|Decidir qué hacer ante la novena intervención programada⟧
⟦DONE|flag|eden_12_fact|Conocer la información clave|Narrador: Cassian coloca la novena carta junto a las otras ocho.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir formalmente la cancelación del tratamiento no autorizado; Solicitar aplazamiento y revisión independiente; Retirarte y rechazar el tratamiento; u otra alternativa igualmente viable.|Expresar tu intención|Cassian: No tienes que recuperar ningún recuerdo por mí.⟧

# SCENE｜Centro de apelaciones médicas
⟦BG|bg_c12s01|Centro de apelaciones médicas, 09:00; Presentes: Representante médico, Cassian; La novena notificación figura como pendiente; el consentimiento de la paciente sigue vacío.⟧
⟦TIME|09:00⟧
⟦IF|eden_11_a⟧
Narrador: El acuerdo anterior sigue vigente: Se recopilan las versiones que pueden publicarse legalmente.
⟦/IF⟧
⟦IF|eden_11_b⟧
Narrador: El acuerdo anterior sigue vigente: Se preservan las pruebas sin publicarlas.
⟦/IF⟧
⟦IF|eden_11_c⟧
Narrador: El acuerdo anterior sigue vigente: La investigación pública puede continuar por separado.
⟦/IF⟧
Narrador: La novena notificación figura como pendiente; el consentimiento de la paciente sigue vacío.
Representante médico: No hay pruebas suficientes de consentimiento. No lo ejecutaremos.
Cassian: No pude detenerlos la vez anterior. Esta vez apoyaré tu decisión.
Narrador: El representante registra la apelación y el tratamiento por separado.
⟦FREE⟧

# SCENE｜Sala neutral de audiencias
⟦BG|bg_c12s02|Sala neutral de audiencias, 13:00; Presentes: Representante neutral, Lucien; Lucien presenta documentos de investigación y del octavo tratamiento.⟧
⟦TIME|13:00⟧
Narrador: Lucien presenta documentos de investigación y del octavo tratamiento.
Lucien: Sin una necesidad médica creíble, no pueden disfrazar esto de tratamiento.
Representante: Puedes negarte, apelar o buscar otra opinión profesional.
Narrador: La novena notificación queda suspendida hasta su revisión.
⟦FREE⟧

# SCENE｜Sala común de la residencia
⟦BG|bg_c12s03|Sala común de la residencia, 19:00; Presentes: Cassian; Cassian coloca la novena carta junto a las otras ocho.⟧
⟦TIME|19:00⟧
Narrador: Cassian coloca la novena carta junto a las otras ocho.
Cassian: La escribí porque sabía que mañana podrían pedirte que olvidaras otra vez.
Narrador: La acompaña una solicitud de acceso al antiguo diseño del sistema.
Cassian: No tienes que recuperar ningún recuerdo por mí.
⟦SET|eden_12_fact⟧
# CHOICE｜Decidir qué hacer ante la novena intervención programada
#### A｜Pedir formalmente la cancelación del tratamiento no autorizado
Narrador: Representantes médicos y jurídicos neutrales tramitan la cancelación.
⟦OPT|A|set:eden_12_a⟧
#### B｜Solicitar aplazamiento y revisión independiente
Narrador: No se ejecuta hasta contar con consentimiento válido o resolución formal.
⟦OPT|B|set:eden_12_b⟧
#### C｜Retirarte y rechazar el tratamiento
Narrador: Conservas tu autonomía y las vías de apelación.
⟦OPT|C|set:eden_12_c⟧
#·
Narrador: El expediente del departamento muestra que alguien pretende obtener tus permisos del antiguo diseño.

# CHAPTER 13｜La resistencia también miente
⟦GOAL|Decidir si participar en la disputa por los permisos de Corazones Libres⟧
⟦DONE|flag|eden_13_fact|Conocer la información clave|Narrador: Los avisos de emparejamiento cambian a una alerta de interrupción del servicio.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir un debate abierto y supervisión independiente; Compartir solo pruebas públicas no sensibles; Rechazar la participación; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Por primera vez se abre un vacío en la autoridad del sistema.⟧

# SCENE｜Sala pública de Corazones Libres
⟦BG|bg_c13s01|Sala pública de Corazones Libres, 10:00; Presentes: Riven, reformistas, radicales; En la mesa aparece una propuesta para obtener permisos del diseño original de EDEN.⟧
⟦TIME|10:00⟧
⟦IF|eden_12_a⟧
Narrador: El acuerdo anterior sigue vigente: Representantes médicos y jurídicos neutrales tramitan la cancelación.
⟦/IF⟧
⟦IF|eden_12_b⟧
Narrador: El acuerdo anterior sigue vigente: No se ejecuta hasta contar con consentimiento válido o resolución formal.
⟦/IF⟧
⟦IF|eden_12_c⟧
Narrador: El acuerdo anterior sigue vigente: Conservas tu autonomía y las vías de apelación.
⟦/IF⟧
Narrador: En la mesa aparece una propuesta para obtener permisos del diseño original de EDEN.
Radical: Tiene una oportunidad de cambiar todo el sistema. ¿Por qué no usarla?
Riven: Porque sustituir las decisiones de todos por el poder de una persona es justo lo que combatimos.
Narrador: Se registran las posturas sin transferir permisos.
⟦FREE⟧

# SCENE｜Cafetería de las afueras
⟦BG|bg_c13s02|Cafetería de las afueras, 14:00; Presentes: Riven; Riven deja sobre la mesa la versión pública de la propuesta.⟧
⟦TIME|14:00⟧
Narrador: Riven deja sobre la mesa la versión pública de la propuesta.
Riven: Hay quien quiere controlar en nombre de la libertad. No te pediré que confíes en ellos.
Riven: Aunque nunca te unas a nosotros, tu libertad sigue importando.
Narrador: Conserva la lista confidencial de miembros dentro de la organización.
⟦FREE⟧

# SCENE｜Estación de transporte público
⟦BG|bg_c13s03|Estación de transporte público, 18:00; Presentes: Aiden, ciudadano; Los avisos de emparejamiento cambian a una alerta de interrupción del servicio.⟧
⟦TIME|18:00⟧
Narrador: Los avisos de emparejamiento cambian a una alerta de interrupción del servicio.
Ciudadano: Hoy recibí dos resultados completamente contradictorios.
Aiden: No te apresures a creer en ninguno. Dicen que abrirán apelaciones manuales.
Narrador: Por primera vez se abre un vacío en la autoridad del sistema.
⟦SET|eden_13_fact⟧
# CHOICE｜Decidir si participar en la disputa por los permisos de Corazones Libres
#### A｜Pedir un debate abierto y supervisión independiente
Narrador: Los miembros pueden participar voluntariamente en la revisión.
⟦OPT|A|set:eden_13_a⟧
#### B｜Compartir solo pruebas públicas no sensibles
Narrador: La organización no obtiene datos privados ni permisos.
⟦OPT|B|set:eden_13_b⟧
#### C｜Rechazar la participación
Narrador: Siguen abiertas la vida y la investigación independientes.
⟦OPT|C|set:eden_13_c⟧
#·
Narrador: La Torre Central anuncia una interrupción general del emparejamiento.

# CHAPTER 14｜Cuando falla todo el sistema
⟦GOAL|Decidir cómo responder a la interrupción temporal⟧
⟦DONE|flag|eden_14_fact|Conocer la información clave|Narrador: El instituto presenta un informe de riesgos y registros históricos.⟧
⟦DONE|say|Expresar una de estas intenciones: Participar en reformas públicas y supervisión; Ayudar a la comunidad a sostener su vida diaria; Centrarte en tu vida privada o salir de la disputa; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Se abre el registro voluntario provisional; la reforma definitiva sigue pendiente.⟧

# SCENE｜Plaza pública de la Torre Central
⟦BG|bg_c14s01|Plaza pública de la Torre Central, 10:00; Presentes: Cassian, representante gubernamental, ciudadanos; Se suspende la visualización de compatibilidad; hay filas en las ventanillas de apelación.⟧
⟦TIME|10:00⟧
⟦IF|eden_13_a⟧
Narrador: El acuerdo anterior sigue vigente: Los miembros pueden participar voluntariamente en la revisión.
⟦/IF⟧
⟦IF|eden_13_b⟧
Narrador: El acuerdo anterior sigue vigente: La organización no obtiene datos privados ni permisos.
⟦/IF⟧
⟦IF|eden_13_c⟧
Narrador: El acuerdo anterior sigue vigente: Siguen abiertas la vida y la investigación independientes.
⟦/IF⟧
Narrador: Se suspende la visualización de compatibilidad; hay filas en las ventanillas de apelación.
Representante gubernamental: No se impondrán nuevas asignaciones durante la interrupción.
Cassian: Primero protejan la autonomía de los ciudadanos. Después resuelvan el sistema.
Narrador: Algunos celebran; otros temen perder el orden que conocen.
⟦FREE⟧

# SCENE｜Puesto comunitario de ayuda
⟦BG|bg_c14s02|Puesto comunitario de ayuda, 14:00; Presentes: Aiden, Riven, voluntarios; Se ofrecen alimentos, orientación y datos sobre alojamiento temporal.⟧
⟦TIME|14:00⟧
Narrador: Se ofrecen alimentos, orientación y datos sobre alojamiento temporal.
Aiden: La libertad no es solo elegir a alguien. También es contar con ayuda cuando todo se complica.
Riven: Quiero una reforma pública, no otro grupo que decida por todos.
Narrador: Los vecinos solicitan lo que necesitan sin declarar afiliación política.
⟦FREE⟧

# SCENE｜Sala de audiencia pública
⟦BG|bg_c14s03|Sala de audiencia pública, 18:00; Presentes: Lucien, representante neutral, Cassian; El instituto presenta un informe de riesgos y registros históricos.⟧
⟦TIME|18:00⟧
Narrador: El instituto presenta un informe de riesgos y registros históricos.
Lucien: El sistema puede sugerir. No debería convertir sus sugerencias en órdenes.
Representante: Aceptar, apelar o rechazar debe ser decisión de cada ciudadano adulto.
Narrador: Se abre el registro voluntario provisional; la reforma definitiva sigue pendiente.
⟦SET|eden_14_fact⟧
# CHOICE｜Decidir cómo responder a la interrupción temporal
#### A｜Participar en reformas públicas y supervisión
Narrador: Se habilitan apelaciones voluntarias y eventos de reforma.
⟦OPT|A|set:eden_14_a⟧
#### B｜Ayudar a la comunidad a sostener su vida diaria
Narrador: Se habilitan eventos de ayuda mutua y convivencia.
⟦OPT|B|set:eden_14_b⟧
#### C｜Centrarte en tu vida privada o salir de la disputa
Narrador: No se exige participación política.
⟦OPT|C|set:eden_14_c⟧
#·
Narrador: Los ciudadanos reciben la opción de decidir si solicitan otro registro de emparejamiento.

# CHAPTER 15｜Esta vez, recuérdate a ti misma
⟦GOAL|Elegir tu vida futura y el rumbo de la exploración⟧
⟦DONE|flag|eden_15_fact|Conocer la información clave|Narrador: Cassian deja un sobre en blanco en la banca, sin escribir ningún nombre.⟧
⟦DONE|say|Expresar una de estas intenciones: Quedarte para trabajar o participar en reformas; Priorizar tu vida privada o salir de la ciudad; Seguir explorando sin una decisión final; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Las luces de la ciudad siguen brillando. Todas tus decisiones reales permanecen en tu historia.⟧

# SCENE｜Plaza pública de la Torre Central
⟦BG|bg_c15s01|Plaza pública de la Torre Central, 10:00; Presentes: Representante neutral, ciudadanos; El nuevo tablero enumera servicios voluntarios sin asignar el futuro a nadie.⟧
⟦TIME|10:00⟧
⟦IF|eden_14_a⟧
Narrador: El acuerdo anterior sigue vigente: Se habilitan apelaciones voluntarias y eventos de reforma.
⟦/IF⟧
⟦IF|eden_14_b⟧
Narrador: El acuerdo anterior sigue vigente: Se habilitan eventos de ayuda mutua y convivencia.
⟦/IF⟧
⟦IF|eden_14_c⟧
Narrador: El acuerdo anterior sigue vigente: No se exige participación política.
⟦/IF⟧
Narrador: El nuevo tablero enumera servicios voluntarios sin asignar el futuro a nadie.
Representante: Las pruebas y resultados anteriores siguen vigentes.
Narrador: Cada ciudadano elige su camino. La reforma continúa.
Representante: También puedes dedicarte a vivir tu propia vida.
⟦FREE⟧

# SCENE｜Bar de Medianoche
⟦BG|bg_c15s02|Bar de Medianoche, 17:00; Presentes: Aiden, Riven, Lucien; Aiden limpia la barra. Riven deja un aviso de debate público y Lucien trae un resumen de investigación.⟧
⟦TIME|17:00⟧
Narrador: Aiden limpia la barra. Riven deja un aviso de debate público y Lucien trae un resumen de investigación.
Aiden: Hoy podemos no hablar de nada de eso.
Riven: Si quieres participar, te cuento cómo van las cosas.
Lucien: Si ya no quieres investigar el pasado, lo respetaré.
⟦FREE⟧

# SCENE｜Jardín común de la residencia
⟦BG|bg_c15s03|Jardín común de la residencia, 21:00; Presentes: Cassian; Cassian deja un sobre en blanco en la banca, sin escribir ningún nombre.⟧
⟦TIME|21:00⟧
Narrador: Cassian deja un sobre en blanco en la banca, sin escribir ningún nombre.
Cassian: Antes escribía cartas con la esperanza de que me recordaras.
Cassian: Esta vez puede quedarse en blanco. Escribe lo que quieras. O nada.
Narrador: Las luces de la ciudad siguen brillando. Todas tus decisiones reales permanecen en tu historia.
⟦SET|eden_15_fact⟧
# CHOICE｜Elegir tu vida futura y el rumbo de la exploración
#### A｜Quedarte para trabajar o participar en reformas
Narrador: Se habilitan eventos laborales, comunitarios y públicos.
⟦OPT|A|set:eden_15_a⟧
#### B｜Priorizar tu vida privada o salir de la ciudad
Narrador: Se habilitan convivencia libre, viajes y compañía cotidiana.
⟦OPT|B|set:eden_15_b⟧
#### C｜Seguir explorando sin una decisión final
Narrador: Se conservan las pruebas, los vínculos y los asuntos pendientes.
⟦OPT|C|set:eden_15_c⟧
#·
Narrador: El décimo sobre está en blanco. Esta vez nadie escribe tu futuro por ti.

# CHAPTER 1｜Un esposo al que nunca has visto
⟦ORIENT|bg⟧
⟦SET|native_v2⟧
⟦SET|authored~miru_romance_v33⟧
⟦CHAR|你|f||f2|Player⟧
⟦CHAR|Cassian|m|33|m2|Cassian⟧
⟦CHAR|Riven|m|29|m2|Riven⟧
⟦CHAR|Lucien|m|31|m2|Lucien⟧
⟦CHAR|Aiden|m|27|m2|Aiden⟧
⟦SET|cast_all⟧
⟦GOAL|Decidir cómo afrontar la asignación anómala y las pistas de la memoria⟧
⟦DONE|flag|eden_01_fact|Conocer la información clave|Narrador: Hay nueve cartas cuidadosamente conservadas, todas dirigidas a ti.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir a Cassian una explicación del pasado; Conservar la información y aplazar el registro; Rechazar el contacto y pedir una revisión independiente; u otra alternativa igualmente viable.|Expresar tu intención|Cassian: No me debes los recuerdos que perdiste. Solo quiero que esta vez decidas por ti misma.⟧

# SCENE｜Salón de emparejamiento de la Torre Central EDEN
⟦BG|bg_c01s01|Sal%C3%B3n%20de%20emparejamiento%20de%20la%20Torre%20Central%20EDEN⟧
⟦TIME|09%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Una enorme pantalla anuncia una coincidencia: 99,8 % de compatibilidad.
Encargado：Felicidades, inspector Cassian. Es su primer encuentro oficial.
Cassian：¿El primero? Retire los lirios, por favor. Ella es alérgica.
Encargado：Señor, eso no consta en su historial médico.
Cassian：Pues añádalo. Y no la apresure a firmar.
⟦FREE⟧

# SCENE｜Sala privada de espera de la Torre Central
⟦BG|bg_c01s02|Sala%20privada%20de%20espera%20de%20la%20Torre%20Central⟧
⟦TIME|11%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Cassian deja una solicitud de apelación en la mesa y cierra la caja del anillo.
Cassian：Puedes aplazar el registro. Ya preparé los documentos.
旁白：Llega un mensaje de Riven a tu terminal personal: No confíes en los archivos. Ya hicieron que lo olvidaras antes.
旁白：Cassian ve que se ilumina la pantalla, pero no pide verla.
Cassian：Si prefieres resolver eso en privado, puedo salir.
⟦FREE⟧

# SCENE｜Sala de reuniones independiente
⟦BG|bg_c01s03|Sala%20de%20reuniones%20independiente⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Hay nueve cartas cuidadosamente conservadas, todas dirigidas a ti.
Cassian：Si vuelves a olvidarme, permíteme conocerte de nuevo. Así empieza cada carta.
旁白：Las primeras ocho tienen fechas separadas por meses. La novena está fechada mañana.
Cassian：No me debes los recuerdos que perdiste. Solo quiero que esta vez decidas por ti misma.
⟦CG|cg_c01s03⟧
⟦MG|rv3_love_letters|Nine%20Letters⟧
⟦IF|mg_rv3_love_letters_win⟧
旁白：Dejas al final el sobre fechado mañana. Tú decides si lo guardas.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦SET|eden_01_fact⟧
# CHOICE｜Decidir cómo afrontar la asignación anómala y las pistas de la memoria
#### A｜Pedir a Cassian una explicación del pasado
旁白：Se abre el acceso a los registros verificables de asignación y a su testimonio personal.
⟦OPT|A|set:eden_01_a⟧
旁白：La novena carta contiene una notificación de tratamiento de memoria que entra en vigor mañana.
#### B｜Conservar la información y aplazar el registro
旁白：La apelación sigue disponible; no se formaliza ningún matrimonio.
⟦OPT|B|set:eden_01_b⟧
旁白：La novena carta contiene una notificación de tratamiento de memoria que entra en vigor mañana.
#### C｜Rechazar el contacto y pedir una revisión independiente
旁白：Se asigna un representante neutral; la ciudad permanece abierta a la exploración.
⟦OPT|C|set:eden_01_c⟧
旁白：La novena carta contiene una notificación de tratamiento de memoria que entra en vigor mañana.

# ·

# CHAPTER 2｜Nueve cartas sin enviar
⟦GOAL|Elegir cómo verificar las cartas y el historial de tratamiento⟧
⟦DONE|flag|eden_02_fact|Conocer la información clave|Narrador: Cassian deja una llave en la mesa, sin condicionar tu alojamiento.⟧
⟦DONE|say|Expresar una de estas intenciones: Comparar las cartas con registros disponibles; Buscar una opinión independiente en el instituto; Dejar las cartas sin leer por ahora; u otra alternativa igualmente viable.|Expresar tu intención|Cassian: Puedo ayudarte a apelar, pero no tomar una decisión médica por ti.⟧

# SCENE｜Oficina neutral de apelaciones
⟦BG|bg_c02s01|Oficina%20neutral%20de%20apelaciones⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_01_a⟧
旁白：El acuerdo anterior sigue vigente: Se abre el acceso a los registros verificables de asignación y a su testimonio personal.
⟦/IF⟧
⟦IF|eden_01_b⟧
旁白：El acuerdo anterior sigue vigente: La apelación sigue disponible; no se formaliza ningún matrimonio.
⟦/IF⟧
⟦IF|eden_01_c⟧
旁白：El acuerdo anterior sigue vigente: Se asigna un representante neutral; la ciudad permanece abierta a la exploración.
⟦/IF⟧
旁白：Una lista con las fechas de nueve cartas descansa junto a una solicitud oficial.
Representante：Puedes verificar tus registros. No tienes que demostrarle nada a tu pareja.
Cassian：Escribí lo que recuerdo. No significa que conozca toda la historia.
旁白：La novena notificación figura como pendiente de ejecución.
⟦FREE⟧

# SCENE｜Mostrador de archivos de la Torre Central
⟦BG|bg_c02s02|Mostrador%20de%20archivos%20de%20la%20Torre%20Central⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：El archivista enumera los registros disponibles después de verificar tu identidad.
Archivista：Los primeros ocho tratamientos sí ocurrieron. Distintos departamentos conservan sus detalles.
旁白：Cada fecha coincide con una de las cartas.
Archivista：Puedes detener la consulta cuando quieras.
⟦FREE⟧

# SCENE｜Sala común de la residencia independiente
⟦BG|bg_c02s03|Sala%20com%C3%BAn%20de%20la%20residencia%20independiente⟧
⟦TIME|19%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Cassian deja una llave en la mesa, sin condicionar tu alojamiento.
Cassian：Pase lo que pase con el registro, puedes decidir dónde vivir.
旁白：La novena notificación está fechada mañana y no incluye confirmación del paciente.
Cassian：Puedo ayudarte a apelar, pero no tomar una decisión médica por ti.
⟦SET|eden_02_fact⟧
# CHOICE｜Elegir cómo verificar las cartas y el historial de tratamiento
#### A｜Comparar las cartas con registros disponibles
旁白：El encargado facilita fechas y vías legales de consulta.
⟦OPT|A|set:eden_02_a⟧
旁白：Las fechas de ocho tratamientos coinciden con las cartas; la novena notificación sigue en revisión.
#### B｜Buscar una opinión independiente en el instituto
旁白：Se abre una solicitud de acceso al historial médico.
⟦OPT|B|set:eden_02_b⟧
旁白：Las fechas de ocho tratamientos coinciden con las cartas; la novena notificación sigue en revisión.
#### C｜Dejar las cartas sin leer por ahora
旁白：Se devuelven o resguardan las cartas; no se presupone tratamiento.
⟦OPT|C|set:eden_02_c⟧
旁白：Las fechas de ocho tratamientos coinciden con las cartas; la novena notificación sigue en revisión.

# ·

# CHAPTER 3｜Las flores prohibidas
⟦GOAL|Decidir qué hacer con un símbolo antiguo del amor libre⟧
⟦DONE|flag|eden_03_fact|Conocer la información clave|Narrador: Las paredes muestran fotografías antiguas de bodas y festivales, algunas con descripciones revisadas.⟧
⟦DONE|say|Expresar una de estas intenciones: Conservar las flores y preguntar por su historia; Dejarlas en la florería; No participar en la exploración; u otra alternativa igualmente viable.|Expresar tu intención|Archivista: ¿Quieres conocer la historia o prefieres quedarte con la tarjeta?⟧

# SCENE｜Florería de Ciudad Central
⟦BG|bg_c03s01|Florer%C3%ADa%20de%20Ciudad%20Central⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
⟦IF|eden_02_a⟧
旁白：El acuerdo anterior sigue vigente: El encargado facilita fechas y vías legales de consulta.
⟦/IF⟧
⟦IF|eden_02_b⟧
旁白：El acuerdo anterior sigue vigente: Se abre una solicitud de acceso al historial médico.
⟦/IF⟧
⟦IF|eden_02_c⟧
旁白：El acuerdo anterior sigue vigente: Se devuelven o resguardan las cartas; no se presupone tratamiento.
⟦/IF⟧
旁白：Tras el cristal hay un ramo de flores rojas, que no son lirios, sin número de emparejamiento.
Florista：Antes la gente regalaba estas flores a las personas que elegía amar.
Aiden：No tienen nada de mágico. Simplemente le gustaban a alguien.
旁白：La terminal de pago exige una revisión cultural adicional.
⟦CG|cg_c03s01⟧
⟦FREE⟧

# SCENE｜Esquina de la florería
⟦BG|bg_c03s02|Esquina%20de%20la%20florer%C3%ADa⟧
⟦TIME|12%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：Aiden coloca junto al ramo una tarjeta con información histórica pública.
Aiden：No te metas en problemas por unas flores. Si quieres saber la historia, pasa por el bar.
旁白：El ramo carece de certificación de EDEN; no contiene nada peligroso.
Aiden：No hace falta amar a nadie para que te guste una flor.
⟦FREE⟧

# SCENE｜Exposición cultural pública
⟦BG|bg_c03s03|Exposici%C3%B3n%20cultural%20p%C3%BAblica⟧
⟦TIME|16%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：Las paredes muestran fotografías antiguas de bodas y festivales, algunas con descripciones revisadas.
Archivista：Puedes consultar la historia cultural. Los registros privados requieren otra autorización.
旁白：Una vieja etiqueta conserva la dirección del Bar de Medianoche.
Archivista：¿Quieres conocer la historia o prefieres quedarte con la tarjeta?
⟦SET|eden_03_fact⟧
# CHOICE｜Decidir qué hacer con un símbolo antiguo del amor libre
#### A｜Conservar las flores y preguntar por su historia
旁白：Se habilita el acceso a su procedencia y a registros culturales públicos.
⟦OPT|A|set:eden_03_a⟧
旁白：Una etiqueta antigua del ramo lleva la dirección del Bar de Medianoche.
#### B｜Dejarlas en la florería
旁白：El ramo no entra en tu vivienda.
⟦OPT|B|set:eden_03_b⟧
旁白：Una etiqueta antigua del ramo lleva la dirección del Bar de Medianoche.
#### C｜No participar en la exploración
旁白：Siguen disponibles otros lugares y personajes.
⟦OPT|C|set:eden_03_c⟧
旁白：Una etiqueta antigua del ramo lleva la dirección del Bar de Medianoche.

# ·

# CHAPTER 4｜El asiento vacío del Bar de Medianoche
⟦GOAL|Descubrir las pistas del pasado que conserva Aiden⟧
⟦DONE|flag|eden_04_fact|Conocer la información clave|Narrador: Aiden anota los datos del evento original.⟧
⟦DONE|say|Expresar una de estas intenciones: Examinar recuerdos públicos vinculados contigo; Mantener el trato de cliente habitual; Marcharte y conservar la dirección; u otra alternativa igualmente viable.|Expresar tu intención|Aiden: Puedes salvar al mundo mañana. Tómate la noche libre.⟧

# SCENE｜Bar de Medianoche
⟦BG|bg_c04s01|Bar%20de%20Medianoche⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
⟦IF|eden_03_a⟧
旁白：El acuerdo anterior sigue vigente: Se habilita el acceso a su procedencia y a registros culturales públicos.
⟦/IF⟧
⟦IF|eden_03_b⟧
旁白：El acuerdo anterior sigue vigente: El ramo no entra en tu vivienda.
⟦/IF⟧
⟦IF|eden_03_c⟧
旁白：El acuerdo anterior sigue vigente: Siguen disponibles otros lugares y personajes.
⟦/IF⟧
旁白：El asiento junto a la ventana no tiene etiqueta de emparejamiento. Su posavasos lleva una flor roja.
Aiden：Hace siete años alguien me pidió que guardara ese sitio. Dijo que volvería algún día.
旁白：Deja sobre la barra una antigua tarjeta de socio conservada con autorización.
Aiden：No tienes que recordar este lugar. La silla no se ofende.
⟦FREE⟧

# SCENE｜Muro de fotografías del bar
⟦BG|bg_c04s02|Muro%20de%20fotograf%C3%ADas%20del%20bar⟧
⟦TIME|19%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：El muro conserva fotos de actividades culturales públicas de hace años.
Aiden：Recuerdo que preguntaste si en esta ciudad una persona podía ser ella misma.
Aiden：Solo sé lo que vi. No sé adónde fuiste después.
旁白：El perfil de Riven aparece en una esquina de la fotografía.
⟦MG|rv3_love_mementos|Before%20the%20Labels⟧
⟦IF|mg_rv3_love_mementos_win⟧
旁白：Vinculas las fotos con registros públicos. No te dicen qué deberías sentir.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Mesa junto a la ventana
⟦BG|bg_c04s03|Mesa%20junto%20a%20la%20ventana⟧
⟦TIME|20%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：Aiden anota los datos del evento original.
Aiden：Puedes comprobarlos o usar este sitio solo para venir por algo caliente.
旁白：Empieza a llover. Nadie en el bar pregunta por tu compatibilidad.
Aiden：Puedes salvar al mundo mañana. Tómate la noche libre.
⟦SET|eden_04_fact⟧
# CHOICE｜Descubrir las pistas del pasado que conserva Aiden
#### A｜Examinar recuerdos públicos vinculados contigo
旁白：Aiden proporciona la procedencia verificable de los objetos.
⟦OPT|A|set:eden_04_a⟧
旁白：En una foto descolorida de un acto público aparecen tú y Riven al fondo.
#### B｜Mantener el trato de cliente habitual
旁白：El bar pasa a ser un lugar cotidiano de convivencia.
⟦OPT|B|set:eden_04_b⟧
旁白：En una foto descolorida de un acto público aparecen tú y Riven al fondo.
#### C｜Marcharte y conservar la dirección
旁白：La exploración posterior sigue disponible.
⟦OPT|C|set:eden_04_c⟧
旁白：En una foto descolorida de un acto público aparecen tú y Riven al fondo.

# ·

# CHAPTER 5｜La fotografía de la resistencia
⟦GOAL|Decidir si contactar a Riven y comprobar tu pasado⟧
⟦DONE|flag|eden_05_fact|Conocer la información clave|Narrador: El archivista verifica el origen y la fecha de la fotografía.⟧
⟦DONE|say|Expresar una de estas intenciones: Escuchar a Riven y verificar la foto; Mantenerte neutral y recibir solo las pruebas; Rechazar la incorporación o el contacto posterior; u otra alternativa igualmente viable.|Expresar tu intención|Riven: Es lo único de tu identidad que puedo confirmar. Lo demás tendrás que preguntarlo en el instituto.⟧

# SCENE｜Centro comunitario del Distrito Libre
⟦BG|bg_c05s01|Centro%20comunitario%20del%20Distrito%20Libre⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_the_city_outside⟧
⟦IF|eden_04_a⟧
旁白：El acuerdo anterior sigue vigente: Aiden proporciona la procedencia verificable de los objetos.
⟦/IF⟧
⟦IF|eden_04_b⟧
旁白：El acuerdo anterior sigue vigente: El bar pasa a ser un lugar cotidiano de convivencia.
⟦/IF⟧
⟦IF|eden_04_c⟧
旁白：El acuerdo anterior sigue vigente: La exploración posterior sigue disponible.
⟦/IF⟧
旁白：Riven extiende la foto de una reunión pública sin pedirte que reconozcas a nadie.
Riven：Recuerdo que nos ayudaste a entender los problemas del sistema.
Voluntario：Algunos miembros tienen otra opinión de tu pasado.
Riven：No tienes que elegir un bando. Empieza con tus propias pruebas.
⟦FREE⟧

# SCENE｜Sala de exposiciones comunitaria
⟦BG|bg_c05s02|Sala%20de%20exposiciones%20comunitaria⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：Las paredes muestran distintas propuestas de reforma de las leyes sobre el amor.
Riven：No todos estamos de acuerdo en cómo hacerlo.
旁白：Saca un registro de un acto público que conservó.
Riven：Aunque me hayas prometido algo entonces, no tienes que cumplirlo hoy.
⟦FREE⟧

# SCENE｜Sala pública de lectura
⟦BG|bg_c05s03|Sala%20p%C3%BAblica%20de%20lectura⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：El archivista verifica el origen y la fecha de la fotografía.
Archivista：Coincide con la lista del evento, pero no demuestra una relación romántica.
旁白：Junto a tu nombre figura Enlace técnico de la Torre Blanca.
Riven：Es lo único de tu identidad que puedo confirmar. Lo demás tendrás que preguntarlo en el instituto.
⟦SET|eden_05_fact⟧
# CHOICE｜Decidir si contactar a Riven y comprobar tu pasado
#### A｜Escuchar a Riven y verificar la foto
旁白：Se obtienen pistas públicas sobre el acto y sus participantes.
⟦OPT|A|set:eden_05_a⟧
旁白：Junto a la foto, una lista te identifica como enlace técnico de la Torre Blanca.
#### B｜Mantenerte neutral y recibir solo las pruebas
旁白：La organización no obtiene compromisos de tu parte.
⟦OPT|B|set:eden_05_b⟧
旁白：Junto a la foto, una lista te identifica como enlace técnico de la Torre Blanca.
#### C｜Rechazar la incorporación o el contacto posterior
旁白：Conservas la vía de investigación independiente.
⟦OPT|C|set:eden_05_c⟧
旁白：Junto a la foto, una lista te identifica como enlace técnico de la Torre Blanca.

# ·

# CHAPTER 6｜Las disculpas del científico
⟦GOAL|Decidir cómo tratar la responsabilidad de Lucien y los datos médicos⟧
⟦DONE|flag|eden_06_fact|Conocer la información clave|Narrador: El representante muestra los registros de consentimiento verificados.⟧
⟦DONE|say|Expresar una de estas intenciones: Solicitar una revisión médica independiente; Escuchar la explicación de Lucien; Terminar el contacto personal; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: El documento queda registrado como prueba en disputa y se suspende el siguiente tratamiento no autorizado.⟧

# SCENE｜Recepción del Instituto Torre Blanca
⟦BG|bg_c06s01|Recepci%C3%B3n%20del%20Instituto%20Torre%20Blanca⟧
⟦TIME|09%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_05_a⟧
旁白：El acuerdo anterior sigue vigente: Se obtienen pistas públicas sobre el acto y sus participantes.
⟦/IF⟧
⟦IF|eden_05_b⟧
旁白：El acuerdo anterior sigue vigente: La organización no obtiene compromisos de tu parte.
⟦/IF⟧
⟦IF|eden_05_c⟧
旁白：El acuerdo anterior sigue vigente: Conservas la vía de investigación independiente.
⟦/IF⟧
旁白：Lucien sostiene una autorización de acceso al historial; sus dedos se detienen en la firma.
Lucien：No tienes que aceptar un tratamiento para acceder a tus propios registros.
Representante médico：Los datos clínicos y de investigación se revisan con permisos separados.
旁白：El nombre de Lucien aparece en dos historiales de tratamiento.
⟦FREE⟧

# SCENE｜Sala de reuniones del Instituto
⟦BG|bg_c06s02|Sala%20de%20reuniones%20del%20Instituto⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Lucien explica la tecnología sin usar tecnicismos innecesarios.
Lucien：Puede alterar parte de la memoria emocional. No puede reescribir una vida entera con precisión.
Lucien：Participé en la investigación. No puedo culpar al algoritmo por mi responsabilidad.
旁白：Separa sus registros de las decisiones que tomaron otros.
⟦FREE⟧

# SCENE｜Oficina del representante médico
⟦BG|bg_c06s03|Oficina%20del%20representante%20m%C3%A9dico⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：El representante muestra los registros de consentimiento verificados.
Representante médico：Este documento dice que la paciente se opuso, pero el tratamiento se aprobó de todos modos.
Lucien：Debí hacer más.
旁白：El documento queda registrado como prueba en disputa y se suspende el siguiente tratamiento no autorizado.
⟦SET|eden_06_fact⟧
# CHOICE｜Decidir cómo tratar la responsabilidad de Lucien y los datos médicos
#### A｜Solicitar una revisión médica independiente
旁白：Un representante neutral verifica los registros.
⟦OPT|A|set:eden_06_a⟧
旁白：Un historial de tratamiento señala que la paciente había expresado su oposición.
#### B｜Escuchar la explicación de Lucien
旁白：Puede contar los hechos de su participación sin presuponer tu perdón.
⟦OPT|B|set:eden_06_b⟧
旁白：Un historial de tratamiento señala que la paciente había expresado su oposición.
#### C｜Terminar el contacto personal
旁白：Se conserva tu derecho a acceder a tus propios registros.
⟦OPT|C|set:eden_06_c⟧
旁白：Un historial de tratamiento señala que la paciente había expresado su oposición.

# ·

# CHAPTER 7｜Alguna vez fuiste su enemiga
⟦GOAL|Evaluar las pruebas de tu participación en el diseño de EDEN⟧
⟦DONE|flag|eden_07_fact|Conocer la información clave|Narrador: El boceto original está protegido por una cubierta transparente.⟧
⟦DONE|say|Expresar una de estas intenciones: Verificar tu historial de investigación y políticas; Consultar a los distintos bandos sin tomar partido; Pausar la investigación; u otra alternativa igualmente viable.|Expresar tu intención|Archivista: Podemos rastrear las modificaciones, no reconstruir todos tus pensamientos a partir de una firma.⟧

# SCENE｜Exposición histórica de la Torre Blanca
⟦BG|bg_c07s01|Exposici%C3%B3n%20hist%C3%B3rica%20de%20la%20Torre%20Blanca⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_06_a⟧
旁白：El acuerdo anterior sigue vigente: Un representante neutral verifica los registros.
⟦/IF⟧
⟦IF|eden_06_b⟧
旁白：El acuerdo anterior sigue vigente: Puede contar los hechos de su participación sin presuponer tu perdón.
⟦/IF⟧
⟦IF|eden_06_c⟧
旁白：El acuerdo anterior sigue vigente: Se conserva tu derecho a acceder a tus propios registros.
⟦/IF⟧
旁白：La exposición muestra el proyecto original de EDEN. Algunos nombres de la foto del equipo están ocultos.
Lucien：El objetivo inicial era reducir conflictos, no prohibir la libertad de elección.
Archivista：Estos registros laborales demuestran tu participación en el proyecto.
旁白：Tu firma aparece en una esquina de un diseño inicial.
⟦FREE⟧

# SCENE｜Centro comunitario del Distrito Libre
⟦BG|bg_c07s02|Centro%20comunitario%20del%20Distrito%20Libre⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：El voluntario deja en la mesa críticas públicas de los primeros años de EDEN.
Voluntario：Algunos creen que todos los desarrolladores deberían responder por el sistema.
Riven：La responsabilidad depende de lo que hizo cada persona, no de su antiguo puesto.
旁白：Una declaración registra tu oposición anterior, aunque falta verificar su origen completo.
⟦FREE⟧

# SCENE｜Archivo público
⟦BG|bg_c07s03|Archivo%20p%C3%BAblico⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：El boceto original está protegido por una cubierta transparente.
Archivista：Dice que nunca debe realizarse tratamiento de memoria sin consentimiento libre.
旁白：Ese principio desaparece de la versión oficial.
Archivista：Podemos rastrear las modificaciones, no reconstruir todos tus pensamientos a partir de una firma.
⟦CG|cg_c07s03⟧
⟦SET|eden_07_fact⟧
# CHOICE｜Evaluar las pruebas de tu participación en el diseño de EDEN
#### A｜Verificar tu historial de investigación y políticas
旁白：Se habilitan registros de diseño comprobables.
⟦OPT|A|set:eden_07_a⟧
旁白：En un boceto temprano, tu letra acompaña una regla contra los tratamientos forzados.
#### B｜Consultar a los distintos bandos sin tomar partido
旁白：Se conservan los testimonios por separado.
⟦OPT|B|set:eden_07_b⟧
旁白：En un boceto temprano, tu letra acompaña una regla contra los tratamientos forzados.
#### C｜Pausar la investigación
旁白：La vida cotidiana y los demás eventos siguen disponibles.
⟦OPT|C|set:eden_07_c⟧
旁白：En un boceto temprano, tu letra acompaña una regla contra los tratamientos forzados.

# ·

# CHAPTER 8｜El expediente disciplinario del inspector
⟦GOAL|Decidir cómo interpretar las decisiones pasadas de Cassian⟧
⟦DONE|flag|eden_08_fact|Conocer la información clave|Narrador: Cassian cuelga la chaqueta del uniforme y deja té sin aditivos sobre la mesa.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir una revisión de su historial oficial; Dejar que relate sus propias experiencias; Mantener distancia de su pasado personal; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Deja en blanco la hora del próximo encuentro.⟧

# SCENE｜Sala de reuniones de la Agencia de Supervisión Emocional
⟦BG|bg_c08s01|Sala%20de%20reuniones%20de%20la%20Agencia%20de%20Supervisi%C3%B3n%20Emocional⟧
⟦TIME|09%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_07_a⟧
旁白：El acuerdo anterior sigue vigente: Se habilitan registros de diseño comprobables.
⟦/IF⟧
⟦IF|eden_07_b⟧
旁白：El acuerdo anterior sigue vigente: Se conservan los testimonios por separado.
⟦/IF⟧
⟦IF|eden_07_c⟧
旁白：El acuerdo anterior sigue vigente: La vida cotidiana y los demás eventos siguen disponibles.
⟦/IF⟧
旁白：Una orden de suspensión aparece entre los expedientes de consulta autorizada.
Inspector：Se negó a ejecutar un traslado para tratamiento que sus superiores consideraban legal.
Cassian：La paciente no había aceptado. No podía garantizar que lograría impedirlo.
旁白：La fecha de suspensión coincide con una de las cartas.
⟦FREE⟧

# SCENE｜Zona de apelaciones de la Agencia
⟦BG|bg_c08s02|Zona%20de%20apelaciones%20de%20la%20Agencia⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：El representante separa la sanción del resultado de la apelación posterior.
Cassian：También obedecí órdenes legales que hicieron daño. No puedo mostrarte solo la vez que me resistí.
Representante：Puedes revisar los documentos relacionados directamente con tu caso.
旁白：Un número de expediente oculto se vincula con el octavo tratamiento.
⟦FREE⟧

# SCENE｜Patio común de la residencia
⟦BG|bg_c08s03|Patio%20com%C3%BAn%20de%20la%20residencia⟧
⟦TIME|19%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：Cassian cuelga la chaqueta del uniforme y deja té sin aditivos sobre la mesa.
Cassian：Antes ponía el orden por encima de los sentimientos de las personas.
Cassian：No voy a pedirte que creas que cambié por completo. Puedes verlo con el tiempo.
旁白：Deja en blanco la hora del próximo encuentro.
⟦SET|eden_08_fact⟧
# CHOICE｜Decidir cómo interpretar las decisiones pasadas de Cassian
#### A｜Pedir una revisión de su historial oficial
旁白：Se habilitan los registros accesibles de suspensión y apelación.
⟦OPT|A|set:eden_08_a⟧
旁白：Lo suspendieron por intentar detener un tratamiento no autorizado.
#### B｜Dejar que relate sus propias experiencias
旁白：Se registran por separado el testimonio y los hechos verificados.
⟦OPT|B|set:eden_08_b⟧
旁白：Lo suspendieron por intentar detener un tratamiento no autorizado.
#### C｜Mantener distancia de su pasado personal
旁白：Cassian respeta la decisión y no interfiere con la investigación.
⟦OPT|C|set:eden_08_c⟧
旁白：Lo suspendieron por intentar detener un tratamiento no autorizado.

# ·

# CHAPTER 9｜Una cita sin algoritmo
⟦GOAL|Elegir la convivencia libre o el tiempo a solas⟧
⟦DONE|flag|eden_09_fact|Conocer la información clave|Narrador: El archivista muestra copias de solicitudes de matrimonio presentadas voluntariamente.⟧
⟦DONE|say|Expresar una de estas intenciones: Invitar a una cita a quien también lo desee; Asistir a un acto cultural con amistades; Explorar o descansar a solas; u otra alternativa igualmente viable.|Expresar tu intención|Archivista: Puedes volver mañana si quieres seguir explorando.⟧

# SCENE｜Terraza del Bar de Medianoche
⟦BG|bg_c09s01|Terraza%20del%20Bar%20de%20Medianoche⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
⟦IF|eden_08_a⟧
旁白：El acuerdo anterior sigue vigente: Se habilitan los registros accesibles de suspensión y apelación.
⟦/IF⟧
⟦IF|eden_08_b⟧
旁白：El acuerdo anterior sigue vigente: Se registran por separado el testimonio y los hechos verificados.
⟦/IF⟧
⟦IF|eden_08_c⟧
旁白：El acuerdo anterior sigue vigente: Cassian respeta la decisión y no interfiere con la investigación.
⟦/IF⟧
旁白：Un músico toca una canción de otra época. No hay control de compatibilidad para entrar.
Aiden：Hoy también puedes elegir no salir con nadie. Eso es libertad.
Músico：Más tarde habrá baile. Se suma quien quiera.
旁白：Un cartel de un antiguo festival cuelga de la pared.
⟦MG|rv3_love_melody|The%20Old-Era%20Song⟧
⟦IF|mg_rv3_love_melody_win⟧
旁白：Oliver repite la frase musical. Tú decides si te quedas a escuchar.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Jardín público de las afueras
⟦BG|bg_c09s02|Jard%C3%ADn%20p%C3%BAblico%20de%20las%20afueras⟧
⟦TIME|18%3A30⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：Riven guarda el aviso de reunión mientras la gente pasea por el jardín.
Riven：A veces la libertad no necesita un discurso. Solo elegir con quién caminar.
Aiden：O caminar a solas. Las dos cosas están bien.
旁白：Un sendero lleva de la banca a la exposición pública.
⟦FREE⟧

# SCENE｜Exposición de Cultura Libre
⟦BG|bg_c09s03|Exposici%C3%B3n%20de%20Cultura%20Libre⟧
⟦TIME|20%3A00⟧
⟦BGM|bgm_midnight_bar_variation⟧
旁白：El archivista muestra copias de solicitudes de matrimonio presentadas voluntariamente.
Archivista：No todos fueron necesariamente felices. Pero el sistema no eligió por ellos.
旁白：Una página describe el antiguo procedimiento de apelación.
Archivista：Puedes volver mañana si quieres seguir explorando.
⟦SET|eden_09_fact⟧
# CHOICE｜Elegir la convivencia libre o el tiempo a solas
#### A｜Invitar a una cita a quien también lo desee
旁白：Se genera una actividad privada sin confirmar matrimonio automáticamente.
⟦OPT|A|set:eden_09_a⟧
旁白：Un registro antiguo contiene solicitudes de matrimonio voluntario.
#### B｜Asistir a un acto cultural con amistades
旁白：Se produce convivencia normal sin presuponer romance.
⟦OPT|B|set:eden_09_b⟧
旁白：Un registro antiguo contiene solicitudes de matrimonio voluntario.
#### C｜Explorar o descansar a solas
旁白：Continúan los demás eventos de la ciudad.
⟦OPT|C|set:eden_09_c⟧
旁白：Un registro antiguo contiene solicitudes de matrimonio voluntario.

# ·

# CHAPTER 10｜Otra versión del pasado
⟦GOAL|Elegir cómo verificar testimonios contradictorios⟧
⟦DONE|flag|eden_10_fact|Conocer la información clave|Narrador: Una declaración liberada con tu permiso aparece en la terminal.⟧
⟦DONE|say|Expresar una de estas intenciones: Priorizar los documentos originales; Preguntar a cada parte por separado; Reservarte el juicio; u otra alternativa igualmente viable.|Expresar tu intención|Archivista: Puedes conservarla. No te exige repetir hoy la decisión que tomaste entonces.⟧

# SCENE｜Archivo público
⟦BG|bg_c10s01|Archivo%20p%C3%BAblico⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_pending_memory⟧
⟦IF|eden_09_a⟧
旁白：El acuerdo anterior sigue vigente: Se genera una actividad privada sin confirmar matrimonio automáticamente.
⟦/IF⟧
⟦IF|eden_09_b⟧
旁白：El acuerdo anterior sigue vigente: Se produce convivencia normal sin presuponer romance.
⟦/IF⟧
⟦IF|eden_09_c⟧
旁白：El acuerdo anterior sigue vigente: Continúan los demás eventos de la ciudad.
⟦/IF⟧
旁白：Dos registros del mismo hecho presentan conclusiones contradictorias.
Archivista：El resumen oficial y la grabación original tienen fechas distintas.
Lucien：Solo puedo confirmar la parte que presencié.
旁白：El índice incluye una declaración de la paciente aún sin autorización de publicación.
⟦MG|rv3_love_archive|Two%20Histories⟧
⟦IF|mg_rv3_love_archive_win⟧
旁白：Marcas las contradicciones sin decidir todavía qué versión creer.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Sala neutral de reuniones
⟦BG|bg_c10s02|Sala%20neutral%20de%20reuniones⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_pending_memory⟧
旁白：Los dos hombres se sientan frente a frente. El representante fija los límites de sus testimonios.
Cassian：Recuerdo que alguien intentó enviarla al instituto ese día.
Riven：Recuerdo que pidió someter la información a revisión pública.
Representante：Ambas cosas podrían ser ciertas. También podrían faltar detalles.
⟦FREE⟧

# SCENE｜Sala de lectura del archivo
⟦BG|bg_c10s03|Sala%20de%20lectura%20del%20archivo⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_pending_memory⟧
旁白：Una declaración liberada con tu permiso aparece en la terminal.
Declaración：Nadie debería invocar el amor, el orden o la felicidad para quitarle a otro sus decisiones.
旁白：La fecha de la grabación es anterior al octavo tratamiento.
Archivista：Puedes conservarla. No te exige repetir hoy la decisión que tomaste entonces.
⟦SET|eden_10_fact⟧
# CHOICE｜Elegir cómo verificar testimonios contradictorios
#### A｜Priorizar los documentos originales
旁白：Se establece una cronología independiente y sus fuentes.
⟦OPT|A|set:eden_10_a⟧
旁白：Una grabación original muestra que te opusiste a la intervención forzada antes del tratamiento.
#### B｜Preguntar a cada parte por separado
旁白：Se conservan las distintas versiones sin inventar recuerdos.
⟦OPT|B|set:eden_10_b⟧
旁白：Una grabación original muestra que te opusiste a la intervención forzada antes del tratamiento.
#### C｜Reservarte el juicio
旁白：Ninguna relación personal cambia automáticamente.
⟦OPT|C|set:eden_10_c⟧
旁白：Una grabación original muestra que te opusiste a la intervención forzada antes del tratamiento.

# ·

# CHAPTER 11｜La creadora de EDEN
⟦GOAL|Decidir cómo afrontar tu participación en el proyecto original⟧
⟦DONE|flag|eden_11_fact|Conocer la información clave|Narrador: La historia de las políticas autorizadas aparece página por página.⟧
⟦DONE|say|Expresar una de estas intenciones: Solicitar la publicación de las modificaciones originales; Aclarar primero la responsabilidad con un asesor independiente; Dejar la investigación y volver a tu vida; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: El departamento de la novena notificación coincide con la lista de cambios.⟧

# SCENE｜Recepción de archivos originales de la Torre Blanca
⟦BG|bg_c11s01|Recepci%C3%B3n%20de%20archivos%20originales%20de%20la%20Torre%20Blanca⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
⟦IF|eden_10_a⟧
旁白：El acuerdo anterior sigue vigente: Se establece una cronología independiente y sus fuentes.
⟦/IF⟧
⟦IF|eden_10_b⟧
旁白：El acuerdo anterior sigue vigente: Se conservan las distintas versiones sin inventar recuerdos.
⟦/IF⟧
⟦IF|eden_10_c⟧
旁白：El acuerdo anterior sigue vigente: Ninguna relación personal cambia automáticamente.
⟦/IF⟧
旁白：El archivista muestra los primeros equipos y versiones de EDEN.
Lucien：Fuiste una de las primeras diseñadoras, no la única creadora del sistema.
Archivista：El diseño original conservaba la apelación voluntaria y la libertad de elección.
旁白：Versiones posteriores pusieron la estabilidad por encima de la voluntad individual.
⟦FREE⟧

# SCENE｜Oficina de revisión independiente
⟦BG|bg_c11s02|Oficina%20de%20revisi%C3%B3n%20independiente⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：El representante separa responsabilidades técnicas y decisiones políticas.
Representante：Un puesto anterior no te hace responsable de todas las políticas posteriores.
Lucien：Yo elegí quedarme. Esa responsabilidad es mía, no tuya.
旁白：La lista de modificaciones señala al comité central de políticas.
⟦FREE⟧

# SCENE｜Sala de información pública de la Torre Central
⟦BG|bg_c11s03|Sala%20de%20informaci%C3%B3n%20p%C3%BAblica%20de%20la%20Torre%20Central⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_cold_white_protocol⟧
旁白：La historia de las políticas autorizadas aparece página por página.
Archivista：El procedimiento de aprobación de tratamientos está bajo revisión formal.
Cassian：Puedo testificar, pero no decidiré si tus datos personales se publican.
旁白：El departamento de la novena notificación coincide con la lista de cambios.
⟦SET|eden_11_fact⟧
# CHOICE｜Decidir cómo afrontar tu participación en el proyecto original
#### A｜Solicitar la publicación de las modificaciones originales
旁白：Se recopilan las versiones que pueden publicarse legalmente.
⟦OPT|A|set:eden_11_a⟧
旁白：La lista de cambios identifica al departamento que aprobó el noveno tratamiento.
#### B｜Aclarar primero la responsabilidad con un asesor independiente
旁白：Se preservan las pruebas sin publicarlas.
⟦OPT|B|set:eden_11_b⟧
旁白：La lista de cambios identifica al departamento que aprobó el noveno tratamiento.
#### C｜Dejar la investigación y volver a tu vida
旁白：La investigación pública puede continuar por separado.
⟦OPT|C|set:eden_11_c⟧
旁白：La lista de cambios identifica al departamento que aprobó el noveno tratamiento.

# ·

# CHAPTER 12｜La novena despedida
⟦GOAL|Decidir qué hacer ante la novena intervención programada⟧
⟦DONE|flag|eden_12_fact|Conocer la información clave|Narrador: Cassian coloca la novena carta junto a las otras ocho.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir formalmente la cancelación del tratamiento no autorizado; Solicitar aplazamiento y revisión independiente; Retirarte y rechazar el tratamiento; u otra alternativa igualmente viable.|Expresar tu intención|Cassian: No tienes que recuperar ningún recuerdo por mí.⟧

# SCENE｜Centro de apelaciones médicas
⟦BG|bg_c12s01|Centro%20de%20apelaciones%20m%C3%A9dicas⟧
⟦TIME|09%3A00⟧
⟦BGM|bgm_pending_memory⟧
⟦IF|eden_11_a⟧
旁白：El acuerdo anterior sigue vigente: Se recopilan las versiones que pueden publicarse legalmente.
⟦/IF⟧
⟦IF|eden_11_b⟧
旁白：El acuerdo anterior sigue vigente: Se preservan las pruebas sin publicarlas.
⟦/IF⟧
⟦IF|eden_11_c⟧
旁白：El acuerdo anterior sigue vigente: La investigación pública puede continuar por separado.
⟦/IF⟧
旁白：La novena notificación figura como pendiente; el consentimiento de la paciente sigue vacío.
Representante médico：No hay pruebas suficientes de consentimiento. No lo ejecutaremos.
Cassian：No pude detenerlos la vez anterior. Esta vez apoyaré tu decisión.
旁白：El representante registra la apelación y el tratamiento por separado.
⟦MG|rv3_love_appeal|No%20Signature⟧
⟦IF|mg_rv3_love_appeal_win⟧
旁白：Preparas el expediente de revisión. Nadie puede firmar por ti.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Sala neutral de audiencias
⟦BG|bg_c12s02|Sala%20neutral%20de%20audiencias⟧
⟦TIME|13%3A00⟧
⟦BGM|bgm_pending_memory⟧
旁白：Lucien presenta documentos de investigación y del octavo tratamiento.
Lucien：Sin una necesidad médica creíble, no pueden disfrazar esto de tratamiento.
Representante：Puedes negarte, apelar o buscar otra opinión profesional.
旁白：La novena notificación queda suspendida hasta su revisión.
⟦FREE⟧

# SCENE｜Sala común de la residencia
⟦BG|bg_c12s03|Sala%20com%C3%BAn%20de%20la%20residencia⟧
⟦TIME|19%3A00⟧
⟦BGM|bgm_pending_memory⟧
旁白：Cassian coloca la novena carta junto a las otras ocho.
Cassian：La escribí porque sabía que mañana podrían pedirte que olvidaras otra vez.
旁白：La acompaña una solicitud de acceso al antiguo diseño del sistema.
Cassian：No tienes que recuperar ningún recuerdo por mí.
⟦CG|cg_c12s03⟧
⟦SET|eden_12_fact⟧
# CHOICE｜Decidir qué hacer ante la novena intervención programada
#### A｜Pedir formalmente la cancelación del tratamiento no autorizado
旁白：Representantes médicos y jurídicos neutrales tramitan la cancelación.
⟦OPT|A|set:eden_12_a⟧
旁白：El expediente del departamento muestra que alguien pretende obtener tus permisos del antiguo diseño.
#### B｜Solicitar aplazamiento y revisión independiente
旁白：No se ejecuta hasta contar con consentimiento válido o resolución formal.
⟦OPT|B|set:eden_12_b⟧
旁白：El expediente del departamento muestra que alguien pretende obtener tus permisos del antiguo diseño.
#### C｜Retirarte y rechazar el tratamiento
旁白：Conservas tu autonomía y las vías de apelación.
⟦OPT|C|set:eden_12_c⟧
旁白：El expediente del departamento muestra que alguien pretende obtener tus permisos del antiguo diseño.

# ·

# CHAPTER 13｜La resistencia también miente
⟦GOAL|Decidir si participar en la disputa por los permisos de Corazones Libres⟧
⟦DONE|flag|eden_13_fact|Conocer la información clave|Narrador: Los avisos de emparejamiento cambian a una alerta de interrupción del servicio.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir un debate abierto y supervisión independiente; Compartir solo pruebas públicas no sensibles; Rechazar la participación; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Por primera vez se abre un vacío en la autoridad del sistema.⟧

# SCENE｜Sala pública de Corazones Libres
⟦BG|bg_c13s01|Sala%20p%C3%BAblica%20de%20Corazones%20Libres⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_the_city_outside⟧
⟦IF|eden_12_a⟧
旁白：El acuerdo anterior sigue vigente: Representantes médicos y jurídicos neutrales tramitan la cancelación.
⟦/IF⟧
⟦IF|eden_12_b⟧
旁白：El acuerdo anterior sigue vigente: No se ejecuta hasta contar con consentimiento válido o resolución formal.
⟦/IF⟧
⟦IF|eden_12_c⟧
旁白：El acuerdo anterior sigue vigente: Conservas tu autonomía y las vías de apelación.
⟦/IF⟧
旁白：En la mesa aparece una propuesta para obtener permisos del diseño original de EDEN.
Radical：Tiene una oportunidad de cambiar todo el sistema. ¿Por qué no usarla?
Riven：Porque sustituir las decisiones de todos por el poder de una persona es justo lo que combatimos.
旁白：Se registran las posturas sin transferir permisos.
⟦FREE⟧

# SCENE｜Cafetería de las afueras
⟦BG|bg_c13s02|Cafeter%C3%ADa%20de%20las%20afueras⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：Riven deja sobre la mesa la versión pública de la propuesta.
Riven：Hay quien quiere controlar en nombre de la libertad. No te pediré que confíes en ellos.
Riven：Aunque nunca te unas a nosotros, tu libertad sigue importando.
旁白：Conserva la lista confidencial de miembros dentro de la organización.
⟦FREE⟧

# SCENE｜Estación de transporte público
⟦BG|bg_c13s03|Estaci%C3%B3n%20de%20transporte%20p%C3%BAblico⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：Los avisos de emparejamiento cambian a una alerta de interrupción del servicio.
Ciudadano：Hoy recibí dos resultados completamente contradictorios.
Aiden：No te apresures a creer en ninguno. Dicen que abrirán apelaciones manuales.
旁白：Por primera vez se abre un vacío en la autoridad del sistema.
⟦SET|eden_13_fact⟧
# CHOICE｜Decidir si participar en la disputa por los permisos de Corazones Libres
#### A｜Pedir un debate abierto y supervisión independiente
旁白：Los miembros pueden participar voluntariamente en la revisión.
⟦OPT|A|set:eden_13_a⟧
旁白：La Torre Central anuncia una interrupción general del emparejamiento.
#### B｜Compartir solo pruebas públicas no sensibles
旁白：La organización no obtiene datos privados ni permisos.
⟦OPT|B|set:eden_13_b⟧
旁白：La Torre Central anuncia una interrupción general del emparejamiento.
#### C｜Rechazar la participación
旁白：Siguen abiertas la vida y la investigación independientes.
⟦OPT|C|set:eden_13_c⟧
旁白：La Torre Central anuncia una interrupción general del emparejamiento.

# ·

# CHAPTER 14｜Cuando falla todo el sistema
⟦GOAL|Decidir cómo responder a la interrupción temporal⟧
⟦DONE|flag|eden_14_fact|Conocer la información clave|Narrador: El instituto presenta un informe de riesgos y registros históricos.⟧
⟦DONE|say|Expresar una de estas intenciones: Participar en reformas públicas y supervisión; Ayudar a la comunidad a sostener su vida diaria; Centrarte en tu vida privada o salir de la disputa; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Se abre el registro voluntario provisional; la reforma definitiva sigue pendiente.⟧

# SCENE｜Plaza pública de la Torre Central
⟦BG|bg_c14s01|Plaza%20p%C3%BAblica%20de%20la%20Torre%20Central⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_the_city_outside⟧
⟦IF|eden_13_a⟧
旁白：El acuerdo anterior sigue vigente: Los miembros pueden participar voluntariamente en la revisión.
⟦/IF⟧
⟦IF|eden_13_b⟧
旁白：El acuerdo anterior sigue vigente: La organización no obtiene datos privados ni permisos.
⟦/IF⟧
⟦IF|eden_13_c⟧
旁白：El acuerdo anterior sigue vigente: Siguen abiertas la vida y la investigación independientes.
⟦/IF⟧
旁白：Se suspende la visualización de compatibilidad; hay filas en las ventanillas de apelación.
Representante gubernamental：No se impondrán nuevas asignaciones durante la interrupción.
Cassian：Primero protejan la autonomía de los ciudadanos. Después resuelvan el sistema.
旁白：Algunos celebran; otros temen perder el orden que conocen.
⟦FREE⟧

# SCENE｜Puesto comunitario de ayuda
⟦BG|bg_c14s02|Puesto%20comunitario%20de%20ayuda⟧
⟦TIME|14%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：Se ofrecen alimentos, orientación y datos sobre alojamiento temporal.
Aiden：La libertad no es solo elegir a alguien. También es contar con ayuda cuando todo se complica.
Riven：Quiero una reforma pública, no otro grupo que decida por todos.
旁白：Los vecinos solicitan lo que necesitan sin declarar afiliación política.
⟦MG|rv3_love_relief|The%20City%20Stays%20Open⟧
⟦IF|mg_rv3_love_relief_win⟧
旁白：El puesto tiene lo necesario para este turno. Ayudar no te compromete con ningún bando.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Sala de audiencia pública
⟦BG|bg_c14s03|Sala%20de%20audiencia%20p%C3%BAblica⟧
⟦TIME|18%3A00⟧
⟦BGM|bgm_the_city_outside⟧
旁白：El instituto presenta un informe de riesgos y registros históricos.
Lucien：El sistema puede sugerir. No debería convertir sus sugerencias en órdenes.
Representante：Aceptar, apelar o rechazar debe ser decisión de cada ciudadano adulto.
旁白：Se abre el registro voluntario provisional; la reforma definitiva sigue pendiente.
⟦SET|eden_14_fact⟧
# CHOICE｜Decidir cómo responder a la interrupción temporal
#### A｜Participar en reformas públicas y supervisión
旁白：Se habilitan apelaciones voluntarias y eventos de reforma.
⟦OPT|A|set:eden_14_a⟧
旁白：Los ciudadanos reciben la opción de decidir si solicitan otro registro de emparejamiento.
#### B｜Ayudar a la comunidad a sostener su vida diaria
旁白：Se habilitan eventos de ayuda mutua y convivencia.
⟦OPT|B|set:eden_14_b⟧
旁白：Los ciudadanos reciben la opción de decidir si solicitan otro registro de emparejamiento.
#### C｜Centrarte en tu vida privada o salir de la disputa
旁白：No se exige participación política.
⟦OPT|C|set:eden_14_c⟧
旁白：Los ciudadanos reciben la opción de decidir si solicitan otro registro de emparejamiento.

# ·

# CHAPTER 15｜Esta vez, recuérdate a ti misma
⟦GOAL|Elegir tu vida futura y el rumbo de la exploración⟧
⟦DONE|flag|eden_15_fact|Conocer la información clave|Narrador: Cassian deja un sobre en blanco en la banca, sin escribir ningún nombre.⟧
⟦DONE|say|Expresar una de estas intenciones: Quedarte para trabajar o participar en reformas; Priorizar tu vida privada o salir de la ciudad; Seguir explorando sin una decisión final; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Las luces de la ciudad siguen brillando. Todas tus decisiones reales permanecen en tu historia.⟧

# SCENE｜Plaza pública de la Torre Central
⟦BG|bg_c15s01|Plaza%20p%C3%BAblica%20de%20la%20Torre%20Central⟧
⟦TIME|10%3A00⟧
⟦BGM|bgm_blank_envelope⟧
⟦IF|eden_14_a⟧
旁白：El acuerdo anterior sigue vigente: Se habilitan apelaciones voluntarias y eventos de reforma.
⟦/IF⟧
⟦IF|eden_14_b⟧
旁白：El acuerdo anterior sigue vigente: Se habilitan eventos de ayuda mutua y convivencia.
⟦/IF⟧
⟦IF|eden_14_c⟧
旁白：El acuerdo anterior sigue vigente: No se exige participación política.
⟦/IF⟧
旁白：El nuevo tablero enumera servicios voluntarios sin asignar el futuro a nadie.
Representante：Las pruebas y resultados anteriores siguen vigentes.
旁白：Cada ciudadano elige su camino. La reforma continúa.
Representante：También puedes dedicarte a vivir tu propia vida.
⟦FREE⟧

# SCENE｜Bar de Medianoche
⟦BG|bg_c15s02|Bar%20de%20Medianoche⟧
⟦TIME|17%3A00⟧
⟦BGM|bgm_blank_envelope⟧
旁白：Aiden limpia la barra. Riven deja un aviso de debate público y Lucien trae un resumen de investigación.
Aiden：Hoy podemos no hablar de nada de eso.
Riven：Si quieres participar, te cuento cómo van las cosas.
Lucien：Si ya no quieres investigar el pasado, lo respetaré.
⟦FREE⟧

# SCENE｜Jardín común de la residencia
⟦BG|bg_c15s03|Jard%C3%ADn%20com%C3%BAn%20de%20la%20residencia⟧
⟦TIME|21%3A00⟧
⟦BGM|bgm_blank_envelope⟧
旁白：Cassian deja un sobre en blanco en la banca, sin escribir ningún nombre.
Cassian：Antes escribía cartas con la esperanza de que me recordaras.
Cassian：Esta vez puede quedarse en blanco. Escribe lo que quieras. O nada.
旁白：Las luces de la ciudad siguen brillando. Todas tus decisiones reales permanecen en tu historia.
⟦CG|cg_c15s03⟧
⟦SET|eden_15_fact⟧
# CHOICE｜Elegir tu vida futura y el rumbo de la exploración
#### A｜Quedarte para trabajar o participar en reformas
旁白：Se habilitan eventos laborales, comunitarios y públicos.
⟦OPT|A|set:eden_15_a⟧
旁白：El décimo sobre está en blanco. Esta vez nadie escribe tu futuro por ti.
#### B｜Priorizar tu vida privada o salir de la ciudad
旁白：Se habilitan convivencia libre, viajes y compañía cotidiana.
⟦OPT|B|set:eden_15_b⟧
旁白：El décimo sobre está en blanco. Esta vez nadie escribe tu futuro por ti.
#### C｜Seguir explorando sin una decisión final
旁白：Se conservan las pruebas, los vínculos y los asuntos pendientes.
⟦OPT|C|set:eden_15_c⟧
旁白：El décimo sobre está en blanco. Esta vez nadie escribe tu futuro por ti.

# ·

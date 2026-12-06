# CHAPTER 1｜El ex que quiere abandonar el programa
⟦GOAL|Decidir cómo afrontar al ex y la primera invitación⟧
⟦DONE|flag|dating_01_fact|Conocer la información clave|Narrador: El presentador abre los votos especiales grabados con anterioridad: si pudieras llevarte a alguien lejos de las cámaras, ¿a quién elegirías?⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir a producción que explique la selección; Aceptar la invitación de un participante elegido por ti; Rechazar o aplazar la actividad pública; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Un miembro del equipo te entrega un sobre. No olvides que este programa tiene un guion.⟧

# SCENE｜Sala de la villa en la isla
⟦BG|bg_c01s01|Sala de la villa en la isla, 15:00; Presentes: Leo, Damien, Ethan, Alexander, Oliver; Las presentaciones se transmiten en vivo. Damien levanta la vista y su sonrisa desaparece.⟧
⟦TIME|15:00⟧
Narrador: Las presentaciones se transmiten en vivo. Damien levanta la vista y su sonrisa desaparece.
Damien: Apaguen las cámaras. Si hubiera sabido que ella venía, jamás habría firmado.
Ethan: Bueno, eso no estaba en mi guion de presentación.
Alexander: Primero pregúntale si quiere estar en el mismo programa que tú.
Narrador: El presentador les indica a los camarógrafos que dejen de seguir el momento.
⟦FREE⟧

# SCENE｜Terraza de la villa
⟦BG|bg_c01s02|Terraza de la villa, 17:00; Presentes: Leo, Oliver, Alexander; Leo deja una bebida fría en la mesa. Oliver mueve una silla vacía a la sombra.⟧
⟦TIME|17:00⟧
Narrador: Leo deja una bebida fría en la mesa. Oliver mueve una silla vacía a la sombra.
Leo: ¿Te gustaría salir mañana con alguien que todavía no te ha decepcionado?
Oliver: No le debes una respuesta a nadie.
Alexander: Dejen que acomode sus cosas. La competencia puede esperar.
⟦FREE⟧

# SCENE｜Estudio en vivo
⟦BG|bg_c01s03|Estudio en vivo, 23:00; Presentes: Morgan, cinco participantes masculinos; El presentador abre los votos especiales grabados con anterioridad: si pudieras llevarte a alguien lejos de las cámaras, ¿a quién elegirías?⟧
⟦TIME|23:00⟧
Narrador: El presentador abre los votos especiales grabados con anterioridad: si pudieras llevarte a alguien lejos de las cámaras, ¿a quién elegirías?
Morgan: Cinco tarjetas, y todas tienen el mismo nombre.
Narrador: Ethan deja de sonreír como un profesional. La solicitud de salida de Damien sigue sin firma.
Narrador: Un miembro del equipo te entrega un sobre. No olvides que este programa tiene un guion.
⟦SET|dating_01_fact⟧
# CHOICE｜Decidir cómo afrontar al ex y la primera invitación
#### A｜Pedir a producción que explique la selección
Narrador: La producción debe aclarar el proceso de selección y las condiciones de salida.
⟦OPT|A|set:dating_01_a⟧
#### B｜Aceptar la invitación de un participante elegido por ti
Narrador: Solo se registra la invitación aceptada de verdad.
⟦OPT|B|set:dating_01_b⟧
#### C｜Rechazar o aplazar la actividad pública
Narrador: Se conservan tu privacidad y tu derecho a abandonar el programa.
⟦OPT|C|set:dating_01_c⟧
#·
Narrador: El reverso del sobre anónimo lleva un sello interno de producción.

# CHAPTER 2｜Tres desayunos
⟦GOAL|Decidir qué tipo de atención y compañía quieres⟧
⟦DONE|flag|dating_02_fact|Conocer la información clave|Narrador: Chloe recoge la tarjeta y se la lleva al presentador.⟧
⟦DONE|say|Expresar una de estas intenciones: Aceptar una invitación a desayunar de tu elección; Invitar a desayunar a las demás participantes; Elegir estar a solas; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: La tarjeta pide fomentar la competencia durante el desayuno, sin especificar quién debe hacerlo.⟧

# SCENE｜Cocina de la villa
⟦BG|bg_c02s01|Cocina de la villa, 09:00; Presentes: Leo, Oliver, Chloe; Hay tres desayunos en la encimera. Leo esconde una tostada quemada.⟧
⟦TIME|09:00⟧
⟦IF|dating_01_a⟧
Narrador: El acuerdo anterior sigue vigente: La producción debe aclarar el proceso de selección y las condiciones de salida.
⟦/IF⟧
⟦IF|dating_01_b⟧
Narrador: El acuerdo anterior sigue vigente: Solo se registra la invitación aceptada de verdad.
⟦/IF⟧
⟦IF|dating_01_c⟧
Narrador: El acuerdo anterior sigue vigente: Se conservan tu privacidad y tu derecho a abandonar el programa.
⟦/IF⟧
Narrador: Hay tres desayunos en la encimera. Leo esconde una tostada quemada.
Leo: He ganado muchas carreras. Es la primera vez que me derrota una tostadora.
Oliver: Por lo menos no quemaste el café.
Chloe: Quiero una foto de esto. Es más real que la edición de ayer.
⟦FREE⟧

# SCENE｜Mesa junto a la piscina
⟦BG|bg_c02s02|Mesa junto a la piscina, 10:30; Presentes: Alexander, Natalie; Alexander deja el desayuno cerrado en la mesa común sin ponerle ningún nombre.⟧
⟦TIME|10:30⟧
Narrador: Alexander deja el desayuno cerrado en la mesa común sin ponerle ningún nombre.
Natalie: Quieren que nos peleemos por alguien. Yo prefiero comer primero.
Alexander: Yo también. Una conexión real no depende del cronómetro del presentador.
Narrador: Una tarjeta de producción cae al suelo con el viento.
⟦FREE⟧

# SCENE｜Sala común
⟦BG|bg_c02s03|Sala común, 12:00; Presentes: Chloe, Morgan; Chloe recoge la tarjeta y se la lleva al presentador.⟧
⟦TIME|12:00⟧
Narrador: Chloe recoge la tarjeta y se la lleva al presentador.
Morgan: Es una indicación para el equipo, no una obligación de los participantes.
Chloe: Entonces, ¿por qué aparecen nuestros nombres?
Narrador: La tarjeta pide fomentar la competencia durante el desayuno, sin especificar quién debe hacerlo.
⟦SET|dating_02_fact⟧
# CHOICE｜Decidir qué tipo de atención y compañía quieres
#### A｜Aceptar una invitación a desayunar de tu elección
Narrador: El participante podrá convivir contigo según la interacción real.
⟦OPT|A|set:dating_02_a⟧
#### B｜Invitar a desayunar a las demás participantes
Narrador: Se organiza una reunión grupal sin romance obligatorio.
⟦OPT|B|set:dating_02_b⟧
#### C｜Elegir estar a solas
Narrador: Todos respetan tu espacio y continúa el desayuno.
⟦OPT|C|set:dating_02_c⟧
#·
Narrador: Debajo de una bandeja hay una tarjeta de misión tachada.

# CHAPTER 3｜El hombre que perdió la carrera
⟦GOAL|Elegir cómo participar en el desafío de parejas⟧
⟦DONE|flag|dating_03_fact|Conocer la información clave|Narrador: El presentador anuncia los resultados y muestra una tarjeta de premio especial.⟧
⟦DONE|say|Expresar una de estas intenciones: Invitar a Leo a formar equipo; Formar equipo con otra persona; No participar en el desafío; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: El reverso especifica que no habrá grabación pública.⟧

# SCENE｜Zona de desafíos de la playa
⟦BG|bg_c03s01|Zona de desafíos de la playa, 14:00; Presentes: Leo, Sienna, Morgan; Hay un circuito de relevos para dos personas. El presentador explica las reglas.⟧
⟦TIME|14:00⟧
⟦IF|dating_02_a⟧
Narrador: El acuerdo anterior sigue vigente: El participante podrá convivir contigo según la interacción real.
⟦/IF⟧
⟦IF|dating_02_b⟧
Narrador: El acuerdo anterior sigue vigente: Se organiza una reunión grupal sin romance obligatorio.
⟦/IF⟧
⟦IF|dating_02_c⟧
Narrador: El acuerdo anterior sigue vigente: Todos respetan tu espacio y continúa el desayuno.
⟦/IF⟧
Narrador: Hay un circuito de relevos para dos personas. El presentador explica las reglas.
Leo: Me encantaría ganar, pero me importa más saber con quién quieres estar en el equipo.
Sienna: Por fin alguien recuerda que no es obligatorio emparejarse.
Morgan: Si no participan, no perderán su lugar en el programa.
⟦FREE⟧

# SCENE｜Puesto de suministros
⟦BG|bg_c03s02|Puesto de suministros, 15:30; Presentes: Leo, Chloe; Al equipo de Leo le falta una bandera. Chloe señala las dunas.⟧
⟦TIME|15:30⟧
Narrador: Al equipo de Leo le falta una bandera. Chloe señala las dunas.
Leo: Si voy a buscarla ahora, otro equipo podría ganar.
Narrador: Recupera la bandera, la entrega y pide que reinicien el cronómetro de forma justa.
Leo: Prefiero perder contra un rival de verdad.
⟦FREE⟧

# SCENE｜Podio de la isla
⟦BG|bg_c03s03|Podio de la isla, 17:00; Presentes: Morgan, Leo, Natalie; El presentador anuncia los resultados y muestra una tarjeta de premio especial.⟧
⟦TIME|17:00⟧
Narrador: El presentador anuncia los resultados y muestra una tarjeta de premio especial.
Morgan: El ganador puede invitar a alguien a una cita privada. La otra persona puede negarse.
Natalie: El premio no es una persona, sino la posibilidad de invitarla.
Narrador: El reverso especifica que no habrá grabación pública.
⟦SET|dating_03_fact⟧
# CHOICE｜Elegir cómo participar en el desafío de parejas
#### A｜Invitar a Leo a formar equipo
Narrador: El resultado depende de su desempeño real.
⟦OPT|A|set:dating_03_a⟧
#### B｜Formar equipo con otra persona
Narrador: Leo sigue con su propio equipo.
⟦OPT|B|set:dating_03_b⟧
#### C｜No participar en el desafío
Narrador: Puedes observar o descansar.
⟦OPT|C|set:dating_03_c⟧
#·
Narrador: El premio resulta ser un horario de cita sin cámaras públicas.

# CHAPTER 4｜Una cita sin cámaras
⟦GOAL|Decidir si quieres pasar tiempo en privado⟧
⟦DONE|flag|dating_04_fact|Conocer la información clave|Narrador: Chloe trae un memorando de grabación que está autorizada a consultar.⟧
⟦DONE|say|Expresar una de estas intenciones: Aceptar una cita privada con alguien que elijas; Cambiar a una actividad social pública; Rechazar todas las invitaciones; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Una de las instrucciones tiene un código todavía desconocido: E-07.⟧

# SCENE｜Tablero de horarios
⟦BG|bg_c04s01|Tablero de horarios, 10:00; Presentes: Morgan, Alexander; El presentador muestra los horarios opcionales con y sin grabación.⟧
⟦TIME|10:00⟧
⟦IF|dating_03_a⟧
Narrador: El acuerdo anterior sigue vigente: El resultado depende de su desempeño real.
⟦/IF⟧
⟦IF|dating_03_b⟧
Narrador: El acuerdo anterior sigue vigente: Leo sigue con su propio equipo.
⟦/IF⟧
⟦IF|dating_03_c⟧
Narrador: El acuerdo anterior sigue vigente: Puedes observar o descansar.
⟦/IF⟧
Narrador: El presentador muestra los horarios opcionales con y sin grabación.
Alexander: Hay una entrevista que me daría mucha publicidad. Puedo renunciar a ella.
Morgan: ¿Seguro? Es el horario estelar.
Alexander: Seguro. Pero ella decide si acepta mi invitación.
⟦FREE⟧

# SCENE｜Terraza privada frente al mar
⟦BG|bg_c04s02|Terraza privada frente al mar, 16:00; Presentes: Alexander; Solo hay té, brisa marina y dos sillas. No hay cámaras públicas.⟧
⟦TIME|16:00⟧
Narrador: Solo hay té, brisa marina y dos sillas. No hay cámaras públicas.
Alexander: No voy a pedirte que conviertas una conversación privada en contenido.
Narrador: Aparta el horario de la entrevista de la mesa.
Alexander: Si no quieres hablar de romance, cuéntame qué quieres hacer de verdad.
⟦FREE⟧

# SCENE｜Detrás del escenario
⟦BG|bg_c04s03|Detrás del escenario, 19:00; Presentes: Chloe, Morgan; Chloe trae un memorando de grabación que está autorizada a consultar.⟧
⟦TIME|19:00⟧
Narrador: Chloe trae un memorando de grabación que está autorizada a consultar.
Chloe: Pide que algunos participantes pongan cara de celos en ciertas tomas.
Morgan: Son indicaciones de producción, no pruebas de sentimientos reales.
Narrador: Una de las instrucciones tiene un código todavía desconocido: E-07.
⟦SET|dating_04_fact⟧
# CHOICE｜Decidir si quieres pasar tiempo en privado
#### A｜Aceptar una cita privada con alguien que elijas
Narrador: La cita se organiza con tu consentimiento; no establece una relación automáticamente.
⟦OPT|A|set:dating_04_a⟧
#### B｜Cambiar a una actividad social pública
Narrador: Se mantienen los límites y las reglas de grabación.
⟦OPT|B|set:dating_04_b⟧
#### C｜Rechazar todas las invitaciones
Narrador: Conservas el descanso y futuras oportunidades.
⟦OPT|C|set:dating_04_c⟧
#·
Narrador: Un registro de audio indica que producción pidió a ciertos participantes fingir reacciones.

# CHAPTER 5｜Tu pasado sale a la luz
⟦GOAL|Decidir si quieres hacer pública tu historia con Damien⟧
⟦DONE|flag|dating_05_fact|Conocer la información clave|Narrador: Natalie abre el contrato en la cláusula de autorización de datos privados.⟧
⟦DONE|say|Expresar una de estas intenciones: Aceptar una explicación limitada; Pedir que retiren la información privada; No responder sobre tu vida privada; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Morgan guarda el sobre en un expediente confidencial hasta contar con ambos consentimientos.⟧

# SCENE｜Zona de entrevistas
⟦BG|bg_c05s01|Zona de entrevistas, 09:00; Presentes: Morgan, Damien, Vivian; Una foto de ustedes dos de hace tres años aparece antes de que el presentador hable.⟧
⟦TIME|09:00⟧
⟦IF|dating_04_a⟧
Narrador: El acuerdo anterior sigue vigente: La cita se organiza con tu consentimiento; no establece una relación automáticamente.
⟦/IF⟧
⟦IF|dating_04_b⟧
Narrador: El acuerdo anterior sigue vigente: Se mantienen los límites y las reglas de grabación.
⟦/IF⟧
⟦IF|dating_04_c⟧
Narrador: El acuerdo anterior sigue vigente: Conservas el descanso y futuras oportunidades.
⟦/IF⟧
Narrador: Una foto de ustedes dos de hace tres años aparece antes de que el presentador hable.
Damien: Esa foto no está entre las cosas que autoricé publicar.
Vivian: El público quiere saber de su pasado.
Morgan: El interés no es autorización. Detengan la reproducción.
⟦FREE⟧

# SCENE｜Pasillo lateral de la villa
⟦BG|bg_c05s02|Pasillo lateral de la villa, 11:00; Presentes: Damien; Damien devuelve el micrófono y se detiene a unos pasos de ti.⟧
⟦TIME|11:00⟧
Narrador: Damien devuelve el micrófono y se detiene a unos pasos de ti.
Damien: Esa relación no es una historia que pueda contar por ti.
Narrador: Saca del bolsillo una carta llena de dobleces.
Damien: Hay algo de aquella época que quisiera explicar. No tiene que ser frente a las cámaras.
⟦FREE⟧

# SCENE｜Sala de producción
⟦BG|bg_c05s03|Sala de producción, 16:00; Presentes: Vivian, Morgan, Natalie; Natalie abre el contrato en la cláusula de autorización de datos privados.⟧
⟦TIME|16:00⟧
Narrador: Natalie abre el contrato en la cláusula de autorización de datos privados.
Natalie: Si pueden publicar el pasado de cualquiera, todos tenemos un problema.
Vivian: Revisaremos las autorizaciones originales.
Narrador: Morgan guarda el sobre en un expediente confidencial hasta contar con ambos consentimientos.
⟦SET|dating_05_fact⟧
# CHOICE｜Decidir si quieres hacer pública tu historia con Damien
#### A｜Aceptar una explicación limitada
Narrador: Solo se publica lo que autorices.
⟦OPT|A|set:dating_05_a⟧
#### B｜Pedir que retiren la información privada
Narrador: Producción revisa el contenido y conserva los registros.
⟦OPT|B|set:dating_05_b⟧
#### C｜No responder sobre tu vida privada
Narrador: El programa usa otras actividades sin atribuirte sentimientos.
⟦OPT|C|set:dating_05_c⟧
#·
Narrador: Damien lleva al estudio una carta de hace tres años que nunca envió.

# CHAPTER 6｜La carta que tu ex nunca envió
⟦GOAL|Decidir si quieres saber por qué terminó la relación⟧
⟦DONE|flag|dating_06_fact|Conocer la información clave|Narrador: Damien devuelve la carta al sobre y deja una copia para comprobarla.⟧
⟦DONE|say|Expresar una de estas intenciones: Escuchar la explicación de Damien; Pedir pruebas escritas; No volver al pasado; u otra alternativa igualmente viable.|Expresar tu intención|Damien: No tienes que perdonarme nunca. Respetaré lo que decidas.⟧

# SCENE｜Banca junto al mar
⟦BG|bg_c06s01|Banca junto al mar, 08:00; Presentes: Damien; Las olas golpean las rocas. Damien sostiene el sobre de anoche.⟧
⟦TIME|08:00⟧
⟦IF|dating_05_a⟧
Narrador: El acuerdo anterior sigue vigente: Solo se publica lo que autorices.
⟦/IF⟧
⟦IF|dating_05_b⟧
Narrador: El acuerdo anterior sigue vigente: Producción revisa el contenido y conserva los registros.
⟦/IF⟧
⟦IF|dating_05_c⟧
Narrador: El acuerdo anterior sigue vigente: El programa usa otras actividades sin atribuirte sentimientos.
⟦/IF⟧
Narrador: Las olas golpean las rocas. Damien sostiene el sobre de anoche.
Damien: Creí que ya habías decidido mudarte, así que terminé contigo primero.
Damien: Ni siquiera te pregunté. Fue un error mío.
Narrador: Deja el sobre entre los dos, sin ponértelo en la mano.
⟦FREE⟧

# SCENE｜Biblioteca
⟦BG|bg_c06s02|Biblioteca, 14:00; Presentes: Damien, Oliver; Oliver prepara el equipo para verificar el correo y deja los registros ante Damien.⟧
⟦TIME|14:00⟧
Narrador: Oliver prepara el equipo para verificar el correo y deja los registros ante Damien.
Damien: Lo que recibí fue un mensaje reenviado. No venía de ti.
Oliver: Podemos comprobar el origen y la fecha. Los sentimientos no se demuestran con deducciones.
Narrador: La fecha de la carta no coincide con la del aviso.
⟦FREE⟧

# SCENE｜Jardín de la villa
⟦BG|bg_c06s03|Jardín de la villa, 18:00; Presentes: Damien; Damien devuelve la carta al sobre y deja una copia para comprobarla.⟧
⟦TIME|18:00⟧
Narrador: Damien devuelve la carta al sobre y deja una copia para comprobarla.
Damien: Pensé que irme primero dolería menos. Solo conseguí hacerle daño a alguien más.
Narrador: A lo lejos se oye a los demás preparar la cena.
Damien: No tienes que perdonarme nunca. Respetaré lo que decidas.
⟦SET|dating_06_fact⟧
# CHOICE｜Decidir si quieres saber por qué terminó la relación
#### A｜Escuchar la explicación de Damien
Narrador: Puede contar lo que sabe sin presuponer reconciliación.
⟦OPT|A|set:dating_06_a⟧
#### B｜Pedir pruebas escritas
Narrador: La carta original queda disponible para una revisión autorizada.
⟦OPT|B|set:dating_06_b⟧
#### C｜No volver al pasado
Narrador: Damien deja de insistir y mantiene el trato habitual.
⟦OPT|C|set:dating_06_c⟧
#·
Narrador: La fecha de la carta es anterior al aviso erróneo de mudanza que recibió Damien.

# CHAPTER 7｜El regalo anónimo más costoso
⟦GOAL|Aclarar quién es Alexander y los límites de los regalos⟧
⟦DONE|flag|dating_07_fact|Conocer la información clave|Narrador: Alexander deja la caja en la exhibición pública y solo trae un menú.⟧
⟦DONE|say|Expresar una de estas intenciones: Preguntar por su fortuna y su inversión; Rechazar el regalo sin cortar el trato; Terminar el contacto privado; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Detrás del menú está el informe actualizado de accionistas.⟧

# SCENE｜Recepción de la villa
⟦BG|bg_c07s01|Recepción de la villa, 10:00; Presentes: Sienna, Alexander; Una caja de regalo anónima llega a recepción, sin destinatario.⟧
⟦TIME|10:00⟧
⟦IF|dating_06_a⟧
Narrador: El acuerdo anterior sigue vigente: Puede contar lo que sabe sin presuponer reconciliación.
⟦/IF⟧
⟦IF|dating_06_b⟧
Narrador: El acuerdo anterior sigue vigente: La carta original queda disponible para una revisión autorizada.
⟦/IF⟧
⟦IF|dating_06_c⟧
Narrador: El acuerdo anterior sigue vigente: Damien deja de insistir y mantiene el trato habitual.
⟦/IF⟧
Narrador: Una caja de regalo anónima llega a recepción, sin destinatario.
Sienna: Esa marca tiene seis meses de espera para pedidos especiales.
Alexander: Es una pieza de exhibición del patrocinador, no un regalo personal.
Narrador: Pide al equipo conservar los datos del envío y la propiedad.
⟦FREE⟧

# SCENE｜Sala de negocios de la isla
⟦BG|bg_c07s02|Sala de negocios de la isla, 14:00; Presentes: Alexander, Natalie; Natalie consulta información pública de los inversionistas.⟧
⟦TIME|14:00⟧
Narrador: Natalie consulta información pública de los inversionistas.
Natalie: ¿Tu fondo tiene acciones del canal?
Alexander: Indirectamente. No participé en la selección antes de venir.
Narrador: Deja su declaración de conflicto de intereses en la mesa.
⟦FREE⟧

# SCENE｜Terraza
⟦BG|bg_c07s03|Terraza, 19:00; Presentes: Alexander; Alexander deja la caja en la exhibición pública y solo trae un menú.⟧
⟦TIME|19:00⟧
Narrador: Alexander deja la caja en la exhibición pública y solo trae un menú.
Alexander: Sé que el dinero a veces dificulta decir que no.
Alexander: Quiero que rechazarme sea tan fácil como rechazar a cualquiera.
Narrador: Detrás del menú está el informe actualizado de accionistas.
⟦SET|dating_07_fact⟧
# CHOICE｜Aclarar quién es Alexander y los límites de los regalos
#### A｜Preguntar por su fortuna y su inversión
Narrador: Alexander comparte información pública y verificable.
⟦OPT|A|set:dating_07_a⟧
#### B｜Rechazar el regalo sin cortar el trato
Narrador: Se devuelve el regalo sin cambiar la relación.
⟦OPT|B|set:dating_07_b⟧
#### C｜Terminar el contacto privado
Narrador: Alexander respeta la distancia y conserva sus obligaciones de transparencia.
⟦OPT|C|set:dating_07_c⟧
#·
Narrador: El apellido de Alexander aparece en el organigrama de accionistas de la productora.

# CHAPTER 8｜La protagonista de su novela
⟦GOAL|Decidir si quieres conocer la inspiración de Oliver⟧
⟦DONE|flag|dating_08_fact|Conocer la información clave|Narrador: Natalie compara la fecha de la convocatoria con la del cartel.⟧
⟦DONE|say|Expresar una de estas intenciones: Preguntar por el encuentro y su escritura; Pedir que deje de usarte como inspiración; No hablar de asuntos personales; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Espera tu respuesta.⟧

# SCENE｜Zona de lectura
⟦BG|bg_c08s01|Zona de lectura, 10:00; Presentes: Oliver, Chloe; Chloe toma una copia anticipada de la novela y nota un hábito familiar.⟧
⟦TIME|10:00⟧
⟦IF|dating_07_a⟧
Narrador: El acuerdo anterior sigue vigente: Alexander comparte información pública y verificable.
⟦/IF⟧
⟦IF|dating_07_b⟧
Narrador: El acuerdo anterior sigue vigente: Se devuelve el regalo sin cambiar la relación.
⟦/IF⟧
⟦IF|dating_07_c⟧
Narrador: El acuerdo anterior sigue vigente: Alexander respeta la distancia y conserva sus obligaciones de transparencia.
⟦/IF⟧
Narrador: Chloe toma una copia anticipada de la novela y nota un hábito familiar.
Chloe: Qué detalle tan específico tiene la protagonista. ¿De dónde salió?
Oliver: Asistí a una lectura pública. Alguien hizo que recordara un detalle.
Narrador: Cierra el libro sin describir más a esa persona.
⟦FREE⟧

# SCENE｜Rincón de lectura al aire libre
⟦BG|bg_c08s02|Rincón de lectura al aire libre, 15:00; Presentes: Oliver; Oliver separa el cartel del acto público de sus notas personales.⟧
⟦TIME|15:00⟧
Narrador: Oliver separa el cartel del acto público de sus notas personales.
Oliver: Recuerdo una pregunta que hiciste. Eso no significa que conozca tu vida.
Oliver: El personaje es ficticio. Si algo te incomoda, lo resolveré.
Narrador: Guarda el manuscrito inédito en la carpeta.
⟦FREE⟧

# SCENE｜Mesa común
⟦BG|bg_c08s03|Mesa común, 19:00; Presentes: Oliver, Natalie; Natalie compara la fecha de la convocatoria con la del cartel.⟧
⟦TIME|19:00⟧
Narrador: Natalie compara la fecha de la convocatoria con la del cartel.
Natalie: Así que solicitaste entrar poco después de aquella lectura.
Oliver: Sí. Quería conocer gente real, no terminar una novela.
Narrador: Espera tu respuesta.
⟦SET|dating_08_fact⟧
# CHOICE｜Decidir si quieres conocer la inspiración de Oliver
#### A｜Preguntar por el encuentro y su escritura
Narrador: Oliver explica el encuentro público y los límites de su creación.
⟦OPT|A|set:dating_08_a⟧
#### B｜Pedir que deje de usarte como inspiración
Narrador: Reconoce el límite y revisa su trabajo futuro.
⟦OPT|B|set:dating_08_b⟧
#### C｜No hablar de asuntos personales
Narrador: Se conserva la convivencia normal.
⟦OPT|C|set:dating_08_c⟧
#·
Narrador: La fecha del encuentro en el manuscrito es menos de una semana anterior a la convocatoria del programa.

# CHAPTER 9｜El actor secreto
⟦GOAL|Resolver el contrato de Ethan y la confianza personal⟧
⟦DONE|flag|dating_09_fact|Conocer la información clave|Narrador: Morgan compara el contrato original con la captura de pantalla.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir que se revele el alcance de la misión; Dejar que Ethan se explique en privado; Terminar el contacto privado con Ethan; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: En la última página solo se ve un código y una sección tachada.⟧

# SCENE｜Comedor en directo
⟦BG|bg_c09s01|Comedor en directo, 19:00; Presentes: Ethan, Sienna, Morgan; La pantalla muestra de pronto un contrato interno con la firma de Ethan.⟧
⟦TIME|19:00⟧
⟦IF|dating_08_a⟧
Narrador: El acuerdo anterior sigue vigente: Oliver explica el encuentro público y los límites de su creación.
⟦/IF⟧
⟦IF|dating_08_b⟧
Narrador: El acuerdo anterior sigue vigente: Reconoce el límite y revisa su trabajo futuro.
⟦/IF⟧
⟦IF|dating_08_c⟧
Narrador: El acuerdo anterior sigue vigente: Se conserva la convivencia normal.
⟦/IF⟧
Narrador: La pantalla muestra de pronto un contrato interno con la firma de Ethan.
Sienna: ¿Todo lo que dijiste era actuación?
Ethan: Algunas cosas eran indicaciones. Otras no. Pero mi palabra no basta para demostrarlo.
Morgan: Corten la transmisión. Hay que verificar el documento.
⟦FREE⟧

# SCENE｜Pasillo de los vestidores
⟦BG|bg_c09s02|Pasillo de los vestidores, 20:00; Presentes: Ethan; Ethan se quita los accesorios de su vestuario y deja una copia del contrato en la banca.⟧
⟦TIME|20:00⟧
Narrador: Ethan se quita los accesorios de su vestuario y deja una copia del contrato en la banca.
Ethan: Creía que actuar bien era conseguir que el público se lo creyera.
Ethan: Tienes derecho a dudar de mí y a no volver a salir conmigo.
Narrador: Deja libre la salida del pasillo.
⟦FREE⟧

# SCENE｜Sala de revisión contractual
⟦BG|bg_c09s03|Sala de revisión contractual, 21:00; Presentes: Morgan, Ethan, Vivian; Morgan compara el contrato original con la captura de pantalla.⟧
⟦TIME|21:00⟧
Narrador: Morgan compara el contrato original con la captura de pantalla.
Vivian: Algunas cláusulas comerciales no pueden emitirse, pero sí revisarse por un tercero.
Ethan: Que las revise. No voy a usar la confidencialidad para obligar a nadie a confiar en mí.
Narrador: En la última página solo se ve un código y una sección tachada.
⟦SET|dating_09_fact⟧
# CHOICE｜Resolver el contrato de Ethan y la confianza personal
#### A｜Pedir que se revele el alcance de la misión
Narrador: Un representante neutral revisa el contrato respetando la privacidad.
⟦OPT|A|set:dating_09_a⟧
#### B｜Dejar que Ethan se explique en privado
Narrador: Tú conservas el control de las decisiones sobre la relación.
⟦OPT|B|set:dating_09_b⟧
#### C｜Terminar el contacto privado con Ethan
Narrador: Él deja de invitarte y continúa la revisión legal.
⟦OPT|C|set:dating_09_c⟧
#·
Narrador: La última página del contrato está censurada casi por completo.

# CHAPTER 10｜La alianza secreta de las mujeres
⟦GOAL|Elegir cómo colaborar con las demás participantes⟧
⟦DONE|flag|dating_10_fact|Conocer la información clave|Narrador: Morgan recibe las solicitudes firmadas para revisar el material.⟧
⟦DONE|say|Expresar una de estas intenciones: Sumarte a la revisión conjunta; Resolver tus asuntos por separado; No intervenir por ahora; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: La imagen se detiene en una respuesta completa que había sido omitida.⟧

# SCENE｜Sala de las participantes
⟦BG|bg_c10s01|Sala de las participantes, 10:00; Presentes: Sienna, Chloe, Natalie; Chloe proyecta varios clips editados en la pared.⟧
⟦TIME|10:00⟧
⟦IF|dating_09_a⟧
Narrador: El acuerdo anterior sigue vigente: Un representante neutral revisa el contrato respetando la privacidad.
⟦/IF⟧
⟦IF|dating_09_b⟧
Narrador: El acuerdo anterior sigue vigente: Tú conservas el control de las decisiones sobre la relación.
⟦/IF⟧
⟦IF|dating_09_c⟧
Narrador: El acuerdo anterior sigue vigente: Él deja de invitarte y continúa la revisión legal.
⟦/IF⟧
Narrador: Chloe proyecta varios clips editados en la pared.
Sienna: Transformaron mis ganas de ganar el premio en odio hacia las demás mujeres.
Natalie: Quiero ganar, sí. No acepté que me convirtieran en la villana.
Chloe: Podemos pedir juntas el material original.
⟦FREE⟧

# SCENE｜Cocina común
⟦BG|bg_c10s02|Cocina común, 14:00; Presentes: Sienna, Leo; Sienna deja fruta cortada en el centro de la mesa.⟧
⟦TIME|14:00⟧
Narrador: Sienna deja fruta cortada en el centro de la mesa.
Leo: Hoy no pareces tener ganas de dar entrevistas.
Sienna: Prefiero asegurarme de que no conviertan mis palabras en otra historia.
Narrador: Leo asiente sin exigirle que tome partido.
⟦FREE⟧

# SCENE｜Exterior del archivo de edición
⟦BG|bg_c10s03|Exterior del archivo de edición, 17:00; Presentes: Chloe, Morgan; Morgan recibe las solicitudes firmadas para revisar el material.⟧
⟦TIME|17:00⟧
Narrador: Morgan recibe las solicitudes firmadas para revisar el material.
Chloe: El código de tiempo de este original no coincide con lo que salió anoche.
Morgan: Guardaremos el original y verificaremos las autorizaciones.
Narrador: La imagen se detiene en una respuesta completa que había sido omitida.
⟦SET|dating_10_fact⟧
# CHOICE｜Elegir cómo colaborar con las demás participantes
#### A｜Sumarte a la revisión conjunta
Narrador: Cada participante entrega información voluntariamente y conserva su privacidad.
⟦OPT|A|set:dating_10_a⟧
#### B｜Resolver tus asuntos por separado
Narrador: El grupo respeta tu elección y comparte información pública.
⟦OPT|B|set:dating_10_b⟧
#### C｜No intervenir por ahora
Narrador: Conservas la posibilidad de observar o participar después.
⟦OPT|C|set:dating_10_c⟧
#·
Narrador: Chloe encuentra una grabación original nunca emitida.

# CHAPTER 11｜Cuando todo el país se equivoca
⟦GOAL|Decidir cómo responder al montaje engañoso y la reacción pública⟧
⟦DONE|flag|dating_11_fact|Conocer la información clave|Narrador: En la lista de avances aparece un video incompleto titulado Traición final.⟧
⟦DONE|say|Expresar una de estas intenciones: Exigir una corrección completa; Publicar una declaración propia y limitada; No responder a la polémica; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: La fecha de creación es anterior a la llegada de todos los participantes.⟧

# SCENE｜Sala audiovisual
⟦BG|bg_c11s01|Sala audiovisual, 09:00; Presentes: Chloe, Morgan; Un clip engañoso aparece en pantalla entre comentarios contradictorios.⟧
⟦TIME|09:00⟧
⟦IF|dating_10_a⟧
Narrador: El acuerdo anterior sigue vigente: Cada participante entrega información voluntariamente y conserva su privacidad.
⟦/IF⟧
⟦IF|dating_10_b⟧
Narrador: El acuerdo anterior sigue vigente: El grupo respeta tu elección y comparte información pública.
⟦/IF⟧
⟦IF|dating_10_c⟧
Narrador: El acuerdo anterior sigue vigente: Conservas la posibilidad de observar o participar después.
⟦/IF⟧
Narrador: Un clip engañoso aparece en pantalla entre comentarios contradictorios.
Chloe: Faltan cuarenta segundos. Ni siquiera es la conversación completa.
Morgan: Nadie tiene que defenderse ante una cámara en este instante.
Narrador: Un representante independiente conserva la grabación original.
⟦FREE⟧

# SCENE｜Terraza de descanso
⟦BG|bg_c11s02|Terraza de descanso, 13:00; Presentes: Alexander, Leo; Leo dobla el comunicado que le entrega el equipo.⟧
⟦TIME|13:00⟧
Narrador: Leo dobla el comunicado que le entrega el equipo.
Leo: No voy a poner en tu boca palabras que no dijiste.
Alexander: Si quieres una corrección, podemos pedirla por la vía formal.
Narrador: Ninguno responde a las acusaciones por ti.
⟦FREE⟧

# SCENE｜Sala de control
⟦BG|bg_c11s03|Sala de control, 19:00; Presentes: Vivian, Morgan; En la lista de avances aparece un video incompleto titulado Traición final.⟧
⟦TIME|19:00⟧
Narrador: En la lista de avances aparece un video incompleto titulado Traición final.
Vivian: Esto no tenía que publicarse hoy.
Morgan: El problema es que lo hicieron antes de que pasara nada.
Narrador: La fecha de creación es anterior a la llegada de todos los participantes.
⟦SET|dating_11_fact⟧
# CHOICE｜Decidir cómo responder al montaje engañoso y la reacción pública
#### A｜Exigir una corrección completa
Narrador: El contenido se corrige dentro de las autorizaciones de los involucrados.
⟦OPT|A|set:dating_11_a⟧
#### B｜Publicar una declaración propia y limitada
Narrador: Solo incluye lo que decides compartir.
⟦OPT|B|set:dating_11_b⟧
#### C｜No responder a la polémica
Narrador: Mantienes el derecho a reclamar y descansar.
⟦OPT|C|set:dating_11_c⟧
#·
Narrador: Un avance de traición preparado de antemano se publica por error.

# CHAPTER 12｜Se niegan a seguir actuando
⟦GOAL|Decidir si participas en la negociación conjunta⟧
⟦DONE|flag|dating_12_fact|Conocer la información clave|Narrador: Ethan recibe un sobre con el logotipo del programa.⟧
⟦DONE|say|Expresar una de estas intenciones: Unirte a la negociación colectiva; Negociar mediante tu propio representante; Continuar el programa o descansar; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: El sobre lleva el código E-07, igual que la tarjeta anterior.⟧

# SCENE｜Sala de reuniones de producción
⟦BG|bg_c12s01|Sala de reuniones de producción, 10:00; Presentes: Natalie, Sienna, Damien, Morgan; Natalie coloca el acuerdo modificado en la mesa.⟧
⟦TIME|10:00⟧
⟦IF|dating_11_a⟧
Narrador: El acuerdo anterior sigue vigente: El contenido se corrige dentro de las autorizaciones de los involucrados.
⟦/IF⟧
⟦IF|dating_11_b⟧
Narrador: El acuerdo anterior sigue vigente: Solo incluye lo que decides compartir.
⟦/IF⟧
⟦IF|dating_11_c⟧
Narrador: El acuerdo anterior sigue vigente: Mantienes el derecho a reclamar y descansar.
⟦/IF⟧
Narrador: Natalie coloca el acuerdo modificado en la mesa.
Natalie: Podemos seguir grabando, pero debemos saber qué estamos aceptando.
Damien: Firmaré el nuevo acuerdo. No exigiré que todos hagan lo mismo.
Sienna: Quiero quedarme, pero no hacerme famosa humillando a alguien.
⟦FREE⟧

# SCENE｜Zona de reunión junto al mar
⟦BG|bg_c12s02|Zona de reunión junto al mar, 15:00; Presentes: Leo, Oliver, Alexander; Los camarógrafos esperan un horario nuevo; cada participante decide si se suma.⟧
⟦TIME|15:00⟧
Narrador: Los camarógrafos esperan un horario nuevo; cada participante decide si se suma.
Leo: Si hoy no grabamos, me voy a nadar.
Oliver: Quizá así se vean unas vacaciones de verdad.
Alexander: Nadie debe ser obligado a unirse a una acción colectiva.
⟦FREE⟧

# SCENE｜Recepción de producción
⟦BG|bg_c12s03|Recepción de producción, 18:00; Presentes: Ethan, Morgan; Ethan recibe un sobre con el logotipo del programa.⟧
⟦TIME|18:00⟧
Narrador: Ethan recibe un sobre con el logotipo del programa.
Morgan: Puedes pedir que lo revise un representante independiente.
Ethan: Si contradice lo que les prometí a otros, no lo ejecutaré a ciegas.
Narrador: El sobre lleva el código E-07, igual que la tarjeta anterior.
⟦SET|dating_12_fact⟧
# CHOICE｜Decidir si participas en la negociación conjunta
#### A｜Unirte a la negociación colectiva
Narrador: Se proponen condiciones de grabación voluntaria y privacidad.
⟦OPT|A|set:dating_12_a⟧
#### B｜Negociar mediante tu propio representante
Narrador: Tus intereses se tramitan por separado.
⟦OPT|B|set:dating_12_b⟧
#### C｜Continuar el programa o descansar
Narrador: Se conservan las actividades autorizadas y las opciones de salida.
⟦OPT|C|set:dating_12_c⟧
#·
Narrador: Ethan recibe una misión que debe cumplir antes de la declaración final.

# CHAPTER 13｜La última misión secreta
⟦GOAL|Decidir cómo responder a la misión de Ethan y la crisis de confianza⟧
⟦DONE|flag|dating_13_fact|Conocer la información clave|Narrador: Natalie revisa la partida del pago; Morgan registra su origen.⟧
⟦DONE|say|Expresar una de estas intenciones: Pedir que un tercero revele la misión; Escuchar la explicación voluntaria de Ethan; Rechazar toda participación en la misión; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Los beneficiarios del acuerdo todavía no se conocen por completo.⟧

# SCENE｜Sala de revisión contractual
⟦BG|bg_c13s01|Sala de revisión contractual, 11:00; Presentes: Ethan, Morgan; Ethan abre el sobre E-07 y entrega el documento al representante.⟧
⟦TIME|11:00⟧
⟦IF|dating_12_a⟧
Narrador: El acuerdo anterior sigue vigente: Se proponen condiciones de grabación voluntaria y privacidad.
⟦/IF⟧
⟦IF|dating_12_b⟧
Narrador: El acuerdo anterior sigue vigente: Tus intereses se tramitan por separado.
⟦/IF⟧
⟦IF|dating_12_c⟧
Narrador: El acuerdo anterior sigue vigente: Se conservan las actividades autorizadas y las opciones de salida.
⟦/IF⟧
Narrador: Ethan abre el sobre E-07 y entrega el documento al representante.
Ethan: Quieren que le declare mis sentimientos a alguien en la final y después me retracte en público.
Morgan: No es una indicación normal de actuación. La otra persona tiene derecho a negarse.
Narrador: No hay pruebas de que alguien aceptara ser utilizado así.
⟦FREE⟧

# SCENE｜Jardín de la villa
⟦BG|bg_c13s02|Jardín de la villa, 16:00; Presentes: Ethan; Ethan cuelga el vestuario y se queda con una camisa blanca común.⟧
⟦TIME|16:00⟧
Narrador: Ethan cuelga el vestuario y se queda con una camisa blanca común.
Ethan: Puedo renunciar al pago y cancelar la misión formalmente.
Ethan: Pero no voy a usar eso como una razón para que tengas que quererme.
Narrador: Entrega su declaración de cancelación al representante.
⟦FREE⟧

# SCENE｜Sala común
⟦BG|bg_c13s03|Sala común, 19:00; Presentes: Natalie, Morgan; Natalie revisa la partida del pago; Morgan registra su origen.⟧
⟦TIME|19:00⟧
Narrador: Natalie revisa la partida del pago; Morgan registra su origen.
Natalie: No salió del presupuesto normal de producción.
Morgan: Proviene de un acuerdo de inversión distinto.
Narrador: Los beneficiarios del acuerdo todavía no se conocen por completo.
⟦SET|dating_13_fact⟧
# CHOICE｜Decidir cómo responder a la misión de Ethan y la crisis de confianza
#### A｜Pedir que un tercero revele la misión
Narrador: Se verifica el contenido y se conservan las pruebas.
⟦OPT|A|set:dating_13_a⟧
#### B｜Escuchar la explicación voluntaria de Ethan
Narrador: Se registra su elección real sin dar por hecho tu perdón.
⟦OPT|B|set:dating_13_b⟧
#### C｜Rechazar toda participación en la misión
Narrador: Tu interacción privada no puede usarse como material de la misión.
⟦OPT|C|set:dating_13_c⟧
#·
Narrador: El pago procede de una inversión especial en el programa.

# CHAPTER 14｜El premio o los sentimientos reales
⟦GOAL|Decidir cómo tratar la grabación final y el premio⟧
⟦DONE|flag|dating_14_fact|Conocer la información clave|Narrador: Morgan pone una invitación en blanco sobre la mesa.⟧
⟦DONE|say|Expresar una de estas intenciones: Participar en una final voluntaria revisada; Pedir que el premio no dependa del romance; Retirarte de la final; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Las luces siguen encendidas, pero las cámaras ya no siguen a todos.⟧

# SCENE｜Sala de revisión de inversiones
⟦BG|bg_c14s01|Sala de revisión de inversiones, 10:00; Presentes: Alexander, Natalie, Morgan; La declaración de Alexander descansa junto al acuerdo de inversión.⟧
⟦TIME|10:00⟧
⟦IF|dating_13_a⟧
Narrador: El acuerdo anterior sigue vigente: Se verifica el contenido y se conservan las pruebas.
⟦/IF⟧
⟦IF|dating_13_b⟧
Narrador: El acuerdo anterior sigue vigente: Se registra su elección real sin dar por hecho tu perdón.
⟦/IF⟧
⟦IF|dating_13_c⟧
Narrador: El acuerdo anterior sigue vigente: Tu interacción privada no puede usarse como material de la misión.
⟦/IF⟧
Narrador: La declaración de Alexander descansa junto al acuerdo de inversión.
Alexander: Tener acciones no significa conocer todas las decisiones. Acepto que me investiguen.
Natalie: El problema es que planearon una traición para subir la audiencia.
Morgan: No se usará material privado sin permiso en la final.
⟦FREE⟧

# SCENE｜Comedor de la isla
⟦BG|bg_c14s02|Comedor de la isla, 17:00; Presentes: Vivian, Sienna, Chloe; El podio se sustituye por mesas de libre elección.⟧
⟦TIME|17:00⟧
Narrador: El podio se sustituye por mesas de libre elección.
Vivian: La actividad final ya no exigirá que nadie se empareje.
Sienna: Por fin puedo vestirme como quiera sin interpretar a la mala de otro cuento.
Chloe: Nosotras decidimos qué recuerdos conservar.
⟦FREE⟧

# SCENE｜Playa al atardecer
⟦BG|bg_c14s03|Playa al atardecer, 19:00; Presentes: Morgan, Oliver; Morgan pone una invitación en blanco sobre la mesa.⟧
⟦TIME|19:00⟧
Narrador: Morgan pone una invitación en blanco sobre la mesa.
Morgan: Mañana puedes declarar tus sentimientos o simplemente despedirte.
Oliver: Algunas relaciones no necesitan respuesta en plena transmisión.
Narrador: Las luces siguen encendidas, pero las cámaras ya no siguen a todos.
⟦SET|dating_14_fact⟧
# CHOICE｜Decidir cómo tratar la grabación final y el premio
#### A｜Participar en una final voluntaria revisada
Narrador: Solo se usa el contenido que autorices expresamente.
⟦OPT|A|set:dating_14_a⟧
#### B｜Pedir que el premio no dependa del romance
Narrador: Un tercero revisa las condiciones alternativas.
⟦OPT|B|set:dating_14_b⟧
#### C｜Retirarte de la final
Narrador: Conservas tus derechos contractuales de pago y salida.
⟦OPT|C|set:dating_14_c⟧
#·
Narrador: La declaración final se convierte en una cena de asistencia voluntaria.

# CHAPTER 15｜Cuando se apagan las cámaras
⟦GOAL|Elegir tu vida después del programa⟧
⟦DONE|flag|dating_15_fact|Conocer la información clave|Narrador: Un barco espera para regresar a la ciudad. Morgan recoge las confirmaciones de viaje.⟧
⟦DONE|say|Expresar una de estas intenciones: Seguir conociendo a alguien que también lo desee; Seguir soltera y desarrollar amistades o una carrera; Mantener las opciones abiertas o iniciar otra temporada; u otra alternativa igualmente viable.|Expresar tu intención|Morgan: Tú decides la próxima parada.⟧

# SCENE｜Cena de despedida
⟦BG|bg_c15s01|Cena de despedida, 19:00; Presentes: Cinco hombres, tres mujeres, Morgan; Cada participante decide si comparte sus datos de contacto.⟧
⟦TIME|19:00⟧
⟦IF|dating_14_a⟧
Narrador: El acuerdo anterior sigue vigente: Solo se usa el contenido que autorices expresamente.
⟦/IF⟧
⟦IF|dating_14_b⟧
Narrador: El acuerdo anterior sigue vigente: Un tercero revisa las condiciones alternativas.
⟦/IF⟧
⟦IF|dating_14_c⟧
Narrador: El acuerdo anterior sigue vigente: Conservas tus derechos contractuales de pago y salida.
⟦/IF⟧
Narrador: Cada participante decide si comparte sus datos de contacto.
Leo: Quiero otra cita. Y no porque sea el último episodio.
Alexander: Una promesa solo vale si los dos la aceptan.
Damien: Aunque sea una despedida, quiero hacerla bien esta vez.
Narrador: Oliver y Ethan conservan las invitaciones que aún no enviaron.
⟦FREE⟧

# SCENE｜Porche de la villa
⟦BG|bg_c15s02|Porche de la villa, 21:00; Presentes: Chloe, Sienna, Natalie; Los participantes preparan el equipaje sin una cuenta regresiva.⟧
⟦TIME|21:00⟧
Narrador: Los participantes preparan el equipaje sin una cuenta regresiva.
Chloe: Podemos organizar nuestro próximo viaje por nuestra cuenta.
Natalie: O volver a lo nuestro. Catorce días no son toda una vida.
Sienna: Esta vez cada quien decide qué fotos guarda.
⟦FREE⟧

# SCENE｜Muelle de la isla
⟦BG|bg_c15s03|Muelle de la isla, 22:00; Presentes: Morgan; Un barco espera para regresar a la ciudad. Morgan recoge las confirmaciones de viaje.⟧
⟦TIME|22:00⟧
Narrador: Un barco espera para regresar a la ciudad. Morgan recoge las confirmaciones de viaje.
Morgan: El programa terminó. No queda una pregunta romántica que debas responder.
Narrador: Se conservan los vínculos reales, las decisiones de privacidad y los conflictos pendientes.
Morgan: Tú decides la próxima parada.
⟦SET|dating_15_fact⟧
# CHOICE｜Elegir tu vida después del programa
#### A｜Seguir conociendo a alguien que también lo desee
Narrador: Se habilitan citas voluntarias y compañía cotidiana.
⟦OPT|A|set:dating_15_a⟧
#### B｜Seguir soltera y desarrollar amistades o una carrera
Narrador: Se habilitan eventos de vida independiente.
⟦OPT|B|set:dating_15_b⟧
#### C｜Mantener las opciones abiertas o iniciar otra temporada
Narrador: Se conserva la historia; otra partida requiere un guardado separado.
⟦OPT|C|set:dating_15_c⟧
#·
Narrador: Se apaga la última luz de la isla. La vida real apenas empieza.

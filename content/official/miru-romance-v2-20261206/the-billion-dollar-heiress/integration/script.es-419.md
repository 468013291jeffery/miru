# CHAPTER 1｜El entrevistador de ayer
⟦ORIENT|bg⟧
⟦SET|native_v2⟧
⟦SET|authored~miru_romance_v33⟧
⟦CHAR|你|f|26|f2|Player⟧
⟦CHAR|Adrian|m|35|m2|Adrian⟧
⟦CHAR|Julian|m|29|m2|Julian⟧
⟦CHAR|Dante|m|28|m2|Dante⟧
⟦CHAR|Noah|m|25|m2|Noah⟧
⟦SET|cast_all⟧
⟦GOAL|Decidir cómo manejar la herencia inesperada⟧
⟦DONE|flag|heiress_01_fact|Conocer la información clave|Narrador: Las luces de la ciudad se encienden tras los ventanales. Sobre el escritorio hay una vieja grabadora.⟧
⟦DONE|say|Expresar una de estas intenciones: Aceptar los bienes y pedir un inventario completo; Solicitar una revisión jurídica independiente; Posponer la firma para conocer la situación; u otra alternativa igualmente viable.|Expresar tu intención|Adrian: Conozco parte de la historia. Puedes preguntarme o averiguarlo por tu cuenta.⟧

# SCENE｜Vestíbulo de contratación del grupo
⟦BG|bg_c01s01|Vest%C3%ADbulo%20de%20contrataci%C3%B3n%20del%20grupo⟧
⟦TIME|09%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：La persona que te rechazó ayer sigue en el mismo escritorio. Tu currículum todavía está allí.
Responsable：Lo siento, la vacante ya está cubierta.
Adrian：Vuelva a mirar su nombre. Es la legítima heredera del grupo.
旁白：El responsable se levanta de golpe y derrama café sobre tu currículum.
Adrian：Tú decides tu agenda de hoy. No le debes explicaciones a nadie.
⟦FREE⟧

# SCENE｜Sala del consejo
⟦BG|bg_c01s02|Sala%20del%20consejo⟧
⟦TIME|11%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Hay una silla vacía al fondo de la larga mesa. La placa lleva grabado tu apellido.
Victoria：Tener dinero no significa estar capacitada para dirigir una empresa.
Julian：Ayer no era lo bastante buena para trabajar aquí. ¿Y hoy les aterra que sea su jefa?
Adrian：Ella no necesita tus halagos para demostrar nada.
Julian：Entonces que me diga ella misma qué quiere.
⟦MG|rv3_the_heiress_mg_01|Chair%20at%20the%20Head⟧
⟦IF|mg_rv3_the_heiress_mg_01_win⟧
旁白：Ordenas los pasos de la entrega. Todavía no se ha firmado nada.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Ático en Manhattan
⟦BG|bg_c01s03|%C3%81tico%20en%20Manhattan⟧
⟦TIME|19%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Las luces de la ciudad se encienden tras los ventanales. Sobre el escritorio hay una vieja grabadora.
Dante：Te la dejó tu padre. No he escuchado la grabación.
Grabación：Hija, uno de estos cuatro hombres arruinó nuestra vida. Otro lo dejó todo por ti.
旁白：Adrian detiene la mano sobre la grabadora y finalmente la desliza hacia ti.
Adrian：Conozco parte de la historia. Puedes preguntarme o averiguarlo por tu cuenta.
⟦SET|heiress_01_fact⟧
# CHOICE｜Decidir cómo manejar la herencia inesperada
#### A｜Aceptar los bienes y pedir un inventario completo
旁白：El abogado inicia la transferencia. Las decisiones sobre el personal se tomarán por separado.
⟦OPT|A|set:heiress_01_a⟧
旁白：Una fotografía antigua se desliza de la grabadora. Un Adrian más joven aparece junto a tu madre.
#### B｜Solicitar una revisión jurídica independiente
旁白：El banco mantiene pendiente la transferencia y concede acceso al revisor externo.
⟦OPT|B|set:heiress_01_b⟧
旁白：Una fotografía antigua se desliza de la grabadora. Un Adrian más joven aparece junto a tu madre.
#### C｜Posponer la firma para conocer la situación
旁白：El patrimonio queda bajo administración y conservas tu derecho a revisarlo.
⟦OPT|C|set:heiress_01_c⟧
旁白：Una fotografía antigua se desliza de la grabadora. Un Adrian más joven aparece junto a tu madre.

# ·

# CHAPTER 2｜Una fortuna de la noche a la mañana
⟦GOAL|Decidir cómo usar la fortuna e investigar la ayuda anónima⟧
⟦DONE|flag|heiress_02_fact|Conocer la información clave|Narrador: Robert trae el libro original de pagos anónimos, con los bordes desgastados.⟧
⟦DONE|say|Expresar una de estas intenciones: Investigar las transferencias anónimas; Preparar un presupuesto personal; Dejar los bienes intactos; u otra alternativa igualmente viable.|Expresar tu intención|Robert: Con tu autorización puedo encargar una auditoría independiente.⟧

# SCENE｜Sala VIP del banco
⟦BG|bg_c02s01|Sala%20VIP%20del%20banco⟧
⟦TIME|10%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
⟦IF|heiress_01_a⟧
旁白：El acuerdo anterior sigue vigente: El abogado inicia la transferencia. Las decisiones sobre el personal se tomarán por separado.
⟦/IF⟧
⟦IF|heiress_01_b⟧
旁白：El acuerdo anterior sigue vigente: El banco mantiene pendiente la transferencia y concede acceso al revisor externo.
⟦/IF⟧
⟦IF|heiress_01_c⟧
旁白：El acuerdo anterior sigue vigente: El patrimonio queda bajo administración y conservas tu derecho a revisarlo.
⟦/IF⟧
旁白：Un empleado separa los inventarios de efectivo y acciones.
Robert：Cuando se liquide la herencia tendrás mil millones en efectivo. Las acciones van aparte.
Adrian：Decide primero cómo quieres vivir. Nadie puede obligarte a dirigir el grupo.
Robert：Hay un registro antiguo. Alguien pagó la renta de una familia durante más de diez años.
⟦FREE⟧

# SCENE｜Probador privado de una boutique
⟦BG|bg_c02s02|Probador%20privado%20de%20una%20boutique⟧
⟦TIME|14%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：La colección de toda la temporada cuelga de los percheros. La cuenta está en blanco.
Eleanor：Compra lo que te guste. No tienes que llevarte toda la tienda para demostrar nada.
旁白：Una empleada te reconoce de ayer, cuando preguntaste por un abrigo rebajado, y se apresura a servir té.
Eleanor：También puedes no comprar nada. El precio no decide tu gusto.
⟦FREE⟧

# SCENE｜Estudio de la finca
⟦BG|bg_c02s03|Estudio%20de%20la%20finca⟧
⟦TIME|20%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Robert trae el libro original de pagos anónimos, con los bordes desgastados.
Robert：Los primeros pagos son anteriores a tu mayoría de edad. Iban a familiares o arrendadores.
Eleanor：Reconozco esos sobres. Los usaba el asistente de tu padre.
Robert：Con tu autorización puedo encargar una auditoría independiente.
⟦MG|rv3_the_heiress_mg_02|The%20Anonymous%20Ledger⟧
⟦IF|mg_rv3_the_heiress_mg_02_win⟧
旁白：Armas el expediente de auditoría. El nombre de quien pagó sigue oculto.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦SET|heiress_02_fact⟧
# CHOICE｜Decidir cómo usar la fortuna e investigar la ayuda anónima
#### A｜Investigar las transferencias anónimas
旁白：El contador empieza a rastrear los pagos.
⟦OPT|A|set:heiress_02_a⟧
旁白：El concepto de las transferencias lleva el nombre de tu madre, pero el del remitente está oculto.
#### B｜Preparar un presupuesto personal
旁白：El banco prepara un presupuesto sin retirar dinero.
⟦OPT|B|set:heiress_02_b⟧
旁白：El concepto de las transferencias lleva el nombre de tu madre, pero el del remitente está oculto.
#### C｜Dejar los bienes intactos
旁白：Se conservan los bienes y el acceso a los registros.
⟦OPT|C|set:heiress_02_c⟧
旁白：El concepto de las transferencias lleva el nombre de tu madre, pero el del remitente está oculto.

# ·

# CHAPTER 3｜La negociación que él aplazó
⟦GOAL|Distinguir la invitación de Julian de sus intereses comerciales⟧
⟦DONE|flag|heiress_03_fact|Conocer la información clave|Narrador: La puesta de sol ilumina su reloj. Separa una invitación a cenar de los documentos de compra.⟧
⟦DONE|say|Expresar una de estas intenciones: Aceptar la invitación personal separada del negocio; Hablar solo de negocios; Rechazar ambas invitaciones; u otra alternativa igualmente viable.|Expresar tu intención|Julian: Si quieres investigar mi pasado, no voy a impedírtelo.⟧

# SCENE｜Cafetería de la esquina
⟦BG|bg_c03s01|Cafeter%C3%ADa%20de%20la%20esquina⟧
⟦TIME|08%3A30⟧
⟦BGM|heiress_bgm_cityglass⟧
⟦IF|heiress_02_a⟧
旁白：El acuerdo anterior sigue vigente: El contador empieza a rastrear los pagos.
⟦/IF⟧
⟦IF|heiress_02_b⟧
旁白：El acuerdo anterior sigue vigente: El banco prepara un presupuesto sin retirar dinero.
⟦/IF⟧
⟦IF|heiress_02_c⟧
旁白：El acuerdo anterior sigue vigente: Se conservan los bienes y el acceso a los registros.
⟦/IF⟧
旁白：Julian, vestido con un traje carísimo, estudia un menú escrito a mano desde una silla de plástico.
Julian：Te debo una mañana normal. Si es que te apetece.
旁白：Su asistente gesticula desde la puerta: está por empezar una reunión internacional.
Julian：Cámbiala de fecha. Esto no tiene nada que ver con que aceptes mi propuesta.
⟦FREE⟧

# SCENE｜Sala de negociación
⟦BG|bg_c03s02|Sala%20de%20negociaci%C3%B3n⟧
⟦TIME|13%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Una moneda de un dólar descansa junto a la propuesta de compra.
Julian：El dólar compra una filial endeudada y yo asumo sus deudas. No te compra a ti.
Robert：Hace falta una valoración independiente. Hoy no hay que firmar.
Julian：No me des mejores condiciones por el desayuno. Quiero que ganes limpiamente.
⟦MG|rv3_the_heiress_mg_03|Keep%20the%20Deal%20Separate⟧
⟦IF|mg_rv3_the_heiress_mg_03_win⟧
旁白：Archivas la invitación de Julian por separado de la adquisición.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Terraza del club privado
⟦BG|bg_c03s03|Terraza%20del%20club%20privado⟧
⟦TIME|18%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：La puesta de sol ilumina su reloj. Separa una invitación a cenar de los documentos de compra.
Julian：El negocio me interesa por ambición. Tú, por curiosidad. Son cosas distintas.
旁白：Debajo del sobre asoma un recorte antiguo sobre una fábrica.
Julian：Si quieres investigar mi pasado, no voy a impedírtelo.
⟦SET|heiress_03_fact⟧
# CHOICE｜Distinguir la invitación de Julian de sus intereses comerciales
#### A｜Aceptar la invitación personal separada del negocio
旁白：La cita se organiza según tus preferencias; las condiciones comerciales siguen independientes.
⟦OPT|A|set:heiress_03_a⟧
旁白：Un recorte de prensa revela que la compañía de Julian compró la fábrica donde trabajaba tu madre.
#### B｜Hablar solo de negocios
旁白：Se deja de lado la invitación y los asesores evalúan la oferta.
⟦OPT|B|set:heiress_03_b⟧
旁白：Un recorte de prensa revela que la compañía de Julian compró la fábrica donde trabajaba tu madre.
#### C｜Rechazar ambas invitaciones
旁白：Julian retira los planes del día sin afectar tus derechos.
⟦OPT|C|set:heiress_03_c⟧
旁白：Un recorte de prensa revela que la compañía de Julian compró la fábrica donde trabajaba tu madre.

# ·

# CHAPTER 4｜El cuadro de un dólar
⟦GOAL|Explorar la historia de Noah con el grupo empresarial⟧
⟦DONE|flag|heiress_04_fact|Conocer la información clave|Narrador: Maya coloca el registro de la exposición sobre la mesa. Un símbolo antiguo aparece tras el marco.⟧
⟦DONE|say|Expresar una de estas intenciones: Comprar el cuadro en las condiciones de Noah; No comprarlo, pero preguntar por su historia; Salir de la galería por ahora; u otra alternativa igualmente viable.|Expresar tu intención|Noah: ¿Hablamos del cuadro o de aquella historia? Las dos cosas están bien.⟧

# SCENE｜Galería independiente
⟦BG|bg_c04s01|Galer%C3%ADa%20independiente⟧
⟦TIME|11%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
⟦IF|heiress_03_a⟧
旁白：El acuerdo anterior sigue vigente: La cita se organiza según tus preferencias; las condiciones comerciales siguen independientes.
⟦/IF⟧
⟦IF|heiress_03_b⟧
旁白：El acuerdo anterior sigue vigente: Se deja de lado la invitación y los asesores evalúan la oferta.
⟦/IF⟧
⟦IF|heiress_03_c⟧
旁白：El acuerdo anterior sigue vigente: Julian retira los planes del día sin afectar tus derechos.
⟦/IF⟧
旁白：Varios coleccionistas rodean el cuadro, pero Noah rechaza una oferta millonaria.
Noah：No se lo lleva quien más paga.
Maya：Acabas de rechazar al comprador más importante de la ciudad.
Noah：Si de verdad te gusta, te lo vendo por un dólar. También puedes decir que no.
⟦FREE⟧

# SCENE｜Taller de la galería
⟦BG|bg_c04s02|Taller%20de%20la%20galer%C3%ADa⟧
⟦TIME|14%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Junto al lienzo a medio secar hay un periódico del año en que cerró la fábrica.
Noah：Mi madre trabajaba allí. Nunca volvió a conseguir un empleo estable.
旁白：Abre el anuncio corporativo y deja visibles los nombres de los directivos.
Noah：No te culpo por los errores de tu padre. Tampoco voy a fingir que no ocurrieron.
⟦FREE⟧

# SCENE｜Trastienda de la galería
⟦BG|bg_c04s03|Trastienda%20de%20la%20galer%C3%ADa⟧
⟦TIME|17%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Maya coloca el registro de la exposición sobre la mesa. Un símbolo antiguo aparece tras el marco.
Noah：Es el de la asociación de ayuda mutua de los trabajadores. Mi madre pertenecía a ella.
Maya：Puedo indicarte dónde consultar los archivos públicos.
Noah：¿Hablamos del cuadro o de aquella historia? Las dos cosas están bien.
⟦MG|rv3_the_heiress_mg_04|Signs%20on%20the%20Frame⟧
⟦IF|mg_rv3_the_heiress_mg_04_win⟧
旁白：Los símbolos coinciden: tienes otra pista para rastrear el colgante.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦SET|heiress_04_fact⟧
# CHOICE｜Explorar la historia de Noah con el grupo empresarial
#### A｜Comprar el cuadro en las condiciones de Noah
旁白：Se registran las condiciones acordadas y la procedencia de la obra.
⟦OPT|A|set:heiress_04_a⟧
旁白：El reverso del marco lleva el mismo símbolo que el antiguo colgante de tu madre.
#### B｜No comprarlo, pero preguntar por su historia
旁白：El cuadro queda en la galería; Noah puede compartir la historia pública.
⟦OPT|B|set:heiress_04_b⟧
旁白：El reverso del marco lleva el mismo símbolo que el antiguo colgante de tu madre.
#### C｜Salir de la galería por ahora
旁白：Se conserva la posibilidad de contacto sin presuponer romance.
⟦OPT|C|set:heiress_04_c⟧
旁白：El reverso del marco lleva el mismo símbolo que el antiguo colgante de tu madre.

# ·

# CHAPTER 5｜Toda la ciudad espera tu baile
⟦GOAL|Decidir los límites sociales y públicos en la gala⟧
⟦DONE|flag|heiress_05_fact|Conocer la información clave|Narrador: Dante reconoce un nombre en el muro de donantes.⟧
⟦DONE|say|Expresar una de estas intenciones: Aceptar una invitación a bailar de tu elección; Asistir por tu cuenta; No asistir o marcharte temprano; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Retira la mano para dejar visible toda la inscripción.⟧

# SCENE｜Vestidor de la finca
⟦BG|bg_c05s01|Vestidor%20de%20la%20finca⟧
⟦TIME|17%3A00⟧
⟦BGM|heiress_bgm_gala⟧
⟦IF|heiress_04_a⟧
旁白：El acuerdo anterior sigue vigente: Se registran las condiciones acordadas y la procedencia de la obra.
⟦/IF⟧
⟦IF|heiress_04_b⟧
旁白：El acuerdo anterior sigue vigente: El cuadro queda en la galería; Noah puede compartir la historia pública.
⟦/IF⟧
⟦IF|heiress_04_c⟧
旁白：El acuerdo anterior sigue vigente: Se conserva la posibilidad de contacto sin presuponer romance.
⟦/IF⟧
旁白：Tres tarjetas de invitación esperan frente al espejo, cada una con una hora y un motivo.
Eleanor：Uno quiere bailar, otro hablar de negocios y otro solo asegurarse de que llegues bien a casa.
旁白：Separa las tarjetas sin ordenarlas por importancia.
Eleanor：Lo importante no es quién esté a tu lado. Es dónde quieres estar tú.
⟦FREE⟧

# SCENE｜Salón de la gala benéfica
⟦BG|bg_c05s02|Sal%C3%B3n%20de%20la%20gala%20ben%C3%A9fica⟧
⟦TIME|20%3A00⟧
⟦BGM|heiress_bgm_gala⟧
旁白：Bajo la lámpara, Julian extiende la mano. Adrian espera en silencio.
Julian：Un baile. Prometo no hablar de acciones.
Adrian：Si prefieres evitar a la prensa, puedo mostrarte una salida tranquila.
Noah：Hay una exposición al aire libre. No hace falta bailar.
旁白：Ninguno toma la decisión por ti.
⟦CG|cg_c05s02⟧
⟦FREE⟧

# SCENE｜Exposición de donantes
⟦BG|bg_c05s03|Exposici%C3%B3n%20de%20donantes⟧
⟦TIME|21%3A30⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Dante reconoce un nombre en el muro de donantes.
Maya：La mayoría de los primeros beneficiarios eran empleados de la fábrica.
Dante：Mi madre también recibió ayuda de este fondo.
旁白：Retira la mano para dejar visible toda la inscripción.
⟦SET|heiress_05_fact⟧
# CHOICE｜Decidir los límites sociales y públicos en la gala
#### A｜Aceptar una invitación a bailar de tu elección
旁白：Solo se concreta la invitación aceptada; los demás respetan tu decisión.
⟦OPT|A|set:heiress_05_a⟧
旁白：La lista de donantes incluye un fondo creado a nombre de tu madre.
#### B｜Asistir por tu cuenta
旁白：La organización reserva un asiento independiente.
⟦OPT|B|set:heiress_05_b⟧
旁白：La lista de donantes incluye un fondo creado a nombre de tu madre.
#### C｜No asistir o marcharte temprano
旁白：Se conservan otras formas de contacto sin penalizar relaciones.
⟦OPT|C|set:heiress_05_c⟧
旁白：La lista de donantes incluye un fondo creado a nombre de tu madre.

# ·

# CHAPTER 6｜El guardaespaldas conoce tu pasado
⟦GOAL|Descubrir por qué Dante reconoce la reliquia⟧
⟦DONE|flag|heiress_06_fact|Conocer la información clave|Narrador: Dante guarda las llaves y saca una fotografía que conserva desde hace años.⟧
⟦DONE|say|Expresar una de estas intenciones: Hablar con Dante de la familia y el objeto; Pedir documentos que lo corroboren; Interrumpir la conversación personal; u otra alternativa igualmente viable.|Expresar tu intención|Dante: Entenderé si prefieres que otra persona investigue esta parte.⟧

# SCENE｜Patio de la finca
⟦BG|bg_c06s01|Patio%20de%20la%20finca⟧
⟦TIME|09%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
⟦IF|heiress_05_a⟧
旁白：El acuerdo anterior sigue vigente: Solo se concreta la invitación aceptada; los demás respetan tu decisión.
⟦/IF⟧
⟦IF|heiress_05_b⟧
旁白：El acuerdo anterior sigue vigente: La organización reserva un asiento independiente.
⟦/IF⟧
⟦IF|heiress_05_c⟧
旁白：El acuerdo anterior sigue vigente: Se conservan otras formas de contacto sin penalizar relaciones.
⟦/IF⟧
旁白：Dante acomoda un paraguas junto al auto y reconoce un colgante de la caja de recuerdos.
Dante：Lo conozco. Tu madre ayudó a pagar la hospitalización de la mía.
旁白：El hombre que casi nunca bromea guarda silencio durante un largo instante.
Dante：Acepté este trabajo por motivos personales. No me debes nada.
⟦FREE⟧

# SCENE｜Antigua oficina de ayuda mutua
⟦BG|bg_c06s02|Antigua%20oficina%20de%20ayuda%20mutua⟧
⟦TIME|13%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Las paredes conservan listas de trabajadores. En el archivador quedan recibos antiguos.
Maya：Estos registros son públicos. Los datos privados requieren otro permiso.
Dante：Puedo demostrar que ayudó a mi familia. No sé qué ocurrió entre ella y el grupo.
旁白：Coloca un recibo firmado por tu madre sobre la mesa.
⟦FREE⟧

# SCENE｜Garaje de la finca
⟦BG|bg_c06s03|Garaje%20de%20la%20finca⟧
⟦TIME|19%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Dante guarda las llaves y saca una fotografía que conserva desde hace años.
Dante：Un abogado investigaba la fábrica. Recuerdo su apellido.
旁白：En el reverso figura A. Vale, con fecha anterior a la desaparición denunciada de tu padre.
Dante：Entenderé si prefieres que otra persona investigue esta parte.
⟦SET|heiress_06_fact⟧
# CHOICE｜Descubrir por qué Dante reconoce la reliquia
#### A｜Hablar con Dante de la familia y el objeto
旁白：Puede compartir sus experiencias directas sin afirmar lo que desconoce.
⟦OPT|A|set:heiress_06_a⟧
旁白：El nombre del fotógrafo coincide con la fecha del encargo de Adrian.
#### B｜Pedir documentos que lo corroboren
旁白：Solicita registros públicos a la asociación de ayuda mutua.
⟦OPT|B|set:heiress_06_b⟧
旁白：El nombre del fotógrafo coincide con la fecha del encargo de Adrian.
#### C｜Interrumpir la conversación personal
旁白：Mantiene la distancia profesional y sigue trabajando.
⟦OPT|C|set:heiress_06_c⟧
旁白：El nombre del fotógrafo coincide con la fecha del encargo de Adrian.

# ·

# CHAPTER 7｜El registro de cumpleaños
⟦GOAL|Aclarar la relación de Adrian con la ayuda anónima⟧
⟦DONE|flag|heiress_07_fact|Conocer la información clave|Narrador: Adrian está frente al cristal; sus gemelos reflejan las luces de la ciudad.⟧
⟦DONE|say|Expresar una de estas intenciones: Dejar que Adrian explique el pasado; Solicitar una verificación externa; Rechazar la conversación personal; u otra alternativa igualmente viable.|Expresar tu intención|Adrian: Puedes saber la verdad antes de decidir si quieres que siga aquí.⟧

# SCENE｜Comedor del ático
⟦BG|bg_c07s01|Comedor%20del%20%C3%A1tico⟧
⟦TIME|08%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
⟦IF|heiress_06_a⟧
旁白：El acuerdo anterior sigue vigente: Puede compartir sus experiencias directas sin afirmar lo que desconoce.
⟦/IF⟧
⟦IF|heiress_06_b⟧
旁白：El acuerdo anterior sigue vigente: Solicita registros públicos a la asociación de ayuda mutua.
⟦/IF⟧
⟦IF|heiress_06_c⟧
旁白：El acuerdo anterior sigue vigente: Mantiene la distancia profesional y sigue trabajando.
⟦/IF⟧
旁白：Un desayuno sencillo espera junto a una tarjeta de cumpleaños escrita a mano.
Eleanor：No es de hoy. Lleva años en los archivos.
Adrian：Entonces solo conocía los datos básicos de la familia.
旁白：En vez de quitarte la tarjeta, te entrega todo el sobre.
⟦FREE⟧

# SCENE｜Archivo del despacho jurídico
⟦BG|bg_c07s02|Archivo%20del%20despacho%20jur%C3%ADdico⟧
⟦TIME|13%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Las cajas de documentos están ordenadas por años, desde antes de tu mayoría de edad.
Adrian：La ayuda venía de un fideicomiso. Yo adelanté algunos pagos.
Adrian：Acepté un encargo confidencial de tu padre. Eso no me da derecho a intervenir en tu vida actual.
旁白：Separa los pagos comprobados de sus honorarios.
⟦FREE⟧

# SCENE｜Ventanales del ático
⟦BG|bg_c07s03|Ventanales%20del%20%C3%A1tico⟧
⟦TIME|21%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Adrian está frente al cristal; sus gemelos reflejan las luces de la ciudad.
Adrian：Si solo quieres que sea tu abogado, lo respetaré.
旁白：Sobre la mesa hay un formulario de revocación en blanco.
Adrian：Puedes saber la verdad antes de decidir si quieres que siga aquí.
⟦SET|heiress_07_fact⟧
# CHOICE｜Aclarar la relación de Adrian con la ayuda anónima
#### A｜Dejar que Adrian explique el pasado
旁白：Puede revelar lo que sabe y su papel en los pagos.
⟦OPT|A|set:heiress_07_a⟧
旁白：Una tarjeta de cumpleaños no enviada lleva la instrucción de no entregarla a la heredera.
#### B｜Solicitar una verificación externa
旁白：Un abogado independiente custodia el libro y verifica los pagos.
⟦OPT|B|set:heiress_07_b⟧
旁白：Una tarjeta de cumpleaños no enviada lleva la instrucción de no entregarla a la heredera.
#### C｜Rechazar la conversación personal
旁白：Adrian deja de insistir y mantiene disponible la entrega formal de su trabajo.
⟦OPT|C|set:heiress_07_c⟧
旁白：Una tarjeta de cumpleaños no enviada lleva la instrucción de no entregarla a la heredera.

# ·

# CHAPTER 8｜El baile de máscaras
⟦GOAL|Resolver el conflicto de intereses descubierto en la fiesta⟧
⟦DONE|flag|heiress_08_fact|Conocer la información clave|Narrador: Maya deja sobre la mesa una agenda obtenida legalmente.⟧
⟦DONE|say|Expresar una de estas intenciones: Exigir una explicación de la reunión privada; Conservar las pruebas para revisarlas; Retirarte del evento; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Por el borde de la carpeta asoma el título de una resolución del consejo.⟧

# SCENE｜Salón del museo privado
⟦BG|bg_c08s01|Sal%C3%B3n%20del%20museo%20privado⟧
⟦TIME|20%3A00⟧
⟦BGM|heiress_bgm_gala⟧
⟦IF|heiress_07_a⟧
旁白：El acuerdo anterior sigue vigente: Puede revelar lo que sabe y su papel en los pagos.
⟦/IF⟧
⟦IF|heiress_07_b⟧
旁白：El acuerdo anterior sigue vigente: Un abogado independiente custodia el libro y verifica los pagos.
⟦/IF⟧
⟦IF|heiress_07_c⟧
旁白：El acuerdo anterior sigue vigente: Adrian deja de insistir y mantiene disponible la entrega formal de su trabajo.
⟦/IF⟧
旁白：Suena la música del baile. Victoria habla en voz baja con una figura conocida.
Julian：Todos llevan máscara esta noche. Muy apropiado para este círculo.
Noah：Algunos ni siquiera la necesitan normalmente.
旁白：Victoria te ve y dobla un documento.
⟦FREE⟧

# SCENE｜Pasillo lateral del museo
⟦BG|bg_c08s02|Pasillo%20lateral%20del%20museo⟧
⟦TIME|20%3A40⟧
⟦BGM|heiress_bgm_gala⟧
旁白：En el pasillo oscuro, Adrian sostiene un expediente sellado.
Victoria：¿No aceptaste aquel encargo para detener la herencia?
Adrian：Lo di por terminado. Deja de usarlo como moneda de cambio.
旁白：Los dos advierten tu presencia y callan.
⟦CG|cg_c08s02⟧
⟦FREE⟧

# SCENE｜Sala de descanso del museo
⟦BG|bg_c08s03|Sala%20de%20descanso%20del%20museo⟧
⟦TIME|21%3A15⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Maya deja sobre la mesa una agenda obtenida legalmente.
Maya：Reunirse en privado no demuestra un delito. Estas fechas sí merecen revisión.
Adrian：Debí explicarte antes el conflicto. Tienes derecho a pedirme que me aparte.
旁白：Por el borde de la carpeta asoma el título de una resolución del consejo.
⟦MG|rv3_the_heiress_mg_05|After%20the%20Masquerade⟧
⟦IF|mg_rv3_the_heiress_mg_05_win⟧
旁白：Conservas los dos registros cuyo origen se puede comprobar.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦SET|heiress_08_fact⟧
# CHOICE｜Resolver el conflicto de intereses descubierto en la fiesta
#### A｜Exigir una explicación de la reunión privada
旁白：Los involucrados deben explicar la reunión a asesores independientes.
⟦OPT|A|set:heiress_08_a⟧
旁白：La documentación incluye un borrador de resolución para impedir tu herencia.
#### B｜Conservar las pruebas para revisarlas
旁白：Las fotos y registros quedan bajo custodia del equipo de cumplimiento.
⟦OPT|B|set:heiress_08_b⟧
旁白：La documentación incluye un borrador de resolución para impedir tu herencia.
#### C｜Retirarte del evento
旁白：Conservas las pruebas y tu espacio personal.
⟦OPT|C|set:heiress_08_c⟧
旁白：La documentación incluye un borrador de resolución para impedir tu herencia.

# ·

# CHAPTER 9｜La disculpa más costosa
⟦GOAL|Evaluar el significado de la reparación que propone Julian⟧
⟦DONE|flag|heiress_09_fact|Conocer la información clave|Narrador: Julian se quita el reloj y deja al descubierto una marca oscura en la muñeca.⟧
⟦DONE|say|Expresar una de estas intenciones: Solicitar una revisión independiente de la compensación; Aceptar las disculpas sin prometer colaboración; Rechazar un arreglo privado; u otra alternativa igualmente viable.|Expresar tu intención|Julian: No tienes que perdonarme. Este documento sigue siendo parte de la investigación.⟧

# SCENE｜Antigua fábrica
⟦BG|bg_c09s01|Antigua%20f%C3%A1brica⟧
⟦TIME|10%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
⟦IF|heiress_08_a⟧
旁白：El acuerdo anterior sigue vigente: Los involucrados deben explicar la reunión a asesores independientes.
⟦/IF⟧
⟦IF|heiress_08_b⟧
旁白：El acuerdo anterior sigue vigente: Las fotos y registros quedan bajo custodia del equipo de cumplimiento.
⟦/IF⟧
⟦IF|heiress_08_c⟧
旁白：El acuerdo anterior sigue vigente: Conservas las pruebas y tu espacio personal.
⟦/IF⟧
旁白：Varios extrabajadores están frente a la fábrica cerrada.
Julian：Al comprarla elegí la reestructuración más rápida.
Maya：¿Sabes cuántas familias perdieron sus ingresos?
Julian：En esa época solo miraba las cifras. Es responsabilidad mía.
⟦FREE⟧

# SCENE｜Sala de audiencia
⟦BG|bg_c09s02|Sala%20de%20audiencia⟧
⟦TIME|15%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Julian entrega un plan de reparación a un revisor externo, no a ti para firmarlo.
Julian：No voy a presentar este dinero como un regalo para ti.
Robert：Los afectados deben decidir si lo aceptan.
旁白：Los periodistas empiezan a registrar la inesperada admisión.
⟦MG|rv3_the_heiress_mg_06|An%20Apology%20on%20the%20Record⟧
⟦IF|mg_rv3_the_heiress_mg_06_win⟧
旁白：Tu agenda reserva tiempo para los trabajadores y para la revisión independiente.
⟦ELSE⟧
旁白：Dejas la tarea a un lado. Nadie ha aceptado ni decidido nada por ti.
⟦/IF⟧
⟦FREE⟧

# SCENE｜Mesa junto a la ventana del café
⟦BG|bg_c09s03|Mesa%20junto%20a%20la%20ventana%20del%20caf%C3%A9⟧
⟦TIME|18%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Julian se quita el reloj y deja al descubierto una marca oscura en la muñeca.
Julian：Soy bueno ganando. Eso no quiere decir que nunca me equivoque.
旁白：Pone una copia de la autorización de compra sobre la mesa.
Julian：No tienes que perdonarme. Este documento sigue siendo parte de la investigación.
⟦SET|heiress_09_fact⟧
# CHOICE｜Evaluar el significado de la reparación que propone Julian
#### A｜Solicitar una revisión independiente de la compensación
旁白：Una entidad externa evalúa la propuesta.
⟦OPT|A|set:heiress_09_a⟧
旁白：Los documentos de adquisición revelan que otra persona aprobó los despidos.
#### B｜Aceptar las disculpas sin prometer colaboración
旁白：Quedan registradas sin cambiar los vínculos comerciales ni románticos.
⟦OPT|B|set:heiress_09_b⟧
旁白：Los documentos de adquisición revelan que otra persona aprobó los despidos.
#### C｜Rechazar un arreglo privado
旁白：Las familias afectadas conservan las vías formales de reclamación.
⟦OPT|C|set:heiress_09_c⟧
旁白：Los documentos de adquisición revelan que otra persona aprobó los despidos.

# ·

# CHAPTER 10｜Un día sin dinero
⟦GOAL|Elegir tu propio ritmo de vida⟧
⟦DONE|flag|heiress_10_fact|Conocer la información clave|Narrador: Eleanor deja la tarjeta de contacto del vecino sobre la mesa.⟧
⟦DONE|say|Expresar una de estas intenciones: Planear una jornada cotidiana a tu gusto; Organizar un descanso de lujo; Descansar a solas; u otra alternativa igualmente viable.|Expresar tu intención|Eleanor: Mañana puedes descansar o seguir investigando. Tú eliges.⟧

# SCENE｜Barrio de tu antiguo departamento
⟦BG|bg_c10s01|Barrio%20de%20tu%20antiguo%20departamento⟧
⟦TIME|10%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
⟦IF|heiress_09_a⟧
旁白：El acuerdo anterior sigue vigente: Una entidad externa evalúa la propuesta.
⟦/IF⟧
⟦IF|heiress_09_b⟧
旁白：El acuerdo anterior sigue vigente: Quedan registradas sin cambiar los vínculos comerciales ni románticos.
⟦/IF⟧
⟦IF|heiress_09_c⟧
旁白：El acuerdo anterior sigue vigente: Las familias afectadas conservan las vías formales de reclamación.
⟦/IF⟧
旁白：La panadería sigue abierta. Hasta el letrero es el mismo.
Noah：Da igual qué reloj lleves. Aquí el café sigue costando tres dólares.
Vecino：¿Tu padre? Una vez vi a un hombre que buscaba a tu madre.
旁白：Noah deja que tú lleves la conversación.
⟦FREE⟧

# SCENE｜Parque del barrio
⟦BG|bg_c10s02|Parque%20del%20barrio⟧
⟦TIME|14%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Dante deja una bolsa de pan en una banca. No lleva su uniforme habitual.
Dante：Hoy no hay agenda formal. Si prefieres que me vaya, esperaré en otro sitio.
旁白：Mira a los paseantes, menos tenso de lo normal.
Dante：A veces un día común y corriente es lo más difícil de conseguir.
⟦FREE⟧

# SCENE｜Sala del ático
⟦BG|bg_c10s03|Sala%20del%20%C3%A1tico⟧
⟦TIME|19%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Eleanor deja la tarjeta de contacto del vecino sobre la mesa.
Eleanor：Está dispuesto a contar lo que vio, aunque no recuerda todo.
旁白：La ciudad sigue igual. Tu cuenta tampoco cambió por las decisiones de hoy.
Eleanor：Mañana puedes descansar o seguir investigando. Tú eliges.
⟦SET|heiress_10_fact⟧
# CHOICE｜Elegir tu propio ritmo de vida
#### A｜Planear una jornada cotidiana a tu gusto
旁白：Solo se suman quienes invites; los bienes no cambian.
⟦OPT|A|set:heiress_10_a⟧
旁白：Un antiguo vecino ofrece información sobre una visita que hizo tu padre.
#### B｜Organizar un descanso de lujo
旁白：La encargada ofrece opciones y presupuestos; los gastos requieren confirmación.
⟦OPT|B|set:heiress_10_b⟧
旁白：Un antiguo vecino ofrece información sobre una visita que hizo tu padre.
#### C｜Descansar a solas
旁白：Los demás respetan tu espacio y continúan los eventos cotidianos.
⟦OPT|C|set:heiress_10_c⟧
旁白：Un antiguo vecino ofrece información sobre una visita que hizo tu padre.

# ·

# CHAPTER 11｜El antiguo encargo del abogado
⟦GOAL|Decidir sobre la confianza y el vínculo profesional con Adrian⟧
⟦DONE|flag|heiress_11_fact|Conocer la información clave|Narrador: Eleanor trae el resumen de la reunión; Adrian espera fuera en lugar de entrar.⟧
⟦DONE|say|Expresar una de estas intenciones: Revocar o sustituir su representación; Mantenerlo con supervisión externa; Posponer la decisión; u otra alternativa igualmente viable.|Expresar tu intención|Eleanor: No tienes que decidir esta noche en quién confiarás el resto de tu vida.⟧

# SCENE｜Archivo corporativo
⟦BG|bg_c11s01|Archivo%20corporativo⟧
⟦TIME|09%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
⟦IF|heiress_10_a⟧
旁白：El acuerdo anterior sigue vigente: Solo se suman quienes invites; los bienes no cambian.
⟦/IF⟧
⟦IF|heiress_10_b⟧
旁白：El acuerdo anterior sigue vigente: La encargada ofrece opciones y presupuestos; los gastos requieren confirmación.
⟦/IF⟧
⟦IF|heiress_10_c⟧
旁白：El acuerdo anterior sigue vigente: Los demás respetan tu espacio y continúan los eventos cotidianos.
⟦/IF⟧
旁白：Robert abre un expediente auditado sobre un encargo para impedir la transferencia.
Maya：El pagador está vinculado a la presidenta del consejo. Es anterior a la muerte de tu padre.
Robert：El despacho de Adrian recibió el pago.
旁白：Abajo está su firma y la fecha posterior de cancelación.
⟦FREE⟧

# SCENE｜Sala del despacho jurídico
⟦BG|bg_c11s02|Sala%20del%20despacho%20jur%C3%ADdico⟧
⟦TIME|14%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Adrian extiende su declaración de conflicto de intereses.
Adrian：Acepté el encargo. Luego vi que las pruebas no respaldaban lo que querían.
Adrian：Cancelarlo era mi deber. No es motivo para que tengas que perdonarme.
Abogado：Que siga representándote depende exclusivamente de ti.
⟦FREE⟧

# SCENE｜Estudio del ático
⟦BG|bg_c11s03|Estudio%20del%20%C3%A1tico⟧
⟦TIME|20%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Eleanor trae el resumen de la reunión; Adrian espera fuera en lugar de entrar.
Adrian：Si quieres que me vaya, entregaré todo como corresponde.
旁白：Un anexo señala a otra posible beneficiaria sin verificar.
Eleanor：No tienes que decidir esta noche en quién confiarás el resto de tu vida.
⟦SET|heiress_11_fact⟧
# CHOICE｜Decidir sobre la confianza y el vínculo profesional con Adrian
#### A｜Revocar o sustituir su representación
旁白：Otro abogado asume el trabajo y Adrian queda disponible como testigo.
⟦OPT|A|set:heiress_11_a⟧
旁白：Un anexo del encargo identifica a otra posible reclamante de la herencia.
#### B｜Mantenerlo con supervisión externa
旁白：Se añade supervisión independiente y obligación de declarar conflictos.
⟦OPT|B|set:heiress_11_b⟧
旁白：Un anexo del encargo identifica a otra posible reclamante de la herencia.
#### C｜Posponer la decisión
旁白：Los documentos quedan preservados para más adelante.
⟦OPT|C|set:heiress_11_c⟧
旁白：Un anexo del encargo identifica a otra posible reclamante de la herencia.

# ·

# CHAPTER 12｜La segunda heredera
⟦GOAL|Responder a una nueva reclamación de la herencia⟧
⟦DONE|flag|heiress_12_fact|Conocer la información clave|Narrador: Dos sobres, sellados con años de diferencia, esperan en la mesa.⟧
⟦DONE|say|Expresar una de estas intenciones: Solicitar una determinación jurídica neutral; Organizar una conversación no vinculante; Rechazar el contacto privado; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Uno lleva por título Sobre los errores que cometí.⟧

# SCENE｜Sala de recepción corporativa
⟦BG|bg_c12s01|Sala%20de%20recepci%C3%B3n%20corporativa⟧
⟦TIME|10%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
⟦IF|heiress_11_a⟧
旁白：El acuerdo anterior sigue vigente: Otro abogado asume el trabajo y Adrian queda disponible como testigo.
⟦/IF⟧
⟦IF|heiress_11_b⟧
旁白：El acuerdo anterior sigue vigente: Se añade supervisión independiente y obligación de declarar conflictos.
⟦/IF⟧
⟦IF|heiress_11_c⟧
旁白：El acuerdo anterior sigue vigente: Los documentos quedan preservados para más adelante.
⟦/IF⟧
旁白：Una mujer adulta desconocida entra y coloca un acta de nacimiento sobre la mesa.
Morgan：No sé si mi reclamación prosperará. Pero merezco saber de dónde vengo.
Victoria：Este es el riesgo de la herencia del que hablé.
Robert：Hay que verificar los documentos. Una sola hoja no decide nada.
⟦CG|cg_c12s01⟧
⟦FREE⟧

# SCENE｜Sala de mediación
⟦BG|bg_c12s02|Sala%20de%20mediaci%C3%B3n⟧
⟦TIME|14%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Morgan despliega una carta de su madre.
Morgan：No vine a robarte la vida. Estoy harta de que me traten como si no existiera.
Abogado：El parentesco, la condición de beneficiaria y la validez del testamento son cuestiones distintas.
旁白：Al pie de la carta figuran datos de contacto de tu padre.
⟦FREE⟧

# SCENE｜Biblioteca de la finca
⟦BG|bg_c12s03|Biblioteca%20de%20la%20finca⟧
⟦TIME|19%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Dos sobres, sellados con años de diferencia, esperan en la mesa.
Eleanor：Tu padre sabía que alguien podría buscarte.
Robert：Hay que comprobar cada documento por separado. Una reliquia no demuestra todo.
旁白：Uno lleva por título Sobre los errores que cometí.
⟦SET|heiress_12_fact⟧
# CHOICE｜Responder a una nueva reclamación de la herencia
#### A｜Solicitar una determinación jurídica neutral
旁白：La reclamación se tramita sin congelar bienes no disputados transferidos legalmente.
⟦OPT|A|set:heiress_12_a⟧
旁白：La carta de la reclamante demuestra que tu padre esperaba la disputa.
#### B｜Organizar una conversación no vinculante
旁白：La reclamante puede hablar; no se impone un acuerdo.
⟦OPT|B|set:heiress_12_b⟧
旁白：La carta de la reclamante demuestra que tu padre esperaba la disputa.
#### C｜Rechazar el contacto privado
旁白：Se mantienen las notificaciones y la representación formal.
⟦OPT|C|set:heiress_12_c⟧
旁白：La carta de la reclamante demuestra que tu padre esperaba la disputa.

# ·

# CHAPTER 13｜La otra carta de tu padre
⟦GOAL|Decidir cómo afrontar la responsabilidad histórica del grupo⟧
⟦DONE|flag|heiress_13_fact|Conocer la información clave|Narrador: Robert extiende los registros de votación de años anteriores.⟧
⟦DONE|say|Expresar una de estas intenciones: Apoyar una investigación pública y un plan de reparación; Verificar primero en privado; Dejar la investigación conservando los documentos; u otra alternativa igualmente viable.|Expresar tu intención|Robert: Tu decisión solo afecta los bienes y derechos que realmente controlas.⟧

# SCENE｜Biblioteca de la finca
⟦BG|bg_c13s01|Biblioteca%20de%20la%20finca⟧
⟦TIME|09%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
⟦IF|heiress_12_a⟧
旁白：El acuerdo anterior sigue vigente: La reclamación se tramita sin congelar bienes no disputados transferidos legalmente.
⟦/IF⟧
⟦IF|heiress_12_b⟧
旁白：El acuerdo anterior sigue vigente: La reclamante puede hablar; no se impone un acuerdo.
⟦/IF⟧
⟦IF|heiress_12_c⟧
旁白：El acuerdo anterior sigue vigente: Se mantienen las notificaciones y la representación formal.
⟦/IF⟧
旁白：Eleanor abre el sobre encontrado anoche y deja la carta boca arriba.
Carta：Creí que salvar la empresa era salvar a todos. Me equivoqué.
Robert：Admite que aprobó la reestructuración y dejó constancia de medidas correctivas.
旁白：Las fechas coinciden con el cierre de la fábrica.
⟦CG|cg_c13s01⟧
⟦FREE⟧

# SCENE｜Asociación de ayuda mutua
⟦BG|bg_c13s02|Asociaci%C3%B3n%20de%20ayuda%20mutua⟧
⟦TIME|14%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Noah pone una copia de la carta junto a una foto del antiguo lugar de trabajo de su madre.
Noah：Hay gente que pasó toda su vida esperando esta disculpa.
Maya：Para que importe, deben participar los afectados. No basta una rueda de prensa.
Noah：Tú tienes derecho a tu postura. Yo también tengo derecho a mis sentimientos.
⟦FREE⟧

# SCENE｜Oficina de cumplimiento
⟦BG|bg_c13s03|Oficina%20de%20cumplimiento⟧
⟦TIME|18%3A00⟧
⟦BGM|heiress_bgm_ledger⟧
旁白：Robert extiende los registros de votación de años anteriores.
Victoria：Si vas a publicarlo, espero que revisen las decisiones de todos.
旁白：La lista incluye a tu padre, directivos actuales y otros que ya se fueron.
Robert：Tu decisión solo afecta los bienes y derechos que realmente controlas.
⟦SET|heiress_13_fact⟧
# CHOICE｜Decidir cómo afrontar la responsabilidad histórica del grupo
#### A｜Apoyar una investigación pública y un plan de reparación
旁白：Una entidad independiente conserva las pruebas y revisa la compensación aparte.
⟦OPT|A|set:heiress_13_a⟧
旁白：La última línea señala una lista de votos del consejo que nunca se publicó.
#### B｜Verificar primero en privado
旁白：Se preservan los documentos y se aplaza la publicación.
⟦OPT|B|set:heiress_13_b⟧
旁白：La última línea señala una lista de votos del consejo que nunca se publicó.
#### C｜Dejar la investigación conservando los documentos
旁白：Los afectados pueden continuar su propia investigación.
⟦OPT|C|set:heiress_13_c⟧
旁白：La última línea señala una lista de votos del consejo que nunca se publicó.

# ·

# CHAPTER 14｜Lo que mil millones no compran
⟦GOAL|Definir el límite entre la responsabilidad económica y tu vida privada⟧
⟦DONE|flag|heiress_14_fact|Conocer la información clave|Narrador: Cuatro invitaciones privadas de personas distintas están sobre el escritorio, sin condiciones comerciales.⟧
⟦DONE|say|Expresar una de estas intenciones: Mantener el control y establecer supervisión; Contratar gestores profesionales; Estudiar una venta o una iniciativa benéfica; u otra alternativa igualmente viable.|Expresar tu intención|Eleanor: Ahora puedes decidir qué merece tu tiempo.⟧

# SCENE｜Sala de reuniones del grupo
⟦BG|bg_c14s01|Sala%20de%20reuniones%20del%20grupo⟧
⟦TIME|10%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
⟦IF|heiress_13_a⟧
旁白：El acuerdo anterior sigue vigente: Una entidad independiente conserva las pruebas y revisa la compensación aparte.
⟦/IF⟧
⟦IF|heiress_13_b⟧
旁白：El acuerdo anterior sigue vigente: Se preservan los documentos y se aplaza la publicación.
⟦/IF⟧
⟦IF|heiress_13_c⟧
旁白：El acuerdo anterior sigue vigente: Los afectados pueden continuar su propia investigación.
⟦/IF⟧
旁白：Los votos y las propuestas de gestión descansan uno junto a otro.
Victoria：Puedes quedarte o marcharte. La empresa no puede seguir usando vidas como garantía.
Robert：Conservar el control, delegarlo o vender requiere un procedimiento formal.
旁白：Ya no ponen en duda tus capacidades por tu origen.
⟦FREE⟧

# SCENE｜Invernadero de la finca
⟦BG|bg_c14s02|Invernadero%20de%20la%20finca⟧
⟦TIME|15%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Noah apoya un cuadro sin terminar en la ventana; Dante cambia una lámpara rota.
Noah：Aunque mañana decidas no hacer nada, hoy merece la pena.
Dante：Puedes delegar tu agenda. O reservarte el día entero.
旁白：El invernadero queda en silencio. Nadie te exige una respuesta.
⟦FREE⟧

# SCENE｜Estudio del ático
⟦BG|bg_c14s03|Estudio%20del%20%C3%A1tico⟧
⟦TIME|20%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Cuatro invitaciones privadas de personas distintas están sobre el escritorio, sin condiciones comerciales.
Eleanor：Son invitaciones, no tareas pendientes.
旁白：Una convocatoria del consejo permanece a su lado.
Eleanor：Ahora puedes decidir qué merece tu tiempo.
⟦SET|heiress_14_fact⟧
# CHOICE｜Definir el límite entre la responsabilidad económica y tu vida privada
#### A｜Mantener el control y establecer supervisión
旁白：Se preparan nuevas reglas de gobierno corporativo; las relaciones quedan aparte.
⟦OPT|A|set:heiress_14_a⟧
旁白：Cuatro invitaciones personales muy distintas llegan el mismo día.
#### B｜Contratar gestores profesionales
旁白：Comienza la selección y conservas tus derechos de accionista.
⟦OPT|B|set:heiress_14_b⟧
旁白：Cuatro invitaciones personales muy distintas llegan el mismo día.
#### C｜Estudiar una venta o una iniciativa benéfica
旁白：Se inicia una valoración independiente sin venta automática.
⟦OPT|C|set:heiress_14_c⟧
旁白：Cuatro invitaciones personales muy distintas llegan el mismo día.

# ·

# CHAPTER 15｜La elección de la heredera
⟦GOAL|Elegir el rumbo de tu vida conservando tu libertad⟧
⟦DONE|flag|heiress_15_fact|Conocer la información clave|Narrador: Se encienden las luces de la ciudad. El antiguo colgante sigue en el escritorio.⟧
⟦DONE|say|Expresar una de estas intenciones: Seguir dirigiendo el grupo y construir tu vida; Dar prioridad a tu libertad personal; Mantener abiertas las posibilidades; u otra alternativa igualmente viable.|Expresar tu intención|Eleanor: ¿Adónde quieres ir mañana? ¿O prefieres dormir hasta tarde?⟧

# SCENE｜Piso ejecutivo del grupo
⟦BG|bg_c15s01|Piso%20ejecutivo%20del%20grupo⟧
⟦TIME|10%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
⟦IF|heiress_14_a⟧
旁白：El acuerdo anterior sigue vigente: Se preparan nuevas reglas de gobierno corporativo; las relaciones quedan aparte.
⟦/IF⟧
⟦IF|heiress_14_b⟧
旁白：El acuerdo anterior sigue vigente: Comienza la selección y conservas tus derechos de accionista.
⟦/IF⟧
⟦IF|heiress_14_c⟧
旁白：El acuerdo anterior sigue vigente: Se inicia una valoración independiente sin venta automática.
⟦/IF⟧
旁白：La propuesta que cuestionaba tu capacidad ha sido sustituida por un plan anual que puedes revisar.
Robert：Tus decisiones anteriores siguen en el registro.
Victoria：Podemos seguir trabajando juntos o reorganizarnos formalmente.
旁白：La ciudad no ha cambiado desde el primer día. Tus opciones sí.
⟦FREE⟧

# SCENE｜Terraza de la finca
⟦BG|bg_c15s02|Terraza%20de%20la%20finca⟧
⟦TIME|16%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Hay bebidas en la terraza; el camino de entrada conduce hacia la ciudad.
Dante：Si quieres viajar, puedo ayudarte a organizar la seguridad. También puedes ir sola.
Eleanor：Quien te agrade será bienvenido, pero nadie tiene que quedarse por obligación.
旁白：Deja las invitaciones sin respuesta sobre la mesa.
⟦FREE⟧

# SCENE｜Ventanales del ático
⟦BG|bg_c15s03|Ventanales%20del%20%C3%A1tico⟧
⟦TIME|21%3A00⟧
⟦BGM|heiress_bgm_cityglass⟧
旁白：Se encienden las luces de la ciudad. El antiguo colgante sigue en el escritorio.
Eleanor：Esta es tu vida, no un segundo testamento de tu padre.
旁白：La fortuna, los vínculos, los hallazgos y tus decisiones siguen siendo parte de tu historia.
Eleanor：¿Adónde quieres ir mañana? ¿O prefieres dormir hasta tarde?
⟦CG|cg_c15s03⟧
⟦SET|heiress_15_fact⟧
# CHOICE｜Elegir el rumbo de tu vida conservando tu libertad
#### A｜Seguir dirigiendo el grupo y construir tu vida
旁白：Se habilitan eventos empresariales y cotidianos continuos.
⟦OPT|A|set:heiress_15_a⟧
旁白：La agenda de mañana está en blanco, esperando que escribas lo siguiente.
#### B｜Dar prioridad a tu libertad personal
旁白：Se habilitan viajes, arte y vida social independiente.
⟦OPT|B|set:heiress_15_b⟧
旁白：La agenda de mañana está en blanco, esperando que escribas lo siguiente.
#### C｜Mantener abiertas las posibilidades
旁白：Continúa la interacción cotidiana sin un rumbo obligatorio.
⟦OPT|C|set:heiress_15_c⟧
旁白：La agenda de mañana está en blanco, esperando que escribas lo siguiente.

# ·

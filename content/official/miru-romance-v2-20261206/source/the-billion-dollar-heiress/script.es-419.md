# CHAPTER 1｜El entrevistador de ayer
⟦GOAL|Decidir cómo manejar la herencia inesperada⟧
⟦DONE|flag|heiress_01_fact|Conocer la información clave|Narrador: Las luces de la ciudad se encienden tras los ventanales. Sobre el escritorio hay una vieja grabadora.⟧
⟦DONE|say|Expresar una de estas intenciones: Aceptar los bienes y pedir un inventario completo; Solicitar una revisión jurídica independiente; Posponer la firma para conocer la situación; u otra alternativa igualmente viable.|Expresar tu intención|Adrian: Conozco parte de la historia. Puedes preguntarme o averiguarlo por tu cuenta.⟧

# SCENE｜Vestíbulo de contratación del grupo
⟦BG|bg_c01s01|Vestíbulo de contratación del grupo, 09:00; Presentes: Responsable de contratación, Adrian; La persona que te rechazó ayer sigue en el mismo escritorio. Tu currículum todavía está allí.⟧
⟦TIME|09:00⟧
Narrador: La persona que te rechazó ayer sigue en el mismo escritorio. Tu currículum todavía está allí.
Responsable: Lo siento, la vacante ya está cubierta.
Adrian: Vuelva a mirar su nombre. Es la legítima heredera del grupo.
Narrador: El responsable se levanta de golpe y derrama café sobre tu currículum.
Adrian: Tú decides tu agenda de hoy. No le debes explicaciones a nadie.
⟦FREE⟧

# SCENE｜Sala del consejo
⟦BG|bg_c01s02|Sala del consejo, 11:00; Presentes: Victoria, Julian, Adrian; Hay una silla vacía al fondo de la larga mesa. La placa lleva grabado tu apellido.⟧
⟦TIME|11:00⟧
Narrador: Hay una silla vacía al fondo de la larga mesa. La placa lleva grabado tu apellido.
Victoria: Tener dinero no significa estar capacitada para dirigir una empresa.
Julian: Ayer no era lo bastante buena para trabajar aquí. ¿Y hoy les aterra que sea su jefa?
Adrian: Ella no necesita tus halagos para demostrar nada.
Julian: Entonces que me diga ella misma qué quiere.
⟦FREE⟧

# SCENE｜Ático en Manhattan
⟦BG|bg_c01s03|Ático en Manhattan, 19:00; Presentes: Dante, Adrian; Las luces de la ciudad se encienden tras los ventanales. Sobre el escritorio hay una vieja grabadora.⟧
⟦TIME|19:00⟧
Narrador: Las luces de la ciudad se encienden tras los ventanales. Sobre el escritorio hay una vieja grabadora.
Dante: Te la dejó tu padre. No he escuchado la grabación.
Grabación: Hija, uno de estos cuatro hombres arruinó nuestra vida. Otro lo dejó todo por ti.
Narrador: Adrian detiene la mano sobre la grabadora y finalmente la desliza hacia ti.
Adrian: Conozco parte de la historia. Puedes preguntarme o averiguarlo por tu cuenta.
⟦SET|heiress_01_fact⟧
# CHOICE｜Decidir cómo manejar la herencia inesperada
#### A｜Aceptar los bienes y pedir un inventario completo
Narrador: El abogado inicia la transferencia. Las decisiones sobre el personal se tomarán por separado.
⟦OPT|A|set:heiress_01_a⟧
#### B｜Solicitar una revisión jurídica independiente
Narrador: El banco mantiene pendiente la transferencia y concede acceso al revisor externo.
⟦OPT|B|set:heiress_01_b⟧
#### C｜Posponer la firma para conocer la situación
Narrador: El patrimonio queda bajo administración y conservas tu derecho a revisarlo.
⟦OPT|C|set:heiress_01_c⟧
#·
Narrador: Una fotografía antigua se desliza de la grabadora. Un Adrian más joven aparece junto a tu madre.

# CHAPTER 2｜Una fortuna de la noche a la mañana
⟦GOAL|Decidir cómo usar la fortuna e investigar la ayuda anónima⟧
⟦DONE|flag|heiress_02_fact|Conocer la información clave|Narrador: Robert trae el libro original de pagos anónimos, con los bordes desgastados.⟧
⟦DONE|say|Expresar una de estas intenciones: Investigar las transferencias anónimas; Preparar un presupuesto personal; Dejar los bienes intactos; u otra alternativa igualmente viable.|Expresar tu intención|Robert: Con tu autorización puedo encargar una auditoría independiente.⟧

# SCENE｜Sala VIP del banco
⟦BG|bg_c02s01|Sala VIP del banco, 10:00; Presentes: Robert, Adrian; Un empleado separa los inventarios de efectivo y acciones.⟧
⟦TIME|10:00⟧
⟦IF|heiress_01_a⟧
Narrador: El acuerdo anterior sigue vigente: El abogado inicia la transferencia. Las decisiones sobre el personal se tomarán por separado.
⟦/IF⟧
⟦IF|heiress_01_b⟧
Narrador: El acuerdo anterior sigue vigente: El banco mantiene pendiente la transferencia y concede acceso al revisor externo.
⟦/IF⟧
⟦IF|heiress_01_c⟧
Narrador: El acuerdo anterior sigue vigente: El patrimonio queda bajo administración y conservas tu derecho a revisarlo.
⟦/IF⟧
Narrador: Un empleado separa los inventarios de efectivo y acciones.
Robert: Cuando se liquide la herencia tendrás mil millones en efectivo. Las acciones van aparte.
Adrian: Decide primero cómo quieres vivir. Nadie puede obligarte a dirigir el grupo.
Robert: Hay un registro antiguo. Alguien pagó la renta de una familia durante más de diez años.
⟦FREE⟧

# SCENE｜Probador privado de una boutique
⟦BG|bg_c02s02|Probador privado de una boutique, 14:00; Presentes: Eleanor; La colección de toda la temporada cuelga de los percheros. La cuenta está en blanco.⟧
⟦TIME|14:00⟧
Narrador: La colección de toda la temporada cuelga de los percheros. La cuenta está en blanco.
Eleanor: Compra lo que te guste. No tienes que llevarte toda la tienda para demostrar nada.
Narrador: Una empleada te reconoce de ayer, cuando preguntaste por un abrigo rebajado, y se apresura a servir té.
Eleanor: También puedes no comprar nada. El precio no decide tu gusto.
⟦FREE⟧

# SCENE｜Estudio de la finca
⟦BG|bg_c02s03|Estudio de la finca, 20:00; Presentes: Robert, Eleanor; Robert trae el libro original de pagos anónimos, con los bordes desgastados.⟧
⟦TIME|20:00⟧
Narrador: Robert trae el libro original de pagos anónimos, con los bordes desgastados.
Robert: Los primeros pagos son anteriores a tu mayoría de edad. Iban a familiares o arrendadores.
Eleanor: Reconozco esos sobres. Los usaba el asistente de tu padre.
Robert: Con tu autorización puedo encargar una auditoría independiente.
⟦SET|heiress_02_fact⟧
# CHOICE｜Decidir cómo usar la fortuna e investigar la ayuda anónima
#### A｜Investigar las transferencias anónimas
Narrador: El contador empieza a rastrear los pagos.
⟦OPT|A|set:heiress_02_a⟧
#### B｜Preparar un presupuesto personal
Narrador: El banco prepara un presupuesto sin retirar dinero.
⟦OPT|B|set:heiress_02_b⟧
#### C｜Dejar los bienes intactos
Narrador: Se conservan los bienes y el acceso a los registros.
⟦OPT|C|set:heiress_02_c⟧
#·
Narrador: El concepto de las transferencias lleva el nombre de tu madre, pero el del remitente está oculto.

# CHAPTER 3｜La negociación que él aplazó
⟦GOAL|Distinguir la invitación de Julian de sus intereses comerciales⟧
⟦DONE|flag|heiress_03_fact|Conocer la información clave|Narrador: La puesta de sol ilumina su reloj. Separa una invitación a cenar de los documentos de compra.⟧
⟦DONE|say|Expresar una de estas intenciones: Aceptar la invitación personal separada del negocio; Hablar solo de negocios; Rechazar ambas invitaciones; u otra alternativa igualmente viable.|Expresar tu intención|Julian: Si quieres investigar mi pasado, no voy a impedírtelo.⟧

# SCENE｜Cafetería de la esquina
⟦BG|bg_c03s01|Cafetería de la esquina, 08:30; Presentes: Julian; Julian, vestido con un traje carísimo, estudia un menú escrito a mano desde una silla de plástico.⟧
⟦TIME|08:30⟧
⟦IF|heiress_02_a⟧
Narrador: El acuerdo anterior sigue vigente: El contador empieza a rastrear los pagos.
⟦/IF⟧
⟦IF|heiress_02_b⟧
Narrador: El acuerdo anterior sigue vigente: El banco prepara un presupuesto sin retirar dinero.
⟦/IF⟧
⟦IF|heiress_02_c⟧
Narrador: El acuerdo anterior sigue vigente: Se conservan los bienes y el acceso a los registros.
⟦/IF⟧
Narrador: Julian, vestido con un traje carísimo, estudia un menú escrito a mano desde una silla de plástico.
Julian: Te debo una mañana normal. Si es que te apetece.
Narrador: Su asistente gesticula desde la puerta: está por empezar una reunión internacional.
Julian: Cámbiala de fecha. Esto no tiene nada que ver con que aceptes mi propuesta.
⟦FREE⟧

# SCENE｜Sala de negociación
⟦BG|bg_c03s02|Sala de negociación, 13:00; Presentes: Julian, Robert; Una moneda de un dólar descansa junto a la propuesta de compra.⟧
⟦TIME|13:00⟧
Narrador: Una moneda de un dólar descansa junto a la propuesta de compra.
Julian: El dólar compra una filial endeudada y yo asumo sus deudas. No te compra a ti.
Robert: Hace falta una valoración independiente. Hoy no hay que firmar.
Julian: No me des mejores condiciones por el desayuno. Quiero que ganes limpiamente.
⟦FREE⟧

# SCENE｜Terraza del club privado
⟦BG|bg_c03s03|Terraza del club privado, 18:00; Presentes: Julian; La puesta de sol ilumina su reloj. Separa una invitación a cenar de los documentos de compra.⟧
⟦TIME|18:00⟧
Narrador: La puesta de sol ilumina su reloj. Separa una invitación a cenar de los documentos de compra.
Julian: El negocio me interesa por ambición. Tú, por curiosidad. Son cosas distintas.
Narrador: Debajo del sobre asoma un recorte antiguo sobre una fábrica.
Julian: Si quieres investigar mi pasado, no voy a impedírtelo.
⟦SET|heiress_03_fact⟧
# CHOICE｜Distinguir la invitación de Julian de sus intereses comerciales
#### A｜Aceptar la invitación personal separada del negocio
Narrador: La cita se organiza según tus preferencias; las condiciones comerciales siguen independientes.
⟦OPT|A|set:heiress_03_a⟧
#### B｜Hablar solo de negocios
Narrador: Se deja de lado la invitación y los asesores evalúan la oferta.
⟦OPT|B|set:heiress_03_b⟧
#### C｜Rechazar ambas invitaciones
Narrador: Julian retira los planes del día sin afectar tus derechos.
⟦OPT|C|set:heiress_03_c⟧
#·
Narrador: Un recorte de prensa revela que la compañía de Julian compró la fábrica donde trabajaba tu madre.

# CHAPTER 4｜El cuadro de un dólar
⟦GOAL|Explorar la historia de Noah con el grupo empresarial⟧
⟦DONE|flag|heiress_04_fact|Conocer la información clave|Narrador: Maya coloca el registro de la exposición sobre la mesa. Un símbolo antiguo aparece tras el marco.⟧
⟦DONE|say|Expresar una de estas intenciones: Comprar el cuadro en las condiciones de Noah; No comprarlo, pero preguntar por su historia; Salir de la galería por ahora; u otra alternativa igualmente viable.|Expresar tu intención|Noah: ¿Hablamos del cuadro o de aquella historia? Las dos cosas están bien.⟧

# SCENE｜Galería independiente
⟦BG|bg_c04s01|Galería independiente, 11:00; Presentes: Noah, Maya; Varios coleccionistas rodean el cuadro, pero Noah rechaza una oferta millonaria.⟧
⟦TIME|11:00⟧
⟦IF|heiress_03_a⟧
Narrador: El acuerdo anterior sigue vigente: La cita se organiza según tus preferencias; las condiciones comerciales siguen independientes.
⟦/IF⟧
⟦IF|heiress_03_b⟧
Narrador: El acuerdo anterior sigue vigente: Se deja de lado la invitación y los asesores evalúan la oferta.
⟦/IF⟧
⟦IF|heiress_03_c⟧
Narrador: El acuerdo anterior sigue vigente: Julian retira los planes del día sin afectar tus derechos.
⟦/IF⟧
Narrador: Varios coleccionistas rodean el cuadro, pero Noah rechaza una oferta millonaria.
Noah: No se lo lleva quien más paga.
Maya: Acabas de rechazar al comprador más importante de la ciudad.
Noah: Si de verdad te gusta, te lo vendo por un dólar. También puedes decir que no.
⟦FREE⟧

# SCENE｜Taller de la galería
⟦BG|bg_c04s02|Taller de la galería, 14:00; Presentes: Noah; Junto al lienzo a medio secar hay un periódico del año en que cerró la fábrica.⟧
⟦TIME|14:00⟧
Narrador: Junto al lienzo a medio secar hay un periódico del año en que cerró la fábrica.
Noah: Mi madre trabajaba allí. Nunca volvió a conseguir un empleo estable.
Narrador: Abre el anuncio corporativo y deja visibles los nombres de los directivos.
Noah: No te culpo por los errores de tu padre. Tampoco voy a fingir que no ocurrieron.
⟦FREE⟧

# SCENE｜Trastienda de la galería
⟦BG|bg_c04s03|Trastienda de la galería, 17:00; Presentes: Noah, Maya; Maya coloca el registro de la exposición sobre la mesa. Un símbolo antiguo aparece tras el marco.⟧
⟦TIME|17:00⟧
Narrador: Maya coloca el registro de la exposición sobre la mesa. Un símbolo antiguo aparece tras el marco.
Noah: Es el de la asociación de ayuda mutua de los trabajadores. Mi madre pertenecía a ella.
Maya: Puedo indicarte dónde consultar los archivos públicos.
Noah: ¿Hablamos del cuadro o de aquella historia? Las dos cosas están bien.
⟦SET|heiress_04_fact⟧
# CHOICE｜Explorar la historia de Noah con el grupo empresarial
#### A｜Comprar el cuadro en las condiciones de Noah
Narrador: Se registran las condiciones acordadas y la procedencia de la obra.
⟦OPT|A|set:heiress_04_a⟧
#### B｜No comprarlo, pero preguntar por su historia
Narrador: El cuadro queda en la galería; Noah puede compartir la historia pública.
⟦OPT|B|set:heiress_04_b⟧
#### C｜Salir de la galería por ahora
Narrador: Se conserva la posibilidad de contacto sin presuponer romance.
⟦OPT|C|set:heiress_04_c⟧
#·
Narrador: El reverso del marco lleva el mismo símbolo que el antiguo colgante de tu madre.

# CHAPTER 5｜Toda la ciudad espera tu baile
⟦GOAL|Decidir los límites sociales y públicos en la gala⟧
⟦DONE|flag|heiress_05_fact|Conocer la información clave|Narrador: Dante reconoce un nombre en el muro de donantes.⟧
⟦DONE|say|Expresar una de estas intenciones: Aceptar una invitación a bailar de tu elección; Asistir por tu cuenta; No asistir o marcharte temprano; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Retira la mano para dejar visible toda la inscripción.⟧

# SCENE｜Vestidor de la finca
⟦BG|bg_c05s01|Vestidor de la finca, 17:00; Presentes: Eleanor; Tres tarjetas de invitación esperan frente al espejo, cada una con una hora y un motivo.⟧
⟦TIME|17:00⟧
⟦IF|heiress_04_a⟧
Narrador: El acuerdo anterior sigue vigente: Se registran las condiciones acordadas y la procedencia de la obra.
⟦/IF⟧
⟦IF|heiress_04_b⟧
Narrador: El acuerdo anterior sigue vigente: El cuadro queda en la galería; Noah puede compartir la historia pública.
⟦/IF⟧
⟦IF|heiress_04_c⟧
Narrador: El acuerdo anterior sigue vigente: Se conserva la posibilidad de contacto sin presuponer romance.
⟦/IF⟧
Narrador: Tres tarjetas de invitación esperan frente al espejo, cada una con una hora y un motivo.
Eleanor: Uno quiere bailar, otro hablar de negocios y otro solo asegurarse de que llegues bien a casa.
Narrador: Separa las tarjetas sin ordenarlas por importancia.
Eleanor: Lo importante no es quién esté a tu lado. Es dónde quieres estar tú.
⟦FREE⟧

# SCENE｜Salón de la gala benéfica
⟦BG|bg_c05s02|Salón de la gala benéfica, 20:00; Presentes: Julian, Adrian, Noah; Bajo la lámpara, Julian extiende la mano. Adrian espera en silencio.⟧
⟦TIME|20:00⟧
Narrador: Bajo la lámpara, Julian extiende la mano. Adrian espera en silencio.
Julian: Un baile. Prometo no hablar de acciones.
Adrian: Si prefieres evitar a la prensa, puedo mostrarte una salida tranquila.
Noah: Hay una exposición al aire libre. No hace falta bailar.
Narrador: Ninguno toma la decisión por ti.
⟦FREE⟧

# SCENE｜Exposición de donantes
⟦BG|bg_c05s03|Exposición de donantes, 21:30; Presentes: Maya, Dante; Dante reconoce un nombre en el muro de donantes.⟧
⟦TIME|21:30⟧
Narrador: Dante reconoce un nombre en el muro de donantes.
Maya: La mayoría de los primeros beneficiarios eran empleados de la fábrica.
Dante: Mi madre también recibió ayuda de este fondo.
Narrador: Retira la mano para dejar visible toda la inscripción.
⟦SET|heiress_05_fact⟧
# CHOICE｜Decidir los límites sociales y públicos en la gala
#### A｜Aceptar una invitación a bailar de tu elección
Narrador: Solo se concreta la invitación aceptada; los demás respetan tu decisión.
⟦OPT|A|set:heiress_05_a⟧
#### B｜Asistir por tu cuenta
Narrador: La organización reserva un asiento independiente.
⟦OPT|B|set:heiress_05_b⟧
#### C｜No asistir o marcharte temprano
Narrador: Se conservan otras formas de contacto sin penalizar relaciones.
⟦OPT|C|set:heiress_05_c⟧
#·
Narrador: La lista de donantes incluye un fondo creado a nombre de tu madre.

# CHAPTER 6｜El guardaespaldas conoce tu pasado
⟦GOAL|Descubrir por qué Dante reconoce la reliquia⟧
⟦DONE|flag|heiress_06_fact|Conocer la información clave|Narrador: Dante guarda las llaves y saca una fotografía que conserva desde hace años.⟧
⟦DONE|say|Expresar una de estas intenciones: Hablar con Dante de la familia y el objeto; Pedir documentos que lo corroboren; Interrumpir la conversación personal; u otra alternativa igualmente viable.|Expresar tu intención|Dante: Entenderé si prefieres que otra persona investigue esta parte.⟧

# SCENE｜Patio de la finca
⟦BG|bg_c06s01|Patio de la finca, 09:00; Presentes: Dante; Dante acomoda un paraguas junto al auto y reconoce un colgante de la caja de recuerdos.⟧
⟦TIME|09:00⟧
⟦IF|heiress_05_a⟧
Narrador: El acuerdo anterior sigue vigente: Solo se concreta la invitación aceptada; los demás respetan tu decisión.
⟦/IF⟧
⟦IF|heiress_05_b⟧
Narrador: El acuerdo anterior sigue vigente: La organización reserva un asiento independiente.
⟦/IF⟧
⟦IF|heiress_05_c⟧
Narrador: El acuerdo anterior sigue vigente: Se conservan otras formas de contacto sin penalizar relaciones.
⟦/IF⟧
Narrador: Dante acomoda un paraguas junto al auto y reconoce un colgante de la caja de recuerdos.
Dante: Lo conozco. Tu madre ayudó a pagar la hospitalización de la mía.
Narrador: El hombre que casi nunca bromea guarda silencio durante un largo instante.
Dante: Acepté este trabajo por motivos personales. No me debes nada.
⟦FREE⟧

# SCENE｜Antigua oficina de ayuda mutua
⟦BG|bg_c06s02|Antigua oficina de ayuda mutua, 13:00; Presentes: Dante, Maya; Las paredes conservan listas de trabajadores. En el archivador quedan recibos antiguos.⟧
⟦TIME|13:00⟧
Narrador: Las paredes conservan listas de trabajadores. En el archivador quedan recibos antiguos.
Maya: Estos registros son públicos. Los datos privados requieren otro permiso.
Dante: Puedo demostrar que ayudó a mi familia. No sé qué ocurrió entre ella y el grupo.
Narrador: Coloca un recibo firmado por tu madre sobre la mesa.
⟦FREE⟧

# SCENE｜Garaje de la finca
⟦BG|bg_c06s03|Garaje de la finca, 19:00; Presentes: Dante; Dante guarda las llaves y saca una fotografía que conserva desde hace años.⟧
⟦TIME|19:00⟧
Narrador: Dante guarda las llaves y saca una fotografía que conserva desde hace años.
Dante: Un abogado investigaba la fábrica. Recuerdo su apellido.
Narrador: En el reverso figura A. Vale, con fecha anterior a la desaparición denunciada de tu padre.
Dante: Entenderé si prefieres que otra persona investigue esta parte.
⟦SET|heiress_06_fact⟧
# CHOICE｜Descubrir por qué Dante reconoce la reliquia
#### A｜Hablar con Dante de la familia y el objeto
Narrador: Puede compartir sus experiencias directas sin afirmar lo que desconoce.
⟦OPT|A|set:heiress_06_a⟧
#### B｜Pedir documentos que lo corroboren
Narrador: Solicita registros públicos a la asociación de ayuda mutua.
⟦OPT|B|set:heiress_06_b⟧
#### C｜Interrumpir la conversación personal
Narrador: Mantiene la distancia profesional y sigue trabajando.
⟦OPT|C|set:heiress_06_c⟧
#·
Narrador: El nombre del fotógrafo coincide con la fecha del encargo de Adrian.

# CHAPTER 7｜El registro de cumpleaños
⟦GOAL|Aclarar la relación de Adrian con la ayuda anónima⟧
⟦DONE|flag|heiress_07_fact|Conocer la información clave|Narrador: Adrian está frente al cristal; sus gemelos reflejan las luces de la ciudad.⟧
⟦DONE|say|Expresar una de estas intenciones: Dejar que Adrian explique el pasado; Solicitar una verificación externa; Rechazar la conversación personal; u otra alternativa igualmente viable.|Expresar tu intención|Adrian: Puedes saber la verdad antes de decidir si quieres que siga aquí.⟧

# SCENE｜Comedor del ático
⟦BG|bg_c07s01|Comedor del ático, 08:00; Presentes: Adrian, Eleanor; Un desayuno sencillo espera junto a una tarjeta de cumpleaños escrita a mano.⟧
⟦TIME|08:00⟧
⟦IF|heiress_06_a⟧
Narrador: El acuerdo anterior sigue vigente: Puede compartir sus experiencias directas sin afirmar lo que desconoce.
⟦/IF⟧
⟦IF|heiress_06_b⟧
Narrador: El acuerdo anterior sigue vigente: Solicita registros públicos a la asociación de ayuda mutua.
⟦/IF⟧
⟦IF|heiress_06_c⟧
Narrador: El acuerdo anterior sigue vigente: Mantiene la distancia profesional y sigue trabajando.
⟦/IF⟧
Narrador: Un desayuno sencillo espera junto a una tarjeta de cumpleaños escrita a mano.
Eleanor: No es de hoy. Lleva años en los archivos.
Adrian: Entonces solo conocía los datos básicos de la familia.
Narrador: En vez de quitarte la tarjeta, te entrega todo el sobre.
⟦FREE⟧

# SCENE｜Archivo del despacho jurídico
⟦BG|bg_c07s02|Archivo del despacho jurídico, 13:00; Presentes: Adrian; Las cajas de documentos están ordenadas por años, desde antes de tu mayoría de edad.⟧
⟦TIME|13:00⟧
Narrador: Las cajas de documentos están ordenadas por años, desde antes de tu mayoría de edad.
Adrian: La ayuda venía de un fideicomiso. Yo adelanté algunos pagos.
Adrian: Acepté un encargo confidencial de tu padre. Eso no me da derecho a intervenir en tu vida actual.
Narrador: Separa los pagos comprobados de sus honorarios.
⟦FREE⟧

# SCENE｜Ventanales del ático
⟦BG|bg_c07s03|Ventanales del ático, 21:00; Presentes: Adrian; Adrian está frente al cristal; sus gemelos reflejan las luces de la ciudad.⟧
⟦TIME|21:00⟧
Narrador: Adrian está frente al cristal; sus gemelos reflejan las luces de la ciudad.
Adrian: Si solo quieres que sea tu abogado, lo respetaré.
Narrador: Sobre la mesa hay un formulario de revocación en blanco.
Adrian: Puedes saber la verdad antes de decidir si quieres que siga aquí.
⟦SET|heiress_07_fact⟧
# CHOICE｜Aclarar la relación de Adrian con la ayuda anónima
#### A｜Dejar que Adrian explique el pasado
Narrador: Puede revelar lo que sabe y su papel en los pagos.
⟦OPT|A|set:heiress_07_a⟧
#### B｜Solicitar una verificación externa
Narrador: Un abogado independiente custodia el libro y verifica los pagos.
⟦OPT|B|set:heiress_07_b⟧
#### C｜Rechazar la conversación personal
Narrador: Adrian deja de insistir y mantiene disponible la entrega formal de su trabajo.
⟦OPT|C|set:heiress_07_c⟧
#·
Narrador: Una tarjeta de cumpleaños no enviada lleva la instrucción de no entregarla a la heredera.

# CHAPTER 8｜El baile de máscaras
⟦GOAL|Resolver el conflicto de intereses descubierto en la fiesta⟧
⟦DONE|flag|heiress_08_fact|Conocer la información clave|Narrador: Maya deja sobre la mesa una agenda obtenida legalmente.⟧
⟦DONE|say|Expresar una de estas intenciones: Exigir una explicación de la reunión privada; Conservar las pruebas para revisarlas; Retirarte del evento; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Por el borde de la carpeta asoma el título de una resolución del consejo.⟧

# SCENE｜Salón del museo privado
⟦BG|bg_c08s01|Salón del museo privado, 20:00; Presentes: Julian, Noah, Victoria; Suena la música del baile. Victoria habla en voz baja con una figura conocida.⟧
⟦TIME|20:00⟧
⟦IF|heiress_07_a⟧
Narrador: El acuerdo anterior sigue vigente: Puede revelar lo que sabe y su papel en los pagos.
⟦/IF⟧
⟦IF|heiress_07_b⟧
Narrador: El acuerdo anterior sigue vigente: Un abogado independiente custodia el libro y verifica los pagos.
⟦/IF⟧
⟦IF|heiress_07_c⟧
Narrador: El acuerdo anterior sigue vigente: Adrian deja de insistir y mantiene disponible la entrega formal de su trabajo.
⟦/IF⟧
Narrador: Suena la música del baile. Victoria habla en voz baja con una figura conocida.
Julian: Todos llevan máscara esta noche. Muy apropiado para este círculo.
Noah: Algunos ni siquiera la necesitan normalmente.
Narrador: Victoria te ve y dobla un documento.
⟦FREE⟧

# SCENE｜Pasillo lateral del museo
⟦BG|bg_c08s02|Pasillo lateral del museo, 20:40; Presentes: Adrian, Victoria; En el pasillo oscuro, Adrian sostiene un expediente sellado.⟧
⟦TIME|20:40⟧
Narrador: En el pasillo oscuro, Adrian sostiene un expediente sellado.
Victoria: ¿No aceptaste aquel encargo para detener la herencia?
Adrian: Lo di por terminado. Deja de usarlo como moneda de cambio.
Narrador: Los dos advierten tu presencia y callan.
⟦FREE⟧

# SCENE｜Sala de descanso del museo
⟦BG|bg_c08s03|Sala de descanso del museo, 21:15; Presentes: Adrian, Maya; Maya deja sobre la mesa una agenda obtenida legalmente.⟧
⟦TIME|21:15⟧
Narrador: Maya deja sobre la mesa una agenda obtenida legalmente.
Maya: Reunirse en privado no demuestra un delito. Estas fechas sí merecen revisión.
Adrian: Debí explicarte antes el conflicto. Tienes derecho a pedirme que me aparte.
Narrador: Por el borde de la carpeta asoma el título de una resolución del consejo.
⟦SET|heiress_08_fact⟧
# CHOICE｜Resolver el conflicto de intereses descubierto en la fiesta
#### A｜Exigir una explicación de la reunión privada
Narrador: Los involucrados deben explicar la reunión a asesores independientes.
⟦OPT|A|set:heiress_08_a⟧
#### B｜Conservar las pruebas para revisarlas
Narrador: Las fotos y registros quedan bajo custodia del equipo de cumplimiento.
⟦OPT|B|set:heiress_08_b⟧
#### C｜Retirarte del evento
Narrador: Conservas las pruebas y tu espacio personal.
⟦OPT|C|set:heiress_08_c⟧
#·
Narrador: La documentación incluye un borrador de resolución para impedir tu herencia.

# CHAPTER 9｜La disculpa más costosa
⟦GOAL|Evaluar el significado de la reparación que propone Julian⟧
⟦DONE|flag|heiress_09_fact|Conocer la información clave|Narrador: Julian se quita el reloj y deja al descubierto una marca oscura en la muñeca.⟧
⟦DONE|say|Expresar una de estas intenciones: Solicitar una revisión independiente de la compensación; Aceptar las disculpas sin prometer colaboración; Rechazar un arreglo privado; u otra alternativa igualmente viable.|Expresar tu intención|Julian: No tienes que perdonarme. Este documento sigue siendo parte de la investigación.⟧

# SCENE｜Antigua fábrica
⟦BG|bg_c09s01|Antigua fábrica, 10:00; Presentes: Julian, Maya; Varios extrabajadores están frente a la fábrica cerrada.⟧
⟦TIME|10:00⟧
⟦IF|heiress_08_a⟧
Narrador: El acuerdo anterior sigue vigente: Los involucrados deben explicar la reunión a asesores independientes.
⟦/IF⟧
⟦IF|heiress_08_b⟧
Narrador: El acuerdo anterior sigue vigente: Las fotos y registros quedan bajo custodia del equipo de cumplimiento.
⟦/IF⟧
⟦IF|heiress_08_c⟧
Narrador: El acuerdo anterior sigue vigente: Conservas las pruebas y tu espacio personal.
⟦/IF⟧
Narrador: Varios extrabajadores están frente a la fábrica cerrada.
Julian: Al comprarla elegí la reestructuración más rápida.
Maya: ¿Sabes cuántas familias perdieron sus ingresos?
Julian: En esa época solo miraba las cifras. Es responsabilidad mía.
⟦FREE⟧

# SCENE｜Sala de audiencia
⟦BG|bg_c09s02|Sala de audiencia, 15:00; Presentes: Julian, Robert; Julian entrega un plan de reparación a un revisor externo, no a ti para firmarlo.⟧
⟦TIME|15:00⟧
Narrador: Julian entrega un plan de reparación a un revisor externo, no a ti para firmarlo.
Julian: No voy a presentar este dinero como un regalo para ti.
Robert: Los afectados deben decidir si lo aceptan.
Narrador: Los periodistas empiezan a registrar la inesperada admisión.
⟦FREE⟧

# SCENE｜Mesa junto a la ventana del café
⟦BG|bg_c09s03|Mesa junto a la ventana del café, 18:00; Presentes: Julian; Julian se quita el reloj y deja al descubierto una marca oscura en la muñeca.⟧
⟦TIME|18:00⟧
Narrador: Julian se quita el reloj y deja al descubierto una marca oscura en la muñeca.
Julian: Soy bueno ganando. Eso no quiere decir que nunca me equivoque.
Narrador: Pone una copia de la autorización de compra sobre la mesa.
Julian: No tienes que perdonarme. Este documento sigue siendo parte de la investigación.
⟦SET|heiress_09_fact⟧
# CHOICE｜Evaluar el significado de la reparación que propone Julian
#### A｜Solicitar una revisión independiente de la compensación
Narrador: Una entidad externa evalúa la propuesta.
⟦OPT|A|set:heiress_09_a⟧
#### B｜Aceptar las disculpas sin prometer colaboración
Narrador: Quedan registradas sin cambiar los vínculos comerciales ni románticos.
⟦OPT|B|set:heiress_09_b⟧
#### C｜Rechazar un arreglo privado
Narrador: Las familias afectadas conservan las vías formales de reclamación.
⟦OPT|C|set:heiress_09_c⟧
#·
Narrador: Los documentos de adquisición revelan que otra persona aprobó los despidos.

# CHAPTER 10｜Un día sin dinero
⟦GOAL|Elegir tu propio ritmo de vida⟧
⟦DONE|flag|heiress_10_fact|Conocer la información clave|Narrador: Eleanor deja la tarjeta de contacto del vecino sobre la mesa.⟧
⟦DONE|say|Expresar una de estas intenciones: Planear una jornada cotidiana a tu gusto; Organizar un descanso de lujo; Descansar a solas; u otra alternativa igualmente viable.|Expresar tu intención|Eleanor: Mañana puedes descansar o seguir investigando. Tú eliges.⟧

# SCENE｜Barrio de tu antiguo departamento
⟦BG|bg_c10s01|Barrio de tu antiguo departamento, 10:00; Presentes: Noah, antiguo vecino; La panadería sigue abierta. Hasta el letrero es el mismo.⟧
⟦TIME|10:00⟧
⟦IF|heiress_09_a⟧
Narrador: El acuerdo anterior sigue vigente: Una entidad externa evalúa la propuesta.
⟦/IF⟧
⟦IF|heiress_09_b⟧
Narrador: El acuerdo anterior sigue vigente: Quedan registradas sin cambiar los vínculos comerciales ni románticos.
⟦/IF⟧
⟦IF|heiress_09_c⟧
Narrador: El acuerdo anterior sigue vigente: Las familias afectadas conservan las vías formales de reclamación.
⟦/IF⟧
Narrador: La panadería sigue abierta. Hasta el letrero es el mismo.
Noah: Da igual qué reloj lleves. Aquí el café sigue costando tres dólares.
Vecino: ¿Tu padre? Una vez vi a un hombre que buscaba a tu madre.
Narrador: Noah deja que tú lleves la conversación.
⟦FREE⟧

# SCENE｜Parque del barrio
⟦BG|bg_c10s02|Parque del barrio, 14:00; Presentes: Dante; Dante deja una bolsa de pan en una banca. No lleva su uniforme habitual.⟧
⟦TIME|14:00⟧
Narrador: Dante deja una bolsa de pan en una banca. No lleva su uniforme habitual.
Dante: Hoy no hay agenda formal. Si prefieres que me vaya, esperaré en otro sitio.
Narrador: Mira a los paseantes, menos tenso de lo normal.
Dante: A veces un día común y corriente es lo más difícil de conseguir.
⟦FREE⟧

# SCENE｜Sala del ático
⟦BG|bg_c10s03|Sala del ático, 19:00; Presentes: Eleanor; Eleanor deja la tarjeta de contacto del vecino sobre la mesa.⟧
⟦TIME|19:00⟧
Narrador: Eleanor deja la tarjeta de contacto del vecino sobre la mesa.
Eleanor: Está dispuesto a contar lo que vio, aunque no recuerda todo.
Narrador: La ciudad sigue igual. Tu cuenta tampoco cambió por las decisiones de hoy.
Eleanor: Mañana puedes descansar o seguir investigando. Tú eliges.
⟦SET|heiress_10_fact⟧
# CHOICE｜Elegir tu propio ritmo de vida
#### A｜Planear una jornada cotidiana a tu gusto
Narrador: Solo se suman quienes invites; los bienes no cambian.
⟦OPT|A|set:heiress_10_a⟧
#### B｜Organizar un descanso de lujo
Narrador: La encargada ofrece opciones y presupuestos; los gastos requieren confirmación.
⟦OPT|B|set:heiress_10_b⟧
#### C｜Descansar a solas
Narrador: Los demás respetan tu espacio y continúan los eventos cotidianos.
⟦OPT|C|set:heiress_10_c⟧
#·
Narrador: Un antiguo vecino ofrece información sobre una visita que hizo tu padre.

# CHAPTER 11｜El antiguo encargo del abogado
⟦GOAL|Decidir sobre la confianza y el vínculo profesional con Adrian⟧
⟦DONE|flag|heiress_11_fact|Conocer la información clave|Narrador: Eleanor trae el resumen de la reunión; Adrian espera fuera en lugar de entrar.⟧
⟦DONE|say|Expresar una de estas intenciones: Revocar o sustituir su representación; Mantenerlo con supervisión externa; Posponer la decisión; u otra alternativa igualmente viable.|Expresar tu intención|Eleanor: No tienes que decidir esta noche en quién confiarás el resto de tu vida.⟧

# SCENE｜Archivo corporativo
⟦BG|bg_c11s01|Archivo corporativo, 09:00; Presentes: Maya, Robert; Robert abre un expediente auditado sobre un encargo para impedir la transferencia.⟧
⟦TIME|09:00⟧
⟦IF|heiress_10_a⟧
Narrador: El acuerdo anterior sigue vigente: Solo se suman quienes invites; los bienes no cambian.
⟦/IF⟧
⟦IF|heiress_10_b⟧
Narrador: El acuerdo anterior sigue vigente: La encargada ofrece opciones y presupuestos; los gastos requieren confirmación.
⟦/IF⟧
⟦IF|heiress_10_c⟧
Narrador: El acuerdo anterior sigue vigente: Los demás respetan tu espacio y continúan los eventos cotidianos.
⟦/IF⟧
Narrador: Robert abre un expediente auditado sobre un encargo para impedir la transferencia.
Maya: El pagador está vinculado a la presidenta del consejo. Es anterior a la muerte de tu padre.
Robert: El despacho de Adrian recibió el pago.
Narrador: Abajo está su firma y la fecha posterior de cancelación.
⟦FREE⟧

# SCENE｜Sala del despacho jurídico
⟦BG|bg_c11s02|Sala del despacho jurídico, 14:00; Presentes: Adrian, abogado independiente; Adrian extiende su declaración de conflicto de intereses.⟧
⟦TIME|14:00⟧
Narrador: Adrian extiende su declaración de conflicto de intereses.
Adrian: Acepté el encargo. Luego vi que las pruebas no respaldaban lo que querían.
Adrian: Cancelarlo era mi deber. No es motivo para que tengas que perdonarme.
Abogado: Que siga representándote depende exclusivamente de ti.
⟦FREE⟧

# SCENE｜Estudio del ático
⟦BG|bg_c11s03|Estudio del ático, 20:00; Presentes: Adrian, Eleanor; Eleanor trae el resumen de la reunión; Adrian espera fuera en lugar de entrar.⟧
⟦TIME|20:00⟧
Narrador: Eleanor trae el resumen de la reunión; Adrian espera fuera en lugar de entrar.
Adrian: Si quieres que me vaya, entregaré todo como corresponde.
Narrador: Un anexo señala a otra posible beneficiaria sin verificar.
Eleanor: No tienes que decidir esta noche en quién confiarás el resto de tu vida.
⟦SET|heiress_11_fact⟧
# CHOICE｜Decidir sobre la confianza y el vínculo profesional con Adrian
#### A｜Revocar o sustituir su representación
Narrador: Otro abogado asume el trabajo y Adrian queda disponible como testigo.
⟦OPT|A|set:heiress_11_a⟧
#### B｜Mantenerlo con supervisión externa
Narrador: Se añade supervisión independiente y obligación de declarar conflictos.
⟦OPT|B|set:heiress_11_b⟧
#### C｜Posponer la decisión
Narrador: Los documentos quedan preservados para más adelante.
⟦OPT|C|set:heiress_11_c⟧
#·
Narrador: Un anexo del encargo identifica a otra posible reclamante de la herencia.

# CHAPTER 12｜La segunda heredera
⟦GOAL|Responder a una nueva reclamación de la herencia⟧
⟦DONE|flag|heiress_12_fact|Conocer la información clave|Narrador: Dos sobres, sellados con años de diferencia, esperan en la mesa.⟧
⟦DONE|say|Expresar una de estas intenciones: Solicitar una determinación jurídica neutral; Organizar una conversación no vinculante; Rechazar el contacto privado; u otra alternativa igualmente viable.|Expresar tu intención|Narrador: Uno lleva por título Sobre los errores que cometí.⟧

# SCENE｜Sala de recepción corporativa
⟦BG|bg_c12s01|Sala de recepción corporativa, 10:00; Presentes: Victoria, Morgan Vale, Robert; Una mujer adulta desconocida entra y coloca un acta de nacimiento sobre la mesa.⟧
⟦TIME|10:00⟧
⟦IF|heiress_11_a⟧
Narrador: El acuerdo anterior sigue vigente: Otro abogado asume el trabajo y Adrian queda disponible como testigo.
⟦/IF⟧
⟦IF|heiress_11_b⟧
Narrador: El acuerdo anterior sigue vigente: Se añade supervisión independiente y obligación de declarar conflictos.
⟦/IF⟧
⟦IF|heiress_11_c⟧
Narrador: El acuerdo anterior sigue vigente: Los documentos quedan preservados para más adelante.
⟦/IF⟧
Narrador: Una mujer adulta desconocida entra y coloca un acta de nacimiento sobre la mesa.
Morgan: No sé si mi reclamación prosperará. Pero merezco saber de dónde vengo.
Victoria: Este es el riesgo de la herencia del que hablé.
Robert: Hay que verificar los documentos. Una sola hoja no decide nada.
⟦FREE⟧

# SCENE｜Sala de mediación
⟦BG|bg_c12s02|Sala de mediación, 14:00; Presentes: Morgan, abogado independiente; Morgan despliega una carta de su madre.⟧
⟦TIME|14:00⟧
Narrador: Morgan despliega una carta de su madre.
Morgan: No vine a robarte la vida. Estoy harta de que me traten como si no existiera.
Abogado: El parentesco, la condición de beneficiaria y la validez del testamento son cuestiones distintas.
Narrador: Al pie de la carta figuran datos de contacto de tu padre.
⟦FREE⟧

# SCENE｜Biblioteca de la finca
⟦BG|bg_c12s03|Biblioteca de la finca, 19:00; Presentes: Eleanor, Robert; Dos sobres, sellados con años de diferencia, esperan en la mesa.⟧
⟦TIME|19:00⟧
Narrador: Dos sobres, sellados con años de diferencia, esperan en la mesa.
Eleanor: Tu padre sabía que alguien podría buscarte.
Robert: Hay que comprobar cada documento por separado. Una reliquia no demuestra todo.
Narrador: Uno lleva por título Sobre los errores que cometí.
⟦SET|heiress_12_fact⟧
# CHOICE｜Responder a una nueva reclamación de la herencia
#### A｜Solicitar una determinación jurídica neutral
Narrador: La reclamación se tramita sin congelar bienes no disputados transferidos legalmente.
⟦OPT|A|set:heiress_12_a⟧
#### B｜Organizar una conversación no vinculante
Narrador: La reclamante puede hablar; no se impone un acuerdo.
⟦OPT|B|set:heiress_12_b⟧
#### C｜Rechazar el contacto privado
Narrador: Se mantienen las notificaciones y la representación formal.
⟦OPT|C|set:heiress_12_c⟧
#·
Narrador: La carta de la reclamante demuestra que tu padre esperaba la disputa.

# CHAPTER 13｜La otra carta de tu padre
⟦GOAL|Decidir cómo afrontar la responsabilidad histórica del grupo⟧
⟦DONE|flag|heiress_13_fact|Conocer la información clave|Narrador: Robert extiende los registros de votación de años anteriores.⟧
⟦DONE|say|Expresar una de estas intenciones: Apoyar una investigación pública y un plan de reparación; Verificar primero en privado; Dejar la investigación conservando los documentos; u otra alternativa igualmente viable.|Expresar tu intención|Robert: Tu decisión solo afecta los bienes y derechos que realmente controlas.⟧

# SCENE｜Biblioteca de la finca
⟦BG|bg_c13s01|Biblioteca de la finca, 09:00; Presentes: Eleanor, Robert; Eleanor abre el sobre encontrado anoche y deja la carta boca arriba.⟧
⟦TIME|09:00⟧
⟦IF|heiress_12_a⟧
Narrador: El acuerdo anterior sigue vigente: La reclamación se tramita sin congelar bienes no disputados transferidos legalmente.
⟦/IF⟧
⟦IF|heiress_12_b⟧
Narrador: El acuerdo anterior sigue vigente: La reclamante puede hablar; no se impone un acuerdo.
⟦/IF⟧
⟦IF|heiress_12_c⟧
Narrador: El acuerdo anterior sigue vigente: Se mantienen las notificaciones y la representación formal.
⟦/IF⟧
Narrador: Eleanor abre el sobre encontrado anoche y deja la carta boca arriba.
Carta: Creí que salvar la empresa era salvar a todos. Me equivoqué.
Robert: Admite que aprobó la reestructuración y dejó constancia de medidas correctivas.
Narrador: Las fechas coinciden con el cierre de la fábrica.
⟦FREE⟧

# SCENE｜Asociación de ayuda mutua
⟦BG|bg_c13s02|Asociación de ayuda mutua, 14:00; Presentes: Noah, Maya; Noah pone una copia de la carta junto a una foto del antiguo lugar de trabajo de su madre.⟧
⟦TIME|14:00⟧
Narrador: Noah pone una copia de la carta junto a una foto del antiguo lugar de trabajo de su madre.
Noah: Hay gente que pasó toda su vida esperando esta disculpa.
Maya: Para que importe, deben participar los afectados. No basta una rueda de prensa.
Noah: Tú tienes derecho a tu postura. Yo también tengo derecho a mis sentimientos.
⟦FREE⟧

# SCENE｜Oficina de cumplimiento
⟦BG|bg_c13s03|Oficina de cumplimiento, 18:00; Presentes: Robert, Victoria; Robert extiende los registros de votación de años anteriores.⟧
⟦TIME|18:00⟧
Narrador: Robert extiende los registros de votación de años anteriores.
Victoria: Si vas a publicarlo, espero que revisen las decisiones de todos.
Narrador: La lista incluye a tu padre, directivos actuales y otros que ya se fueron.
Robert: Tu decisión solo afecta los bienes y derechos que realmente controlas.
⟦SET|heiress_13_fact⟧
# CHOICE｜Decidir cómo afrontar la responsabilidad histórica del grupo
#### A｜Apoyar una investigación pública y un plan de reparación
Narrador: Una entidad independiente conserva las pruebas y revisa la compensación aparte.
⟦OPT|A|set:heiress_13_a⟧
#### B｜Verificar primero en privado
Narrador: Se preservan los documentos y se aplaza la publicación.
⟦OPT|B|set:heiress_13_b⟧
#### C｜Dejar la investigación conservando los documentos
Narrador: Los afectados pueden continuar su propia investigación.
⟦OPT|C|set:heiress_13_c⟧
#·
Narrador: La última línea señala una lista de votos del consejo que nunca se publicó.

# CHAPTER 14｜Lo que mil millones no compran
⟦GOAL|Definir el límite entre la responsabilidad económica y tu vida privada⟧
⟦DONE|flag|heiress_14_fact|Conocer la información clave|Narrador: Cuatro invitaciones privadas de personas distintas están sobre el escritorio, sin condiciones comerciales.⟧
⟦DONE|say|Expresar una de estas intenciones: Mantener el control y establecer supervisión; Contratar gestores profesionales; Estudiar una venta o una iniciativa benéfica; u otra alternativa igualmente viable.|Expresar tu intención|Eleanor: Ahora puedes decidir qué merece tu tiempo.⟧

# SCENE｜Sala de reuniones del grupo
⟦BG|bg_c14s01|Sala de reuniones del grupo, 10:00; Presentes: Robert, Victoria; Los votos y las propuestas de gestión descansan uno junto a otro.⟧
⟦TIME|10:00⟧
⟦IF|heiress_13_a⟧
Narrador: El acuerdo anterior sigue vigente: Una entidad independiente conserva las pruebas y revisa la compensación aparte.
⟦/IF⟧
⟦IF|heiress_13_b⟧
Narrador: El acuerdo anterior sigue vigente: Se preservan los documentos y se aplaza la publicación.
⟦/IF⟧
⟦IF|heiress_13_c⟧
Narrador: El acuerdo anterior sigue vigente: Los afectados pueden continuar su propia investigación.
⟦/IF⟧
Narrador: Los votos y las propuestas de gestión descansan uno junto a otro.
Victoria: Puedes quedarte o marcharte. La empresa no puede seguir usando vidas como garantía.
Robert: Conservar el control, delegarlo o vender requiere un procedimiento formal.
Narrador: Ya no ponen en duda tus capacidades por tu origen.
⟦FREE⟧

# SCENE｜Invernadero de la finca
⟦BG|bg_c14s02|Invernadero de la finca, 15:00; Presentes: Noah, Dante; Noah apoya un cuadro sin terminar en la ventana; Dante cambia una lámpara rota.⟧
⟦TIME|15:00⟧
Narrador: Noah apoya un cuadro sin terminar en la ventana; Dante cambia una lámpara rota.
Noah: Aunque mañana decidas no hacer nada, hoy merece la pena.
Dante: Puedes delegar tu agenda. O reservarte el día entero.
Narrador: El invernadero queda en silencio. Nadie te exige una respuesta.
⟦FREE⟧

# SCENE｜Estudio del ático
⟦BG|bg_c14s03|Estudio del ático, 20:00; Presentes: Eleanor; Cuatro invitaciones privadas de personas distintas están sobre el escritorio, sin condiciones comerciales.⟧
⟦TIME|20:00⟧
Narrador: Cuatro invitaciones privadas de personas distintas están sobre el escritorio, sin condiciones comerciales.
Eleanor: Son invitaciones, no tareas pendientes.
Narrador: Una convocatoria del consejo permanece a su lado.
Eleanor: Ahora puedes decidir qué merece tu tiempo.
⟦SET|heiress_14_fact⟧
# CHOICE｜Definir el límite entre la responsabilidad económica y tu vida privada
#### A｜Mantener el control y establecer supervisión
Narrador: Se preparan nuevas reglas de gobierno corporativo; las relaciones quedan aparte.
⟦OPT|A|set:heiress_14_a⟧
#### B｜Contratar gestores profesionales
Narrador: Comienza la selección y conservas tus derechos de accionista.
⟦OPT|B|set:heiress_14_b⟧
#### C｜Estudiar una venta o una iniciativa benéfica
Narrador: Se inicia una valoración independiente sin venta automática.
⟦OPT|C|set:heiress_14_c⟧
#·
Narrador: Cuatro invitaciones personales muy distintas llegan el mismo día.

# CHAPTER 15｜La elección de la heredera
⟦GOAL|Elegir el rumbo de tu vida conservando tu libertad⟧
⟦DONE|flag|heiress_15_fact|Conocer la información clave|Narrador: Se encienden las luces de la ciudad. El antiguo colgante sigue en el escritorio.⟧
⟦DONE|say|Expresar una de estas intenciones: Seguir dirigiendo el grupo y construir tu vida; Dar prioridad a tu libertad personal; Mantener abiertas las posibilidades; u otra alternativa igualmente viable.|Expresar tu intención|Eleanor: ¿Adónde quieres ir mañana? ¿O prefieres dormir hasta tarde?⟧

# SCENE｜Piso ejecutivo del grupo
⟦BG|bg_c15s01|Piso ejecutivo del grupo, 10:00; Presentes: Robert, Victoria; La propuesta que cuestionaba tu capacidad ha sido sustituida por un plan anual que puedes revisar.⟧
⟦TIME|10:00⟧
⟦IF|heiress_14_a⟧
Narrador: El acuerdo anterior sigue vigente: Se preparan nuevas reglas de gobierno corporativo; las relaciones quedan aparte.
⟦/IF⟧
⟦IF|heiress_14_b⟧
Narrador: El acuerdo anterior sigue vigente: Comienza la selección y conservas tus derechos de accionista.
⟦/IF⟧
⟦IF|heiress_14_c⟧
Narrador: El acuerdo anterior sigue vigente: Se inicia una valoración independiente sin venta automática.
⟦/IF⟧
Narrador: La propuesta que cuestionaba tu capacidad ha sido sustituida por un plan anual que puedes revisar.
Robert: Tus decisiones anteriores siguen en el registro.
Victoria: Podemos seguir trabajando juntos o reorganizarnos formalmente.
Narrador: La ciudad no ha cambiado desde el primer día. Tus opciones sí.
⟦FREE⟧

# SCENE｜Terraza de la finca
⟦BG|bg_c15s02|Terraza de la finca, 16:00; Presentes: Eleanor, Dante; Hay bebidas en la terraza; el camino de entrada conduce hacia la ciudad.⟧
⟦TIME|16:00⟧
Narrador: Hay bebidas en la terraza; el camino de entrada conduce hacia la ciudad.
Dante: Si quieres viajar, puedo ayudarte a organizar la seguridad. También puedes ir sola.
Eleanor: Quien te agrade será bienvenido, pero nadie tiene que quedarse por obligación.
Narrador: Deja las invitaciones sin respuesta sobre la mesa.
⟦FREE⟧

# SCENE｜Ventanales del ático
⟦BG|bg_c15s03|Ventanales del ático, 21:00; Presentes: Eleanor; Se encienden las luces de la ciudad. El antiguo colgante sigue en el escritorio.⟧
⟦TIME|21:00⟧
Narrador: Se encienden las luces de la ciudad. El antiguo colgante sigue en el escritorio.
Eleanor: Esta es tu vida, no un segundo testamento de tu padre.
Narrador: La fortuna, los vínculos, los hallazgos y tus decisiones siguen siendo parte de tu historia.
Eleanor: ¿Adónde quieres ir mañana? ¿O prefieres dormir hasta tarde?
⟦SET|heiress_15_fact⟧
# CHOICE｜Elegir el rumbo de tu vida conservando tu libertad
#### A｜Seguir dirigiendo el grupo y construir tu vida
Narrador: Se habilitan eventos empresariales y cotidianos continuos.
⟦OPT|A|set:heiress_15_a⟧
#### B｜Dar prioridad a tu libertad personal
Narrador: Se habilitan viajes, arte y vida social independiente.
⟦OPT|B|set:heiress_15_b⟧
#### C｜Mantener abiertas las posibilidades
Narrador: Continúa la interacción cotidiana sin un rumbo obligatorio.
⟦OPT|C|set:heiress_15_c⟧
#·
Narrador: La agenda de mañana está en blanco, esperando que escribas lo siguiente.

# CHAPTER 1｜Lunes: mi nuevo subordinado
⟦GOAL|Decide si la empresa debe saber lo del beso|Decide si la empresa debe saber lo del beso⟧
⟦DONE|flag|office_c01_seen|Descubre el hecho clave|Narración：En el borde de la imagen se distingue media silueta con una acreditación del personal del evento.⟧
⟦DONE|say|Expresar la intención de informar por iniciativa propia del encuentro del sábado y de la amenaza o conservar el correo y comprobar primero su origen, o aplazar la denuncia|Gestiona el correo|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Sala de reuniones
⟦BG|office_c01s01|Sala de reuniones⟧
⟦TIME|09:00⟧
Narración：Son las nueve del lunes. No has probado el café cuando Rachel deja ante ti el currículum del nuevo empleado.
Rachel：“Adrian Cole, treinta y cuatro años. Se encargará de nuestro cliente más exigente.”
Narración：Se abre la puerta. Traje gris oscuro, pelo castaño y los mismos ojos que viste de madrugada el sábado.
Adrian：“Encantado de conocerla, directora creativa.”
Narración：Te tiende la mano. Su rostro no delata nada.
Narración：El beso del sábado, sin intercambio de apellidos, acaba de adquirir uno muy inoportuno.
Narración：Al soltarte la mano, mira fugazmente tu oreja. Un segundo después pregunta a Rachel por los plazos.
⟦FREE⟧


# SCENE｜Sala de descanso
⟦BG|office_c01s02|Sala de descanso⟧
⟦TIME|11:40⟧
Narración：La cafetera zumba mientras los compañeros se alejan por el pasillo.
Adrian：“Quería devolverte esto el sábado, pero te fuiste demasiado deprisa.”
Narración：Saca un pendiente de plata del bolsillo interior de la chaqueta y lo deja sobre la encimera.
Adrian：“Firmé el contrato hace dos semanas. Hasta esta mañana no sabía que tú evaluarías mi desempeño.”
Narración：Se oyen pasos. Él pasa al otro lado de la máquina y toma un vaso de papel.
Adrian：“No mezclaré el trabajo con mi vida privada. Y no he olvidado el sábado.”
Adrian：“Pensaba llamarte hoy. Parece que hasta preguntarte por el fin de semana exige encontrar el momento adecuado.”
⟦FREE⟧


# SCENE｜Aparcamiento subterráneo
⟦BG|office_c01s03|Aparcamiento subterráneo⟧
⟦TIME|18:35⟧
Narración：Una hilera de luces blancas ilumina los ascensores. Adrian sale de otro ascensor.
Narración：Te llega un correo de un remitente desconocido: «¿Le importaría dar explicaciones, señora directora?».
Narración：Adjunta una foto de la terraza del sábado. El perfil del hombre es inconfundible.
Narración：El mensaje dice: Explíquese antes del miércoles o la junta recibirá una copia.
Adrian：“Es de la recepción. Guarda el correo original. Todavía no respondas.”
Adrian：“Si alguien quiere que te arrepientas de aquel beso, no quiero que tengas que enfrentarte a esa persona sola por mi culpa.”
Narración：Su expresión cambia al examinar el borde de la foto.
⟦SET|office_c01_seen⟧


# CHOICE｜¿Qué harás con el correo anónimo?
#### A｜Informar por iniciativa propia del encuentro del sábado y de la amenaza
Narración：Se registran por separado el correo y la fecha del encuentro. Rachel recibe el informe formal.
⟦OPT|A|set:office_c01_A⟧
#### B｜Conservar el correo y comprobar primero su origen, o aplazar la denuncia
Narración：Se guarda el correo original por separado. Aún no se presenta ningún informe formal.
⟦OPT|B|set:office_c01_B⟧
#·
Narración：En el borde de la imagen se distingue media silueta con una acreditación del personal del evento.

# CHAPTER 2｜Toda la oficina está pendiente
⟦GOAL|Protege el reconocimiento de tu trabajo|Protege el reconocimiento de tu trabajo⟧
⟦DONE|flag|office_c02_seen|Descubre el hecho clave|Narración：El documento del segundo correo pertenece a una investigación archivada hace tres años.⟧
⟦DONE|say|Expresar la intención de revelar el reparto de tareas y el historial de versiones o mantener tus objeciones y solicitar una revisión independiente|Aclara la autoría|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Zona de proyectos
⟦BG|office_c02s01|Zona de proyectos⟧
⟦TIME|10:20⟧
⟦IF|office_c01_A⟧
Narración：El informe de anoche consta en el expediente. Rachel ha acusado recibo sin sacar conclusiones.
⟦ELSE⟧
Narración：El correo de anoche sigue en tu archivo privado y no forma parte de una investigación formal.
⟦/IF⟧
Narración：Al día siguiente, la videollamada con el cliente comienza con la propuesta publicitaria revisada por Adrian en pantalla.
Cliente：“Ese texto es brillante. Lo escribió la propia directora creativa, ¿verdad?”
Adrian：“Yo lo revisé. La estrategia original es suya. Todo consta en el historial de versiones.”
Narración：La sala queda en silencio. Martin deja el bolígrafo y os mira a los dos.
Martin：“¿Tantas ganas tienes de demostrar lo que vales, recién llegado?”
Narración：Adrian proyecta el historial completo. Prefiere incomodar a todos antes que atribuirse el mérito ajeno.
⟦FREE⟧


# SCENE｜Sala de reuniones acristalada
⟦BG|office_c02s02|Sala de reuniones acristalada⟧
⟦TIME|13:15⟧
Narración：El sol de la tarde atraviesa el cristal mientras Adrian abre antiguas propuestas en la pantalla.
Adrian：“Este eslogan también apareció hace tres años. ¿Recuerdas quién escribió el original?”
Narración：Faltan dos anexos del archivo. Solo queda la última página, con la firma.
Narración：Contempla el historial vacío, con el dedo inmóvil sobre el panel táctil.
Adrian：“Busco el original, no un chivo expiatorio.”
Narración：No explica por qué sabe tanto de una publicidad antigua.
Adrian：“Hay frases que acompañan toda la vida a quien las escribió.”
⟦FREE⟧


# SCENE｜Vestíbulo de la empresa
⟦BG|office_c02s03|Vestíbulo de la empresa⟧
⟦TIME|18:15⟧
Narración：Martin está junto a una columna de mármol con la convocatoria de la reunión de socios.
Martin：“Han adelantado la votación al viernes. Dicen que últimamente tú y el nuevo trabajáis muy estrechamente.”
Narración：Ve a Adrian acercarse desde el otro lado y sonríe con malicia.
Narración：Tu teléfono vuelve a iluminarse. Una cuenta anónima te ha enviado un documento escaneado de hace tres años.
Narración：Abajo figura una firma que conoces demasiado bien.
Narración：Martin os mira alternativamente, como si esperara una expresión que confirmara sus sospechas.
Adrian：“¿Dónde has visto esto antes?”
⟦SET|office_c02_seen⟧


# CHOICE｜¿Cómo resolverás la disputa sobre la autoría?
#### A｜Revelar el reparto de tareas y el historial de versiones
Narración：El cliente y el equipo reciben el registro completo de aportaciones, que permite documentar la disputa.
⟦OPT|A|set:office_c02_A⟧
#### B｜Mantener tus objeciones y solicitar una revisión independiente
Narración：Se programa una revisión y se suspende la propuesta definitiva.
⟦OPT|B|set:office_c02_B⟧
#·
Narración：El documento del segundo correo pertenece a una investigación archivada hace tres años.

# CHAPTER 3｜Él recuerda lo que tú has olvidado
⟦GOAL|Descubre su conexión con tu pasado|Descubre su conexión con tu pasado⟧
⟦DONE|flag|office_c03_seen|Descubre el hecho clave|Narración：Te muestra un anexo de la investigación por despido que lleva tu firma.⟧
⟦DONE|say|Expresar la intención de preguntar por su relación con el caso y averiguar el nombre de su antiguo empleador o suspender el contacto personal y solicitar primero acceso formal al archivo|Aclara su pasado|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Archivo
⟦BG|office_c03s01|Archivo⟧
⟦IF|office_c02_A⟧
Narración：El cliente ha recibido el registro público de autoría, que justifica la solicitud de acceso al archivo.
⟦ELSE⟧
Narración：La revisión independiente ha registrado la disputa. Todavía hay que verificar los documentos.
⟦/IF⟧
Narración：Los fluorescentes blanquean las copias. En la esquina superior derecha destaca una referencia creativa de hace tres años.
Adrian：“Lo clasificaron como una filtración de datos del cliente, no como una disputa de autoría.”
Narración：Traza con lápiz una línea entre dos números de página no consecutivos.
Narración：Falta una página entera.
Narración：El crujido del papel suena especialmente fuerte. La página perdida podría importar más que la firma conservada.
⟦FREE⟧


# SCENE｜Recepción del cliente
⟦BG|office_c03s02|Recepción del cliente⟧
Narración：Un camarero trae champán. El cliente recita alegremente el eslogan premiado.
Adrian：“El primer borrador decía: «No esperes a que la ciudad se duerma». Cambiaron «se duerma» por «despierte».”
Narración：La copa del cliente se detiene en el aire. Pregunta cómo conoce Adrian aquel borrador descartado.
Narración：Adrian te mira y, por una vez, no intenta suavizar la situación.
Narración：La risa vacilante del cliente cambia el ambiente de una recepción que debía celebrarte a ti.
⟦FREE⟧


# SCENE｜Terraza del hotel
⟦BG|office_c03s03|Terraza del hotel⟧
Narración：La barandilla está fría. Las mismas guirnaldas del sábado siguen encendidas.
Adrian：“Yo escribí aquel anuncio. También perdí mi empleo por él.”
Narración：No te toca. Deja un papel doblado sobre la barandilla.
Narración：Tu firma aparece al pie, bajo el encabezado de un anexo de la investigación por despido.
Adrian：“A veces desearía haber conocido a otra persona aquella noche. Al menos habría podido enamorarme sin sentirme culpable.”
Adrian：“Aquella noche quería volver a besarte. Ahora ni siquiera me atrevo a dar por hecho que quieras verme.”
⟦SET|office_c03_seen⟧


# CHOICE｜¿Cómo responderás a su revelación?
#### A｜Preguntar por su relación con el caso y averiguar el nombre de su antiguo empleador
Narración：Adrian autoriza que conste el nombre de su antiguo empleador en el registro independiente. La investigación se amplía a su antiguo estudio.
⟦OPT|A|set:office_c03_A⟧
#### B｜Suspender el contacto personal y solicitar primero acceso formal al archivo
Narración：Cesan las invitaciones privadas. Las solicitudes de documentos pasan por los canales formales.
⟦OPT|B|set:office_c03_B⟧
#·
Narración：Te muestra un anexo de la investigación por despido que lleva tu firma.


# CHAPTER 4｜Una disculpa con tres años de retraso
⟦GOAL|Afronta una verdad que llega tres años tarde|Afronta una verdad que llega tres años tarde⟧
⟦DONE|flag|office_c04_seen|Descubre el hecho clave|Narración：El antiguo proveedor afirma que alguien le ordenó conservar solo la última página.⟧
⟦DONE|say|Expresar la intención de solicitar una investigación independiente y entregar tus documentos originales firmados o pedir a Adrian que revele sus pruebas antes de decidir si declaras|Afronta el caso|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Cafetería independiente
⟦BG|office_c04s01|Cafetería independiente⟧
⟦IF|office_c03_A⟧
Narración：Adrian ha autorizado identificar a su antiguo empleador. La investigación incluye ahora su anterior estudio.
⟦ELSE⟧
Narración：Han cesado las invitaciones privadas y las solicitudes de documentos siguen los cauces formales.
⟦/IF⟧
Narración：En la cafetería pide un café solo, pero no lo prueba.
Adrian：“Aquel año apenas podía pagar el alquiler. Bastaba una llamada para pedir referencias y los reclutadores dejaban de contactarme.”
Narración：Deja sobre la mesa una carta de rechazo fechada al día siguiente de que recibieras el premio.
Adrian：“Necesito saber qué viste realmente entonces.”
Adrian：“Durante el peor mes de mi vida vi tu entrevista por el premio. Apagué la televisión, pero recordé tu nombre.”
⟦FREE⟧


# SCENE｜Archivo
⟦BG|office_c04s02|Archivo⟧
Narración：La fotocopiadora expulsa la última página. Tanto la firma como la letra son realmente tuyas.
Adrian：“No te pido que finjas no reconocer esa firma.”
Narración：Presiona el índice original contra el mostrador de cristal. La numeración de anexos salta del dos al cuatro.
Narración：Suena un ascensor fuera. Llega el archivero para recoger la carpeta prestada.
Narración：Esa misma firma estuvo junto a un trofeo. Ahora figura en los documentos de un hombre que perdió su trabajo.
⟦FREE⟧


# SCENE｜Sala de asesoría jurídica
⟦BG|office_c04s03|Sala de asesoría jurídica⟧
Narración：En la pantalla aparece la respuesta de un antiguo proveedor.
Proveedor：“Tengo el original, pero no quiero que vuelvan a tratarme como responsable de la filtración.”
Narración：El personal jurídico desliza un formulario para entregar las pruebas. Un abogado independiente puede designar al destinatario.
Narración：Una frase en pantalla une de pronto dos vidas muy distintas de hace tres años.
Narración：El correo termina: Alguien me dijo que conservara solo la última página.
⟦SET|office_c04_seen⟧


# CHOICE｜¿Cómo afrontarás la injusticia de hace tres años?
#### A｜Solicitar una investigación independiente y entregar tus documentos originales firmados
Narración：Se programa la investigación independiente. Tu documento original firmado queda pendiente de verificación.
⟦OPT|A|set:office_c04_A⟧
#### B｜Pedir a Adrian que revele sus pruebas antes de decidir si declaras
Narración：La solicitud de pruebas llega al abogado de Adrian. Todavía no se ha fijado fecha para declarar.
⟦OPT|B|set:office_c04_B⟧
#·
Narración：El antiguo proveedor afirma que alguien le ordenó conservar solo la última página.


# CHAPTER 5｜No me mires así en el trabajo
⟦GOAL|Decide cómo separar el trabajo del deseo|Decide cómo separar el trabajo del deseo⟧
⟦DONE|flag|office_c05_seen|Descubre el hecho clave|Narración：Rachel anuncia que ambos debéis viajar juntos al día siguiente para la presentación.⟧
⟦DONE|say|Expresar la intención de iniciar una recusación formal y cambiar la estructura de supervisión del proyecto o poner en pausa el romance y conservar tus responsabilidades actuales|Fija límites laborales|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Sala de revisión creativa
⟦BG|office_c05s01|Sala de revisión creativa⟧
⟦IF|office_c04_A⟧
Narración：Se ha programado la investigación independiente y se verificará tu firma original.
⟦ELSE⟧
Narración：El abogado de Adrian ha recibido la solicitud de pruebas. Tu declaración sigue pendiente.
⟦/IF⟧
Narración：Martin ha incorporado la disputa de autoría a la evaluación para el puesto de socia.
Martin：“Dirigir un equipo requiere habilidad, sobre todo cuando hay ciertos empleados nuevos.”
Narración：Rachel ignora la broma y anuncia que un tercero independiente evaluará el proyecto.
Narración：Adrian entrega su hoja de puntuación a la secretaria sin mirar hacia tu asiento.
Narración：Alguien reprime una risa. Adrian aprieta la mandíbula, pero no le da a Martin más munición.
⟦FREE⟧


# SCENE｜Oficina de noche
⟦BG|office_c05s02|Oficina de noche⟧
Narración：Solo quedan encendidas las luces de emergencia. Adrian deja dos propuestas en tu mesa.
Adrian：“Una conserva las aportaciones originales. La otra incluye las modificaciones solicitadas por el cliente. Ambas tienen historial de versiones.”
Narración：Recoge su abrigo. Su mirada se posa en el pendiente de plata de la esquina de tu mesa.
Adrian：“No quiero que nadie diga que hasta lo que sientes por mí formaba parte de un trato.”
Adrian：“¿Sabes qué ha sido lo más difícil hoy? No contenerme con Martin, sino fingir que no conocía a la mujer del sábado.”
Adrian：“Puedo mantenerme lejos. Pero no quiero fingir que aquella noche no significó nada para mí.”
⟦FREE⟧


# SCENE｜Restaurante del barrio
⟦BG|office_c05s03|Restaurante del barrio⟧
Narración：La mesa es pequeña. Él aparta un poco su silla.
Adrian：“Si quieres seguir conociéndome, primero tengo que dejar de depender directamente de ti.”
Narración：Coloca junto al menú una solicitud de traslado todavía sin presentar.
Narración：Afuera, la gente pasa deprisa bajo los paraguas. Apenas ha tocado su cena.
Narración：Aparece en tu teléfono el aviso de Rachel: mañana por la mañana ambos debéis viajar a Boston para presentar la propuesta.
⟦SET|office_c05_seen⟧


# CHOICE｜¿Cómo separarás la relación personal de la profesional?
#### A｜Iniciar una recusación formal y cambiar la estructura de supervisión del proyecto
Narración：Se registra la solicitud de recusación. La evaluación del proyecto pasa temporalmente a un responsable independiente.
⟦OPT|A|set:office_c05_A⟧
#### B｜Poner en pausa el romance y conservar tus responsabilidades actuales
Narración：Se mantienen las funciones actuales y se suspende la relación privada.
⟦OPT|B|set:office_c05_B⟧
#·
Narración：Rachel anuncia que ambos debéis viajar juntos al día siguiente para la presentación.


# CHAPTER 6｜¿Una sola habitación? Dos caminos
⟦GOAL|Evita que una vieja fotografía reescriba el presente|Evita que una vieja fotografía reescriba el presente⟧
⟦DONE|flag|office_c06_seen|Descubre el hecho clave|Narración：La captura ya ha llegado al grupo de socios.⟧
⟦DONE|say|Expresar la intención de aclarar el contexto de la foto al cliente y dejar constancia por escrito o solicitar que la retiren sin revelar por ahora detalles privados|Responde a la foto|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Recepción del hotel del cliente en Boston
⟦BG|office_c06s01|Recepción del hotel del cliente en Boston⟧
⟦IF|office_c05_A⟧
Narración：Se ha presentado la recusación. Un responsable independiente evalúa temporalmente el proyecto.
⟦ELSE⟧
Narración：Conservas tus tareas en el proyecto y la relación privada está en pausa.
⟦/IF⟧
Narración：La recepcionista del hotel de Boston revisa el sistema varias veces. La reserva incluye una sola habitación.
Adrian：“Necesitamos dos habitaciones separadas, por favor. También sirve otro hotel cercano.”
Narración：El gerente de turno empieza a llamar. El representante del cliente os entrega dos etiquetas para el equipaje.
Narración：La lluvia azota las puertas giratorias y el tráfico de la ciudad empieza a ralentizarse.
Narración：La recepcionista coloca dos montones separados de tarjetas. El cristal refleja a dos personas por fin lejos de la oficina.
⟦FREE⟧


# SCENE｜Vestíbulo del hotel
⟦BG|office_c06s02|Vestíbulo del hotel⟧
Narración：Hay dos tazas de té caliente junto al sofá. Por fin llama otro hotel.
Adrian：“Sí pensé en volver a verte después del sábado.”
Narración：Desliza hacia ti la confirmación de la nueva habitación sin acercarse más.
Adrian：“Pero lo que quiero saber es si seguirías queriendo verme cuando no necesites que nadie haga nada por ti.”
Narración：Su breve sonrisa es exactamente la que recuerdas de la terraza, y enseguida desaparece.
Adrian：“Vi una joyería de plata en el aeropuerto y casi entré. Luego recordé que ya te había devuelto el pendiente.”
⟦FREE⟧


# SCENE｜Cafetería del hotel por la mañana
⟦BG|office_c06s03|Cafetería del hotel por la mañana⟧
Narración：A la mañana siguiente, el representante del cliente os muestra entusiasmado un álbum compartido del evento de la empresa.
Representante del cliente：“Ya le envié esta a Martin. Hacéis un gran equipo.”
Narración：En pantalla aparece una antigua foto de grupo de la recepción en Nueva York, fechada erróneamente como si fuera de anoche.
Narración：En las manos equivocadas, un momento corriente puede convertirse en una historia completamente distinta.
Narración：El contador de mensajes sin leer del grupo de socios sube a nueve.
⟦SET|office_c06_seen⟧


# CHOICE｜¿Cómo responderás a la foto engañosa?
#### A｜Aclarar el contexto de la foto al cliente y dejar constancia por escrito
Narración：El cliente recibe la corrección de la fecha. El correo original se incorpora al expediente.
⟦OPT|A|set:office_c06_A⟧
#### B｜Solicitar que la retiren sin revelar por ahora detalles privados
Narración：El cliente recibe la solicitud de retirada. Los investigadores verifican la captura de forma independiente.
⟦OPT|B|set:office_c06_B⟧
#·
Narración：La captura ya ha llegado al grupo de socios.


# CHAPTER 7｜Alguien quiere verte caer en la tentación
⟦GOAL|Decide cuánto de tu vida privada revelar|Decide cuánto de tu vida privada revelar⟧
⟦DONE|flag|office_c07_seen|Descubre el hecho clave|Narración：El número de dispositivo apunta a la impresora que utiliza la asistente de Martin.⟧
⟦DONE|say|Expresar la intención de autorizar una revisión independiente de los registros privados estrictamente necesarios o rechazar la divulgación de contenido íntimo y recurrir a registros de viajes y recursos humanos|Protege tu intimidad|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Sala de audiencias de la empresa
⟦BG|office_c07s01|Sala de audiencias de la empresa⟧
⟦IF|office_c06_A⟧
Narración：El cliente recibió la fecha corregida de la foto y el correo original consta en el expediente.
⟦ELSE⟧
Narración：El cliente recibió la solicitud de retirada. Los investigadores siguen verificando la captura por su cuenta.
⟦/IF⟧
Narración：Se cierra la puerta de cristal y una investigadora independiente lee la denuncia anónima.
Investigadora：“Se alega que se intercambiaron oportunidades laborales por una relación personal. No se ha alcanzado ninguna conclusión.”
Narración：Martin no aparece como denunciante, pero los anexos están organizados con un cuidado poco habitual.
Narración：La evaluación de Adrian y la foto del sábado aparecen en la misma diapositiva.
Narración：Amplían vuestro beso para que lo examinen desconocidos. La noche que creías solo vuestra se ha convertido en una prueba.
⟦FREE⟧


# SCENE｜Puesto de trabajo
⟦BG|office_c07s02|Puesto de trabajo⟧
⟦IF|office_c01_A⟧
Narración：La investigadora recupera la cronología original registrada el lunes, descartando que os conocierais después de la incorporación de Adrian.
⟦ELSE⟧
Narración：La investigadora solicita marcas de tiempo independientes al servicio de correo y a recursos humanos. Aún hay que verificar el vacío del registro inicial.
⟦/IF⟧
Narración：El monitor muestra las fechas de los correos junto a la firma del contrato laboral de Adrian.
Asistente de investigación：“El encuentro anterior a su incorporación y las asignaciones posteriores son cuestiones distintas que deben verificarse.”
Narración：Resalta solo los periodos pertinentes y elimina el contenido privado de la vista previa.
Narración：Detrás hay un registro de impresión. En su esquina inferior figura un número de dispositivo.
Narración：Una grapa une su fecha de incorporación a tus registros de propuestas, como si hubieran editado el propio tiempo.
⟦FREE⟧


# SCENE｜Sala de reuniones vacía
⟦BG|office_c07s03|Sala de reuniones vacía⟧
Narración：Adrian arrastra una silla hasta el otro extremo de la mesa.
Adrian：“Entregaré mis registros. Tú decides sobre tu intimidad.”
Narración：La asistente compara los registros de dispositivos y rodea el identificador de impresora de los anexos de la denuncia.
Adrian：“Ya me han acusado falsamente antes. No te pediré que confíes en mí solo porque te gusto.”
Narración：La impresora está registrada en la planta donde trabaja la asistente de Martin.
⟦SET|office_c07_seen⟧


# CHOICE｜¿Cuánto de tu vida privada estás dispuesta a revelar?
#### A｜Autorizar una revisión independiente de los registros privados estrictamente necesarios
Narración：Solo se autorizan los extractos imprescindibles para una revisión confidencial. El resto del material sigue siendo privado.
⟦OPT|A|set:office_c07_A⟧
#### B｜Rechazar la divulgación de contenido íntimo y recurrir a registros de viajes y recursos humanos
Narración：La investigadora utiliza registros de viajes y documentos independientes de recursos humanos en lugar de correspondencia privada.
⟦OPT|B|set:office_c07_B⟧
#·
Narración：El número de dispositivo apunta a la impresora que utiliza la asistente de Martin.


# CHAPTER 8｜Creías que te estaba protegiendo
⟦GOAL|Comprende por qué quiere dejar tu equipo|Comprende por qué quiere dejar tu equipo⟧
⟦DONE|flag|office_c08_seen|Descubre el hecho clave|Narración：Su abogado dice que ya había escrito tu nombre en la solicitud inicial.⟧
⟦DONE|say|Expresar la intención de preguntar directamente por qué se incorporó a la empresa y solicitar pruebas o tomarse un tiempo separados y pedir a los abogados que entreguen el material pertinente|Aclara por qué vino|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Azotea
⟦BG|office_c08s01|Azotea⟧
⟦IF|office_c07_A⟧
Narración：Solo se han autorizado los extractos imprescindibles para la revisión confidencial; el resto permanece privado.
⟦ELSE⟧
Narración：La investigadora recurre a registros de viajes y documentos independientes de recursos humanos en vez de correspondencia privada.
⟦/IF⟧
Narración：Sopla un viento fuerte. Una carpeta transparente sujeta la solicitud de traslado de Adrian.
Adrian：“Prefiero perder este proyecto antes que permitir que alguien utilice nuestra relación para presionarte.”
Narración：Sujeta el borde de la carpeta mientras espera que recursos humanos confirme la cita.
Narración：Silencia una llamada de su abogado, pero la pantalla sigue encendida unos segundos.
Adrian：“Lo último que quiero es que un día pienses en mí y solo recuerdes lo que perdiste por mi culpa.”
⟦FREE⟧


# SCENE｜Oficina de recursos humanos
⟦BG|office_c08s02|Oficina de recursos humanos⟧
⟦IF|office_c05_A⟧
Narración：Recursos humanos confirma que ya se ha reasignado la evaluación del proyecto. El traslado solo afecta a Adrian.
⟦ELSE⟧
Narración：Recursos humanos confirma que sigues dirigiendo el proyecto. Los encuentros privados siguen en pausa.
⟦/IF⟧
Narración：En la pared cuelga un nuevo organigrama del proyecto.
Responsable de RR. HH.：“Puede incorporarse al equipo independiente o buscar oportunidades fuera. Ninguna opción depende de tu evaluación.”
Narración：Ella separa los dos documentos de trámite.
Narración：En la carpeta hay una tarjeta de cita con un abogado a nombre de Adrian.
Narración：Deja su propio futuro por escrito sin añadir una sola exigencia junto a tu nombre.
⟦FREE⟧


# SCENE｜Librería del barrio
⟦BG|office_c08s03|Librería del barrio⟧
Narración：Junto a un cartel de un evento literario, Adrian y su abogado revisan un expediente del caso antiguo.
Abogada：“La mencionaste en tu solicitud inicial. Hoy tienes que explicar por qué.”
Narración：Adrian cierra la carpeta para no continuar la conversación en público.
Narración：La tarjeta de cita destaca entre los estantes. Parece dispuesto a hablar de algo todavía más difícil de confesar que el romance.
Narración：Deja sobre la mesa la reserva de una sala de reuniones y espera tu decisión.
⟦SET|office_c08_seen⟧


# CHOICE｜¿Cómo responderás a lo que acabas de oír?
#### A｜Preguntar directamente por qué se incorporó a la empresa y solicitar pruebas
Narración：Adrian acepta explicar su solicitud original y acudir en persona a la reunión con su abogado.
⟦OPT|A|set:office_c08_A⟧
#### B｜Tomarse un tiempo separados y pedir a los abogados que entreguen el material pertinente
Narración：Se cancela la reunión privada. Los abogados organizan la entrega de documentos y mantienen abierta la comunicación escrita.
⟦OPT|B|set:office_c08_B⟧
#·
Narración：Su abogado dice que ya había escrito tu nombre en la solicitud inicial.


# CHAPTER 9｜Tú eras su objetivo original
⟦GOAL|Decide si confías en él tras conocer su motivo|Decide si confías en él tras conocer su motivo⟧
⟦DONE|flag|office_c09_seen|Descubre el hecho clave|Narración：La cuenta que creó el antiguo anexo pertenece a Rachel.⟧
⟦DONE|say|Expresar la intención de seguir verificando las pruebas sin cerrar la comunicación o interrumpir el contacto personal y dejar la investigación en manos de terceros|Decide el contacto|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Sala de reuniones del abogado
⟦BG|office_c09s01|Sala de reuniones del abogado⟧
⟦IF|office_c08_A⟧
Narración：Adrian ha aceptado explicar su solicitud y acudir personalmente a la reunión con su abogado.
⟦ELSE⟧
Narración：Se ha cancelado la reunión privada. Los abogados organizan la entrega de documentos y las respuestas escritas.
⟦/IF⟧
Narración：Su solicitud de empleo y el antiguo expediente se extienden sobre la mesa.
Adrian：“Solicité trabajo aquí para averiguar quién era responsable de aquel documento firmado.”
Narración：Te mira, con la voz mucho más baja que cuando os conocisteis.
Adrian：“Yo no organicé aquella recepción. Pero sé lo difícil que resulta creerlo ahora.”
Adrian：“Lo peor es que, cuando entendí cuánto me importabas de verdad, ya te debía una explicación.”
Adrian：“Vine buscando un nombre. Nunca imaginé que la persona detrás de él me importaría tanto como para que doliera así.”
⟦FREE⟧


# SCENE｜Depósito del archivo
⟦BG|office_c09s02|Depósito del archivo⟧
Narración：El archivero abre dos registros de fechas independientes.
Archivero：“El currículum se presentó hace tres meses. La invitación a la recepción procedía de otra empresa de eventos.”
Narración：Los registros establecen el orden de los acontecimientos, pero no pueden demostrar qué pensaba él.
Narración：Adrian pide que se entreguen las copias originales a la investigadora independiente.
Narración：Tres meses separan las fechas. Una explica por qué vino; la otra no explica por qué os enamorasteis.
⟦FREE⟧


# SCENE｜Orilla del río
⟦BG|office_c09s03|Orilla del río⟧
Narración：El viento atrapa la carpeta cuando él la deja en el otro extremo del banco.
Adrian：“Puedes pedirme explicaciones a través de tu abogado. O preguntarme tú misma cuando estés lista.”
Narración：Permanece donde está, sin acercarse.
Narración：El viento levanta su abrigo. No te sigue ni te pide que lo perdones.
Narración：Llega un mensaje de la investigadora: la cuenta que creó el antiguo anexo está registrada a nombre de Rachel.
⟦SET|office_c09_seen⟧


# CHOICE｜Ahora que sabes por qué vino, ¿puedes confiar en él?
#### A｜Seguir verificando las pruebas sin cerrar la comunicación
Narración：La comunicación personal sigue abierta, pero todas las pruebas pasan por canales independientes.
⟦OPT|A|set:office_c09_A⟧
#### B｜Interrumpir el contacto personal y dejar la investigación en manos de terceros
Narración：Se suspende el contacto personal. Los abogados mediarán en futuras comunicaciones sobre el caso.
⟦OPT|B|set:office_c09_B⟧
#·
Narración：La cuenta que creó el antiguo anexo pertenece a Rachel.


# CHAPTER 10｜Ella te salvó una vez
⟦GOAL|Afronta lo que ocultó tu mentora|Afronta lo que ocultó tu mentora⟧
⟦DONE|flag|office_c10_seen|Descubre el hecho clave|Narración：La copia de seguridad contiene también el correo que aprobó tu ascenso hace tres años.⟧
⟦DONE|say|Expresar la intención de entregar formalmente las pruebas y conservar todos los registros originales o pedir a un abogado externo que revise el material antes de acusar a Rachel|Gestiona las pruebas|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Despacho de Rachel
⟦BG|office_c10s01|Despacho de Rachel⟧
⟦IF|office_c09_A⟧
Narración：La comunicación personal continúa abierta. Las pruebas siguen pasando por canales independientes.
⟦ELSE⟧
Narración：El contacto personal está en pausa y los abogados gestionan las comunicaciones de la investigación.
⟦/IF⟧
Narración：Rachel ha guardado sus trofeos. En su escritorio solo queda un antiguo contrato con un cliente.
Rachel：“El cliente estaba a punto de prescindir de todo el equipo. Sí, entonces silencié una investigación por filtración.”
Narración：Admite que no comprobó cada página del anexo, pero niega haberlo sustituido personalmente.
Narración：Entrega a la investigadora la lista de personas autorizadas a utilizar la cuenta corporativa.
Rachel：“Creía que proteger a una joven de un escándalo la ayudaría a triunfar. Ahora veo que la puse en pleno centro de él.”
⟦FREE⟧


# SCENE｜Sala de reuniones del antiguo cliente
⟦BG|office_c10s02|Sala de reuniones del antiguo cliente⟧
⟦IF|office_c02_A⟧
Narración：El registro de autoría compartido por el cliente corrobora la versión original.
⟦ELSE⟧
Narración：Los revisores independientes entregan el historial que conservaron. La investigación requiere otra comprobación.
⟦/IF⟧
Narración：El cartel publicitario de hace tres años sigue colgado en la sala del cliente.
Antiguo cliente：“Recuerdo a este joven. Su borrador original era mejor que la versión definitiva.”
Narración：Recupera de su archivo de correo la marca de tiempo del borrador original no autorizado.
Narración：Adrian espera a que el cliente autorice la entrega formal, sin intentar tomar los documentos.
Narración：Cuando el cliente reconoce el borrador, Adrian no sonríe triunfante. Por un instante parece no saber qué hacer con las manos.
⟦FREE⟧


# SCENE｜Biblioteca pública
⟦BG|office_c10s03|Biblioteca pública⟧
Narración：En una mesa de consulta, por fin coinciden los historiales de las copias de seguridad independientes.
Narración：El borrador original es tres semanas anterior al documento que firmaste.
Adrian：“Esto demuestra que tu firma no significa que vieras el borrador original.”
Narración：El correo de tu ascenso fue motivo de celebración hace tres años. Ahora parece una deuda que acaba de vencer.
Narración：Otro correo lleva por asunto la aprobación de tu ascenso.
⟦SET|office_c10_seen⟧


# CHOICE｜¿Cómo manejarás las pruebas que implican a tu mentora?
#### A｜Entregar formalmente las pruebas y conservar todos los registros originales
Narración：El material original entra en el expediente. Rachel tendrá ocasión de declarar.
⟦OPT|A|set:office_c10_A⟧
#### B｜Pedir a un abogado externo que revise el material antes de acusar a Rachel
Narración：El abogado externo recibe el material para verificarlo. Todavía no se acusa a nadie públicamente.
⟦OPT|B|set:office_c10_B⟧
#·
Narración：La copia de seguridad contiene también el correo que aprobó tu ascenso hace tres años.


# CHAPTER 11｜El nombre que más deseas proteger
⟦GOAL|Decide cómo contar la verdad en la audiencia|Decide cómo contar la verdad en la audiencia⟧
⟦DONE|flag|office_c11_seen|Descubre el hecho clave|Narración：Un antiguo empleado acepta declarar a condición de que se preserve su identidad.⟧
⟦DONE|say|Expresar la intención de reconocer voluntariamente tu omisión y entregar todas las pruebas o impugnar las pruebas antes de decidir si declaras voluntariamente, conservando todo el material|Elige tu declaración|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Sala de audiencias
⟦BG|office_c11s01|Sala de audiencias⟧
⟦IF|office_c10_A⟧
Narración：Los materiales originales están en el expediente formal y Rachel tendrá ocasión de declarar.
⟦ELSE⟧
Narración：El abogado externo está revisando las pruebas antes de que se acuse públicamente a nadie.
⟦/IF⟧
Narración：La secretaria retira el aviso de la votación original de socios.
Investigadora：“La aprobación del ascenso y el registro del proyecto fueron casi simultáneos. Debemos establecer las responsabilidades por separado.”
Narración：Martin permanece en silencio al fondo de la mesa.
Narración：Tu nombre y el número del antiguo expediente de Adrian aparecen juntos en la pizarra.
Narración：La investigadora se detiene tras escribir los dos nombres. Esta audiencia ya no trata solo de vuestras vidas privadas.
⟦FREE⟧


# SCENE｜Oficina vacía
⟦BG|office_c11s02|Oficina vacía⟧
⟦IF|office_c09_A⟧
Narración：El abogado independiente confirma que se permite el contacto personal, pero las pruebas no deben entregarse en conversaciones privadas.
⟦ELSE⟧
Narración：Los abogados se encargan de las comunicaciones. Se cancelan las invitaciones privadas y se permite declarar por escrito.
⟦/IF⟧
Narración：Adrian retira sus libros de la estantería.
Adrian：“No faltará ni una sola página de las pruebas solo porque me importes.”
Narración：Sella su declaración en un sobre y deja los datos del abogado independiente.
Adrian：“Y tampoco tomaré ninguna decisión por ti.”
Adrian：“Me dolerá si no quieres volver a verme. Pero eso no cambiará mi declaración.”
Adrian：“Hay cosas que solo quiero contarte a ti. Otras tengo que decirlas delante de todos. Esta vez no las confundiré.”
⟦FREE⟧


# SCENE｜Despacho de abogados
⟦BG|office_c11s03|Despacho de abogados⟧
Narración：Dos pestañas de colores distintos señalan los documentos del despacho.
Abogada：“Uno es el original que firmaste. El otro es el anexo sustituido. Debemos conservar ambos.”
Narración：Ella explica los procedimientos para reconocer voluntariamente una omisión o impugnar primero las pruebas.
Narración：La abogada coloca las dos versiones juntas. Parecen idénticas, pero sus consecuencias podrían ser completamente distintas.
Narración：Llega un correo cifrado. Un antiguo empleado declarará si se mantiene en secreto su identidad.
⟦SET|office_c11_seen⟧


# CHOICE｜¿Cómo protegerás tu nombre sin ocultar los hechos?
#### A｜Reconocer voluntariamente tu omisión y entregar todas las pruebas
Narración：Tu declaración voluntaria entra en el expediente. Se registran por separado la omisión al firmar y la alteración documental.
⟦OPT|A|set:office_c11_A⟧
#### B｜Impugnar las pruebas antes de decidir si declaras voluntariamente, conservando todo el material
Narración：El abogado registra la impugnación y protege todas las pruebas originales.
⟦OPT|B|set:office_c11_B⟧
#·
Narración：Un antiguo empleado acepta declarar a condición de que se preserve su identidad.


# CHAPTER 12｜¿No era ella tu enemiga?
⟦GOAL|Desenreda las responsabilidades y la traición|Desenreda las responsabilidades y la traición⟧
⟦DONE|flag|office_c12_seen|Descubre el hecho clave|Narración：Martin tiene una versión sin recortar de la foto del hotel.⟧
⟦DONE|say|Expresar la intención de respaldar la confidencialidad del testigo y solicitar una investigación formal o entregar el correo de forma anónima a través de un abogado y aplazar el enfrentamiento directo|Protege al testigo|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Cafetería
⟦BG|office_c12s01|Cafetería⟧
⟦IF|office_c11_A⟧
Narración：Tu declaración voluntaria figura en el expediente y distingue la omisión al firmar de la alteración documental.
⟦ELSE⟧
Narración：El abogado ha registrado tu impugnación y ha asegurado todas las pruebas originales.
⟦/IF⟧
Narración：En un rincón tranquilo de la cafetería, el testigo entrega una copia impresa de un correo en presencia del abogado.
Testigo：“Martin reenvió la versión con la página sustituida. Después Rachel me pidió que dejara de investigar.”
Narración：El testigo mira hacia fuera y confirma que el acta de la reunión no revela públicamente su identidad.
Narración：El abogado recoge el material y dispone la verificación de los registros originales del servidor.
Narración：Tras pronunciar el nombre de Martin, la taza del testigo golpea suavemente el platillo.
⟦FREE⟧


# SCENE｜Sala de juntas
⟦BG|office_c12s02|Sala de juntas⟧
Narración：Martin desliza por la mesa la antigua hoja de primas del proyecto para que todos la vean.
Martin：“La ascendieron. ¿Se supone que debemos creer que no sabía nada?”
Narración：La investigadora independiente le pide que identifique documentos concretos que demuestren que ella lo sabía.
Narración：Él cambia bruscamente de tema, de las primas a la fotografía privada.
Narración：Martin coloca la foto sobre la mesa con soltura ensayada, como si llevara tiempo esperando este momento.
⟦FREE⟧


# SCENE｜Oficina de recursos humanos
⟦BG|office_c12s03|Oficina de recursos humanos⟧
Narración：Rachel exporta toda la correspondencia de su carpeta de correos archivados.
Rachel：“Entonces creía que conservar al cliente importaba más que determinar quién era responsable.”
Narración：Firma una declaración asumiendo su responsabilidad directiva sin pedirte que justifiques sus actos.
Rachel：“Pensé que, si cerraba los ojos, todo desaparecería. No sabía que otra persona llevaba tres años esperando con los ojos bien abiertos.”
Narración：La investigadora recibe material adicional de Martin, incluida una foto del hotel sin recortar.
⟦SET|office_c12_seen⟧


# CHOICE｜¿Qué harás con las nuevas pruebas del testigo?
#### A｜Respaldar la confidencialidad del testigo y solicitar una investigación formal
Narración：La solicitud de protección del testigo se presenta junto con la petición de verificación formal.
⟦OPT|A|set:office_c12_A⟧
#### B｜Entregar el correo de forma anónima a través de un abogado y aplazar el enfrentamiento directo
Narración：El abogado presenta el correo de forma anónima. El nombre del testigo no aparece en el expediente público.
⟦OPT|B|set:office_c12_B⟧
#·
Narración：Martin tiene una versión sin recortar de la foto del hotel.


# CHAPTER 13｜La tercera persona que recortaron
⟦GOAL|Elige tu siguiente paso al salir la verdad a la luz|Elige tu siguiente paso al salir la verdad a la luz⟧
⟦DONE|flag|office_c13_seen|Descubre el hecho clave|Narración：La junta te pide elegir entre la reincorporación y un puesto fuera de la empresa.⟧
⟦DONE|say|Expresar la intención de solicitar la rectificación de los rumores internos y la investigación de la filtración o solicitar las conclusiones sin difundir más la foto privada|Responde al informe|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Sala de investigación
⟦BG|office_c13s01|Sala de investigación⟧
⟦IF|office_c12_A⟧
Narración：Se han presentado juntas las solicitudes de protección del testigo y de verificación formal.
⟦ELSE⟧
Narración：El abogado ha entregado el correo de forma anónima, manteniendo el nombre del testigo fuera de los materiales públicos.
⟦/IF⟧
Narración：La fotografía ocupa toda la pantalla. En el borde aparecen el fotógrafo del evento y dos invitados.
Investigadora：“En el original no había solo dos personas y la foto no se tomó durante el viaje de trabajo.”
Narración：Adrian cierra los ojos un instante y pide que se restrinja el acceso a la fotografía privada.
Narración：El álbum original del evento remite a la recepción de Nueva York.
Narración：La foto sin recortar recupera media terraza y el entorno que eliminaron del anexo de la denuncia.
⟦FREE⟧


# SCENE｜Oficina de eventos del hotel
⟦BG|office_c13s02|Oficina de eventos del hotel⟧
Narración：El fotógrafo entrega los originales autorizados y los registros de distribución.
Fotógrafo：“Estas fotos solo se enviaron al organizador. Yo no mandé ningún correo anónimo.”
Narración：Los investigadores comparan las fechas de reenvío interno con los anexos anónimos recortados.
Narración：La fecha del archivo original difiere en varias semanas de la que figura en la denuncia.
Narración：Mientras el fotógrafo pasa las miniaturas, aquella recepción analizada hasta el agotamiento vuelve a ser una noche normal, llena de gente real.
⟦FREE⟧


# SCENE｜Zona de proyectos
⟦BG|office_c13s03|Zona de proyectos⟧
Narración：El tablón muestra las conclusiones provisionales de la investigación y corrige la cronología falsa.
Rachel：“La junta ofrecerá un plan de reincorporación. También puedes aceptar una oportunidad fuera de la empresa.”
Narración：Adrian ordena sus tarjetas en la mesa del equipo independiente.
Narración：La oferta de tu pantalla no está vinculada al nombre de nadie más. Por una vez, la decisión depende enteramente de ti.
Narración：Ha llegado a tu bandeja de entrada una oferta laboral de otra empresa.
⟦SET|office_c13_seen⟧


# CHOICE｜¿Cómo responderás ahora que sale a la luz la verdad?
#### A｜Solicitar la rectificación de los rumores internos y la investigación de la filtración
Narración：La investigadora registra tu petición de rectificar los rumores e investigar la filtración.
⟦OPT|A|set:office_c13_A⟧
#### B｜Solicitar las conclusiones sin difundir más la foto privada
Narración：Las conclusiones se limitan a los destinatarios necesarios. La foto privada no se difundirá más.
⟦OPT|B|set:office_c13_B⟧
#·
Narración：La junta te pide elegir entre la reincorporación y un puesto fuera de la empresa.


# CHAPTER 14｜No le debes una historia de amor
⟦GOAL|Decide si quieres volver a conocerlo|Decide si quieres volver a conocerlo⟧
⟦DONE|flag|office_c14_seen|Descubre el hecho clave|Narración：Su nuevo trabajo empieza dentro de dos semanas.⟧
⟦DONE|say|Expresar la intención de explorar una relación cuando hayan terminado la dependencia jerárquica directa y los conflictos de intereses o mantener las distancias y dar prioridad a tu carrera o a recuperar la confianza|Plantéate empezar de nuevo|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Nueva zona de proyectos
⟦BG|office_c14s01|Nueva zona de proyectos⟧
⟦IF|office_c13_A⟧
Narración：La investigadora ha registrado tu solicitud de rectificar los rumores e investigar la filtración.
⟦ELSE⟧
Narración：Las conclusiones se limitan a los destinatarios necesarios. La foto no se difundirá más.
⟦/IF⟧
Narración：La primera propuesta de la nueva zona de proyectos devuelve el crédito a todos los autores originales.
Investigadora：“Se ha corregido la autoría del proyecto antiguo. Las responsabilidades directivas se resolverán por separado.”
Narración：Adrian firma el acuse de recibo de la rectificación pública. Su dedo se demora junto a su propio nombre.
Narración：Dobla una oferta laboral impresa y se la guarda en el bolsillo.
Narración：Por fin, después de tres años, se reconoce su autoría. Mira su nombre largo rato sin pasar la página.
⟦FREE⟧


# SCENE｜Restaurante
⟦BG|office_c14s02|Restaurante⟧
⟦IF|office_c11_A⟧
Narración：Tu declaración voluntaria forma parte de las conclusiones y tu omisión como directiva se aborda por separado.
⟦ELSE⟧
Narración：El alcance del documento firmado se determina tras revisar las pruebas. Impugnarlas no se considera ocultación.
⟦/IF⟧
Narración：La luz cálida del restaurante parece casi irreal. Él está frente a ti con una carta formal de disculpas del sector.
Adrian：“Creía que recibir esta carta me haría inmensamente feliz.”
Narración：Deja sobre la mesa una oferta de trabajo en otra ciudad y explica que aún la está considerando.
Adrian：“No me debes nada. Ni siquiera una relación.”
Adrian：“He quitado tu número de mis contactos de trabajo. Ojalá algún día pueda quedarse entre los personales.”
Adrian：“He imaginado tantas veces empezar de nuevo. Si aquella noche te hubiera dicho mi apellido, ¿habrías seguido hablando conmigo hasta el amanecer?”
⟦FREE⟧


# SCENE｜Exterior del edificio de apartamentos
⟦BG|office_c14s03|Exterior del edificio de apartamentos⟧
Narración：La luz de la entrada está encendida. Él se detiene al pie de las escaleras.
Adrian：“Si seguimos adelante, no será como jefa y empleado.”
Narración：Vuelve a meterse las manos en los bolsillos sin convertir la despedida en una exigencia de respuesta.
Narración：La luz del vestíbulo parpadea. No aprovecha la despedida para pedir un abrazo. Tú tienes la última palabra.
Narración：La oferta fija la incorporación dentro de dos semanas.
⟦SET|office_c14_seen⟧


# CHOICE｜¿Te gustaría volver a conocerlo?
#### A｜Explorar una relación cuando hayan terminado la dependencia jerárquica directa y los conflictos de intereses
Narración：Las invitaciones privadas solo serán posibles una vez terminada la relación de supervisión directa.
⟦OPT|A|set:office_c14_A⟧
#### B｜Mantener las distancias y dar prioridad a tu carrera o a recuperar la confianza
Narración：Las invitaciones privadas siguen en pausa. Los planes profesionales avanzan por separado.
⟦OPT|B|set:office_c14_B⟧
#·
Narración：Su nuevo trabajo empieza dentro de dos semanas.


# CHAPTER 15｜La última vez que te llama jefa
⟦GOAL|Despídete o deja una puerta abierta|Despídete o deja una puerta abierta⟧
⟦DONE|flag|office_c15_seen|Descubre el hecho clave|Narración：Al amanecer partirá hacia su nuevo trabajo.⟧
⟦DONE|say|Expresar la intención de expresar el deseo de una relación independiente, pública o privada o rechazar la relación o acordar un tiempo separados|Decide la despedida|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Oficina
⟦BG|office_c15s01|Oficina⟧
⟦IF|office_c14_A⟧
Narración：Las invitaciones privadas solo son posibles una vez terminada la supervisión directa.
⟦ELSE⟧
Narración：Las invitaciones privadas siguen suspendidas y los planes profesionales continúan por separado.
⟦/IF⟧
Narración：La nueva placa de la puerta aún está envuelta. Los documentos de traspaso y reincorporación están en carpetas distintas.
Rachel：“Esta vez firmas tu propia decisión profesional. No depende de que otra persona se quede o se vaya.”
Narración：La secretaria del proyecto entrega el registro independiente definitivo de aportaciones.
Narración：En la antigua mesa de Adrian hay ahora estantes de archivos de otro equipo.
Narración：Las mesas desde las que solíais cruzar miradas a través del cristal ya no os pertenecen. Vuestra pequeña rutina aún parece flotar en el aire.
⟦FREE⟧


# SCENE｜Cafetería de la estación
⟦BG|office_c15s02|Cafetería de la estación⟧
Narración：El panel electrónico muestra las salidas hacia otras ciudades.
Adrian：“Puedo con dos ciudades. También puedo aceptar que ahora no quieras empezar nada.”
Narración：Abre su agenda laboral y deja espacios sin marcar entre las citas.
Narración：No anota ninguna fecha por ti.
Adrian：“Puedo comprar un billete para la próxima vez. No puedo decidir por ti si habrá una próxima vez.”
⟦FREE⟧


# SCENE｜Orilla del río de noche
⟦BG|office_c15s03|Orilla del río de noche⟧
Narración：Las luces de la ciudad ondulan sobre el río. Las calles están tan animadas como aquella noche.
Adrian：“Te lo pregunto por última vez, sin ningún cargo de por medio.”
Narración：Deja sobre el banco una tarjeta personal sin membrete de empresa.
Narración：El tráfico murmura a lo lejos. Él ya ha tomado su decisión; lo demás depende de ti.
Narración：Una notificación del primer tren de la mañana ilumina su teléfono.
⟦SET|office_c15_seen⟧


# CHOICE｜¿Es una despedida o quieres dejar una puerta abierta?
#### A｜Expresar el deseo de una relación independiente, pública o privada
Narración：Queda establecida tu intención de iniciar una relación personal. El lugar y el ritmo se decidirán de mutuo acuerdo.
⟦OPT|A|set:office_c15_A⟧
#### B｜Rechazar la relación o acordar un tiempo separados
Narración：Se reconoce la despedida o la pausa. Todo contacto futuro requerirá un nuevo acuerdo.
⟦OPT|B|set:office_c15_B⟧
#·
Narración：Al amanecer partirá hacia su nuevo trabajo.


# CHAPTER 16｜Esta vez, sin secretos
⟦GOAL|Elige un futuro que ya no definan los secretos|Elige un futuro que ya no definan los secretos⟧
⟦DONE|flag|office_c16_seen|Descubre el hecho clave|Narración：Tu nueva vida ya no estará definida por aquella fotografía.⟧
⟦DONE|say|Confirmar un compromiso romántico independiente y mutuamente deseado, o elegir una pausa, una despedida o la amistad|Elige tu futuro|Narración：Puedes explicar cómo te sientes, decir qué quieres hacer o pedir más tiempo.⟧

# SCENE｜Nuevo lugar de trabajo
⟦BG|office_c16s01|Nuevo lugar de trabajo⟧
⟦IF|office_c15_A⟧
Narración：Queda establecida tu intención de iniciar una relación personal. El lugar y el ritmo se decidirán de mutuo acuerdo.
⟦ELSE⟧
Narración：Se reconoce la despedida o la pausa. Todo contacto posterior requerirá un nuevo acuerdo.
⟦/IF⟧
Narración：El aviso de rectificación de autoría y tus planes profesionales están archivados por separado en la nueva mesa.
Narración：El resultado de la investigación ya no depende de que tú y Adrian estéis enamorados.
Narración：Un compañero te entrega el expediente de un nuevo proyecto, con todas las aportaciones reconocidas en la primera página.
Narración：Tras la ventana, la ciudad sigue tan ajetreada como hace tres años.
Narración：En este nuevo día de trabajo tienes algo más que una tarjeta de directora creativa: la reputación que luchaste por recuperar.
⟦FREE⟧


# SCENE｜Terraza de la recepción
⟦BG|office_c16s02|Terraza de la recepción⟧
Narración：Las guirnaldas vuelven a iluminar la terraza del hotel. Los invitados se van despidiendo al acabar el evento.
Adrian：“Cuando te conocí, no imaginaba todo lo que pasaría después.”
Narración：Está a una distancia cómoda, con dos latas de agua con gas sin abrir.
Adrian：“Esta vez los dos sabemos quién es el otro.”
Adrian：“La otra vez solo nos dijimos el nombre. Si quieres, ahora puedo presentarme como es debido.”
⟦FREE⟧


# SCENE｜Ciudad al amanecer
⟦BG|office_c16s03|Ciudad al amanecer⟧
Narración：Los taxis recorren las calles matutinas y la estación anuncia el siguiente tren.
Adrian：“Si volvemos a vernos, espero que sea porque de verdad quieres hacerlo.”
Narración：Recoge su equipaje y deja la decisión en tus manos.
Narración：La luz de la mañana alcanza la esquina. Nadie puede volver a convertir vuestra relación en una evaluación de desempeño.
Narración：No hay hoja de firmas, formulario de recursos humanos ni correo de trabajo que tengas que responder.
⟦SET|office_c16_seen⟧


# CHOICE｜¿Qué clase de vida quieres ahora?
#### A｜Acordar una relación en la misma ciudad tras resolver los conflictos de intereses y coincidir los lugares de trabajo
Narración：Meses después, hay dos entradas para una exposición de fin de semana sobre la mesa. Adrian por fin puede invitarte a cenar sin pasar por tu asistente. Esta vez espera tu respuesta, no un correo de trabajo.
⟦OPT|A|set:office_c16_A⟧
#### B｜Acordar una relación a distancia, una vez terminada la supervisión directa y trabajando en ciudades distintas
Narración：Tras las puertas de cristal de la estación, espera con un boleto para la fecha acordada. No es un viaje de trabajo. Dos agendas independientes por fin comparten un fin de semana.
⟦OPT|B|set:office_c16_B⟧
#### C｜Preferir recuperar la confianza poco a poco, sin compromiso romántico por ahora
Narración：Al terminar una actividad en la librería, deja una lista de lecturas sobre la mesa. Puedes intercambiar tus datos de contacto o llevarte la lista. No hace falta recuperar la confianza hoy.
⟦OPT|C|set:office_c16_C⟧
#### D｜Poner fin a la relación personal o rechazarla
Narración：El aviso del premio de tu nuevo proyecto reconoce a todo el equipo. Adrian te felicita brevemente por un canal profesional autorizado, sin una invitación privada. Tu nombre no necesita el respaldo del amor.
⟦OPT|D|set:office_c16_D⟧
#·
Narración：Tu nueva vida ya no estará definida por aquella fotografía.

// CheckMente — idiomas (pt-BR, en, es, fr, it, de, zh). Textos em português são a base;
// para adicionar outro idioma: inclua um código em LANGS e uma coluna nova em cada linha de ROWS.
(function () {
  const LANGS = ['pt', 'en', 'es', 'fr', 'it', 'de', 'zh'];
  const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr', it: 'it', de: 'de', zh: 'zh-CN' };
  // [pt, en, es, fr]
  const ROWS = [
[`Privacidade`,`Privacy`,`Privacidad`,`Confidentialité`,`Privacy`,`Datenschutz`,`隐私`],
[`Apagar meus registros`,`Delete my records`,`Borrar mis registros`,`Supprimer mes données`,`Cancella i miei dati`,`Meine Einträge löschen`,`删除我的记录`],
[`Tem certeza? Isso apaga todos os seus desabafos e check-ins. Não dá para desfazer.`,`Are you sure? This deletes all your messages and check-ins. It can't be undone.`,`¿Seguro? Esto borra todos tus desahogos y chequeos. No se puede deshacer.`,`Êtes-vous sûr(e) ? Cela supprime tous vos messages et bilans. C'est irréversible.`,`Sei sicuro/a? Questo cancella tutti i tuoi messaggi e check-in. Non si può annullare.`,`Bist du sicher? Das löscht alle deine Nachrichten und Checks. Das lässt sich nicht rückgängig machen.`,`确定吗？这将删除您所有的倾诉内容和打卡记录，且无法恢复。`],
[`Sim, apagar`,`Yes, delete`,`Sí, borrar`,`Oui, supprimer`,`Sì, cancella`,`Ja, löschen`,`是，删除`],
[`Cancelar`,`Cancel`,`Cancelar`,`Annuler`,`Annulla`,`Abbrechen`,`取消`],
[`Registros apagados.`,`Records deleted.`,`Registros borrados.`,`Données supprimées.`,`Dati cancellati.`,`Einträge gelöscht.`,`记录已删除。`],
[`Não foi possível apagar agora. Tente de novo.`,`Couldn't delete right now. Please try again.`,`No se pudo borrar ahora. Inténtalo de nuevo.`,`Impossible de supprimer pour le moment. Réessayez.`,`Impossibile cancellare ora. Riprova.`,`Löschen gerade nicht möglich. Versuche es erneut.`,`暂时无法删除，请重试。`],
[`O CheckMente não é um serviço de emergência. A psicóloga não lê os desabafos em tempo real. Se você está em perigo ou pensando em se machucar, ligue agora para o 188 (CVV, 24 horas) ou 192 (SAMU).`,`CheckMente is not an emergency service. The psychologist does not read messages in real time. If you are in danger or thinking of hurting yourself, call 188 (CVV, 24 hours, Portuguese) or 192 (SAMU) now.`,`CheckMente no es un servicio de emergencia. La psicóloga no lee los mensajes en tiempo real. Si estás en peligro o piensas en hacerte daño, llama ahora al 188 (CVV, 24 horas, en portugués) o al 192 (SAMU).`,`CheckMente n'est pas un service d'urgence. La psychologue ne lit pas les messages en temps réel. Si vous êtes en danger ou pensez à vous faire du mal, appelez maintenant le 188 (CVV, 24 h/24, en portugais) ou le 192 (SAMU).`,`CheckMente non è un servizio di emergenza. La psicologa non legge i messaggi in tempo reale. Se sei in pericolo o pensi di farti del male, chiama subito il 188 (CVV, 24 ore, in portoghese) o il 192 (SAMU).`,`CheckMente ist kein Notdienst. Die Psychologin liest Nachrichten nicht in Echtzeit. Wenn du in Gefahr bist oder daran denkst, dir etwas anzutun, ruf jetzt 188 (CVV, rund um die Uhr, auf Portugiesisch) oder 192 (SAMU) an.`,`CheckMente 不是紧急服务。心理咨询师不会实时阅读留言。如果您身处危险或有伤害自己的想法，请立即拨打 188（CVV，24 小时，葡萄牙语）或 192（SAMU）。`],
[`Você não está sozinho(a)`,`You are not alone`,`No estás solo(a)`,`Vous n'êtes pas seul(e)`,`Non sei solo/a`,`Du bist nicht allein`,`您并不孤单`],
[`Seu desabafo foi salvo. Parece que você está passando por um momento muito difícil, e isso importa. Se quiser conversar com alguém agora, o CVV atende 24 horas, de graça, pelo 188. Se houver risco imediato, ligue 192 (SAMU) ou 190.`,`Your message was saved. It seems you are going through a very hard time, and that matters. If you want to talk to someone now, CVV answers 24 hours a day, free, at 188 (Portuguese). If there is immediate risk, call 192 (SAMU) or 190.`,`Tu mensaje se guardó. Parece que estás pasando por un momento muy difícil, y eso importa. Si quieres hablar con alguien ahora, el CVV atiende las 24 horas, gratis, al 188 (en portugués). Si hay riesgo inmediato, llama al 192 (SAMU) o al 190.`,`Votre message a été enregistré. Vous semblez traverser un moment très difficile, et cela compte. Si vous voulez parler à quelqu'un maintenant, le CVV répond 24 h/24, gratuitement, au 188 (en portugais). En cas de risque immédiat, appelez le 192 (SAMU) ou le 190.`,`Il tuo messaggio è stato salvato. Sembra che tu stia vivendo un momento molto difficile, e questo conta. Se vuoi parlare con qualcuno ora, il CVV risponde 24 ore su 24, gratis, al 188 (in portoghese). In caso di rischio immediato, chiama il 192 (SAMU) o il 190.`,`Deine Nachricht wurde gespeichert. Es klingt, als ginge es dir gerade sehr schlecht, und das zählt. Wenn du jetzt mit jemandem sprechen möchtest: Das CVV ist rund um die Uhr kostenlos unter 188 erreichbar (auf Portugiesisch). Bei akuter Gefahr ruf 192 (SAMU) oder 190 an.`,`您的内容已保存。您似乎正经历非常艰难的时刻，这很重要。如果现在想和人聊聊，CVV 全天 24 小时免费接听，电话 188（葡萄牙语）。如有紧急危险，请拨打 192（SAMU）或 190。`],
[`Ver mais ajuda`,`See more help`,`Ver más ayuda`,`Plus d'aide`,`Altri aiuti`,`Mehr Hilfe`,`更多帮助`],
[`Como você está depois do exercício?`,`How do you feel after the exercise?`,`¿Cómo estás después del ejercicio?`,`Comment vous sentez-vous après l'exercice ?`,`Come ti senti dopo l'esercizio?`,`Wie fühlst du dich nach der Übung?`,`做完练习后，您感觉怎么样？`],
[`Melhor`,`Better`,`Mejor`,`Mieux`,`Meglio`,`Besser`,`好一些`],
[`Na mesma`,`The same`,`Igual`,`Pareil`,`Uguale`,`Gleich`,`没什么变化`],
[`Ainda difícil`,`Still hard`,`Todavía difícil`,`Toujours difficile`,`Ancora difficile`,`Immer noch schwer`,`仍然很难受`],
[`Que bom que você se sentiu melhor. Você pode repetir o exercício sempre que precisar.`,`Great that you feel better. You can repeat the exercise whenever you need to.`,`Qué bueno que te sientes mejor. Puedes repetir el ejercicio cuando lo necesites.`,`Content que vous alliez mieux. Vous pouvez refaire l'exercice quand vous en avez besoin.`,`Che bello che tu ti senta meglio. Puoi ripetere l'esercizio ogni volta che ne hai bisogno.`,`Schön, dass es dir besser geht. Du kannst die Übung wiederholen, wann immer du magst.`,`很高兴您感觉好些了。需要时可以随时再做一次。`],
[`Tudo bem, às vezes leva mais de uma tentativa. Você pode respirar mais uma vez ou desabafar um pouco.`,`That's okay, sometimes it takes more than one try. You can breathe once more or talk it out a little.`,`Está bien, a veces se necesita más de un intento. Puedes respirar una vez más o desahogarte un poco.`,`Ce n'est pas grave, il faut parfois plusieurs essais. Vous pouvez respirer encore une fois ou vous exprimer un peu.`,`Va bene, a volte servono più tentativi. Puoi respirare ancora una volta o sfogarti un po'.`,`Das ist in Ordnung, manchmal braucht es mehrere Versuche. Du kannst noch einmal atmen oder dich aussprechen.`,`没关系，有时需要多试几次。您可以再呼吸一次，或者倾诉一下。`],
[`Obrigado por contar. Você não precisa passar por isso sozinho(a). Que tal desabafar ou falar com alguém agora?`,`Thank you for telling us. You don't have to go through this alone. How about talking it out or reaching someone now?`,`Gracias por contarlo. No tienes que pasar por esto solo(a). ¿Qué tal desahogarte o hablar con alguien ahora?`,`Merci de nous le dire. Vous n'avez pas à traverser cela seul(e). Et si vous vous exprimiez ou parliez à quelqu'un maintenant ?`,`Grazie per averlo detto. Non devi affrontarlo da solo/a. Che ne dici di sfogarti o parlare con qualcuno ora?`,`Danke, dass du es sagst. Du musst das nicht allein durchstehen. Wie wäre es, dich auszusprechen oder jetzt mit jemandem zu reden?`,`谢谢您告诉我们。您不必独自面对。要不要现在倾诉一下，或者和某个人聊聊？`],
[`Ligar para o 188 (CVV)`,`Call 188 (CVV)`,`Llamar al 188 (CVV)`,`Appeler le 188 (CVV)`,`Chiama il 188 (CVV)`,`188 anrufen (CVV)`,`拨打 188（CVV）`],
[`Mais espaço entre letras`,`More letter spacing`,`Más espacio entre letras`,`Plus d'espace entre les lettres`,`Più spazio tra le lettere`,`Mehr Buchstabenabstand`,`增大字间距`],
[`Cursor grande`,`Large cursor`,`Cursor grande`,`Grand curseur`,`Cursore grande`,`Großer Mauszeiger`,`大光标`],
[`Guia de leitura (régua)`,`Reading guide (ruler)`,`Guía de lectura (regla)`,`Guide de lecture (règle)`,`Guida di lettura (righello)`,`Lesehilfe (Lineal)`,`阅读辅助线（标尺）`],
[`Ocultar bolhas de fundo`,`Hide background bubbles`,`Ocultar burbujas de fondo`,`Masquer les bulles d'arrière-plan`,`Nascondi le bolle di sfondo`,`Hintergrundblasen ausblenden`,`隐藏背景气泡`],
[`Ler a página em voz alta`,`Read the page aloud`,`Leer la página en voz alta`,`Lire la page à voix haute`,`Leggi la pagina ad alta voce`,`Seite vorlesen`,`朗读本页`],
[`Parar leitura`,`Stop reading`,`Detener lectura`,`Arrêter la lecture`,`Ferma la lettura`,`Vorlesen stoppen`,`停止朗读`],
[`Seu navegador não lê em voz alta`,`Your browser can't read aloud`,`Tu navegador no lee en voz alta`,`Votre navigateur ne lit pas à voix haute`,`Il tuo browser non legge ad alta voce`,`Dein Browser kann nicht vorlesen`,`您的浏览器不支持朗读`],
[`Entrar ou criar conta`,`Log in or sign up`,`Entrar o crear cuenta`,`Se connecter ou créer un compte`,`Accedi o crea un account`,`Anmelden oder Konto erstellen`,`登录或创建账户`],
[`Nome (só no primeiro acesso)`,`Name (first time only)`,`Nombre (solo la primera vez)`,`Nom (première connexion seulement)`,`Nome (solo al primo accesso)`,`Name (nur beim ersten Mal)`,`姓名（仅首次）`],
[`Código de verificação`,`Verification code`,`Código de verificación`,`Code de vérification`,`Codice di verifica`,`Bestätigungscode`,`验证码`],
[`Enviar código`,`Send code`,`Enviar código`,`Envoyer le code`,`Invia codice`,`Code senden`,`发送验证码`],
[`Confirmar código`,`Confirm code`,`Confirmar código`,`Confirmer le code`,`Conferma codice`,`Code bestätigen`,`确认验证码`],
[`Reenviar código`,`Resend code`,`Reenviar código`,`Renvoyer le code`,`Invia di nuovo il codice`,`Code erneut senden`,`重新发送验证码`],
[`Trocar e-mail`,`Change email`,`Cambiar correo`,`Changer d'e-mail`,`Cambia e-mail`,`E-Mail ändern`,`更换邮箱`],
[`Digite o código numérico que chegou no seu e-mail.`,`Enter the numeric code sent to your email.`,`Escribe el código numérico que llegó a tu correo.`,`Saisissez le code numérique reçu par e-mail.`,`Inserisci il codice numerico ricevuto via e-mail.`,`Gib den per E-Mail erhaltenen Zahlencode ein.`,`请输入发送到您邮箱的数字验证码。`],
[`Código incorreto ou expirado. Peça um novo.`,`Wrong or expired code. Request a new one.`,`Código incorrecto o vencido. Pide uno nuevo.`,`Code incorrect ou expiré. Demandez-en un nouveau.`,`Codice errato o scaduto. Richiedine uno nuovo.`,`Code falsch oder abgelaufen. Fordere einen neuen an.`,`验证码错误或已过期，请重新获取。`],
[`Muitos pedidos. Aguarde um minuto e tente de novo.`,`Too many requests. Wait a minute and try again.`,`Demasiadas solicitudes. Espera un minuto e inténtalo de nuevo.`,`Trop de demandes. Attendez une minute et réessayez.`,`Troppe richieste. Attendi un minuto e riprova.`,`Zu viele Anfragen. Warte eine Minute und versuche es erneut.`,`请求过多，请等待一分钟后再试。`],
[`Início`,`Home`,`Inicio`,`Accueil`,`Home`,`Startseite`,`首页`],
[`Saiba mais`,`About`,`Saber más`,`En savoir plus`,`Info`,`Über uns`,`了解更多`],
[`Desabafar`,`Talk it out`,`Desahogarse`,`S'exprimer`,`Sfogarsi`,`Aussprechen`,`倾诉`],
[`Check-in emocional`,`Mood check-in`,`Chequeo emocional`,`Bilan émotionnel`,`Check-in emotivo`,`Stimmungs-Check`,`情绪打卡`],
[`Apoio urgente`,`Urgent help`,`Ayuda urgente`,`Aide urgente`,`Aiuto urgente`,`Dringende Hilfe`,`紧急求助`],
[`Ajuda`,`Support`,`Ayuda`,`Aide`,`Supporto`,`Hilfe`,`帮助`],
[`Anônimo`,`Anonymous`,`Anónimo`,`Anonyme`,`Anonimo`,`Anonym`,`匿名`],
[`Entrar`,`Log in`,`Entrar`,`Se connecter`,`Accedi`,`Anmelden`,`登录`],
[`Criar conta`,`Sign up`,`Crear cuenta`,`Créer un compte`,`Registrati`,`Registrieren`,`注册`],
[`Sair`,`Log out`,`Salir`,`Déconnexion`,`Esci`,`Abmelden`,`退出`],
[`Pular para o conteúdo`,`Skip to content`,`Saltar al contenido`,`Aller au contenu`,`Vai al contenuto`,`Zum Inhalt springen`,`跳到内容`],
[`Sair rápido`,`Quick exit`,`Salida rápida`,`Sortie rapide`,`Uscita rapida`,`Schnell verlassen`,`快速退出`],
[`IFPR · bem-estar da comunidade escolar`,`IFPR · wellbeing of the school community`,`IFPR · bienestar de la comunidad escolar`,`IFPR · bien-être de la communauté scolaire`,`IFPR · benessere della comunità scolastica`,`IFPR · Wohlbefinden der Schulgemeinschaft`,`IFPR · 校园社区身心健康`],
[`Antes de checar a matéria,`,`Before checking your coursework,`,`Antes de revisar la materia,`,`Avant de réviser vos cours,`,`Prima di controllare la materia,`,`Bevor du den Stoff prüfst,`,`在检查功课之前，`],
[`cheque a mente.`,`check your mind.`,`revisa tu mente.`,`vérifiez votre esprit.`,`controlla la mente.`,`prüfe deinen Geist.`,`先检查一下心情。`],
[`O CheckMente é um espaço para alunos, professores e servidores respirarem. Fale sobre o que está sentindo, meça seu emocional em segundos e, se precisar, leve isso a uma psicóloga do IFPR.`,`CheckMente is a space for students, teachers and staff to breathe. Talk about how you feel, check your emotional state in seconds and, if you need to, take it to an IFPR psychologist.`,`CheckMente es un espacio para que estudiantes, profesores y funcionarios respiren. Habla de lo que sientes, mide tu estado emocional en segundos y, si lo necesitas, llévalo a una psicóloga del IFPR.`,`CheckMente est un espace pour que élèves, enseignants et personnel puissent respirer. Parlez de ce que vous ressentez, mesurez votre état émotionnel en quelques secondes et, si besoin, parlez-en à une psychologue de l'IFPR.`,`CheckMente è uno spazio in cui studenti, docenti e personale possono respirare. Parla di come ti senti, misura il tuo stato emotivo in pochi secondi e, se serve, portalo a una psicologa dell'IFPR.`,`CheckMente ist ein Raum zum Durchatmen für Schüler, Lehrkräfte und Mitarbeitende. Sprich darüber, wie du dich fühlst, prüfe deine Stimmung in Sekunden und wende dich bei Bedarf an eine Psychologin des IFPR.`,`CheckMente 是供学生、教师和工作人员喘口气的空间。说说你的感受，几秒钟内了解自己的情绪状态，需要时可以联系 IFPR 的心理咨询师。`],
[`Quero desabafar`,`I want to talk`,`Quiero desahogarme`,`Je veux m'exprimer`,`Voglio sfogarmi`,`Ich möchte reden`,`我想倾诉`],
[`Fazer check-in emocional`,`Do a mood check-in`,`Hacer chequeo emocional`,`Faire un bilan émotionnel`,`Fai il check-in emotivo`,`Stimmungs-Check machen`,`进行情绪打卡`],
[`Preciso de ajuda agora`,`I need help now`,`Necesito ayuda ahora`,`J'ai besoin d'aide maintenant`,`Ho bisogno di aiuto ora`,`Ich brauche jetzt Hilfe`,`我现在需要帮助`],
[`Fale, estamos ouvindo`,`Speak up, we are listening`,`Habla, te estamos escuchando`,`Parlez, nous écoutons`,`Parla, ti ascoltiamo`,`Sprich, wir hören zu`,`说出来，我们在听`],
[`Preencha com calma. Se preferir, você pode enviar seu desabafo por e-mail diretamente para a psicóloga do IFPR.`,`Take your time. If you prefer, you can email what you write directly to the IFPR psychologist.`,`Hazlo con calma. Si prefieres, puedes enviar tu desahogo por correo directamente a la psicóloga del IFPR.`,`Prenez votre temps. Si vous préférez, vous pouvez envoyer votre message par e-mail directement à la psychologue de l'IFPR.`,`Prenditi il tuo tempo. Se preferisci, puoi inviare quello che scrivi direttamente via e-mail alla psicologa dell'IFPR.`,`Nimm dir Zeit. Wenn du möchtest, kannst du deinen Text direkt per E-Mail an die Psychologin des IFPR senden.`,`请慢慢来。如果愿意，您可以把内容直接通过邮件发送给 IFPR 的心理咨询师。`],
[`Você não precisa se identificar.`,`You don't have to identify yourself.`,`No necesitas identificarte.`,`Vous n'avez pas besoin de vous identifier.`,`Non è necessario identificarti.`,`Du musst dich nicht zu erkennen geben.`,`您不需要透露身份。`],
[`Entre de forma anônima (sem nome e sem e-mail) ou crie uma conta para guardar seu histórico.`,`Continue anonymously (no name, no email) or create an account to keep your history.`,`Entra de forma anónima (sin nombre ni correo) o crea una cuenta para guardar tu historial.`,`Continuez de façon anonyme (sans nom ni e-mail) ou créez un compte pour garder votre historique.`,`Continua in modo anonimo (senza nome né e-mail) o crea un account per conservare la cronologia.`,`Mach anonym weiter (ohne Name und E-Mail) oder erstelle ein Konto, um deinen Verlauf zu speichern.`,`您可以匿名继续（无需姓名和邮箱），或创建账户以保存记录。`],
[`Continuar anônimo(a)`,`Continue anonymously`,`Continuar de forma anónima`,`Continuer anonymement`,`Continua in modo anonimo`,`Anonym fortfahren`,`匿名继续`],
[`Nome (opcional)`,`Name (optional)`,`Nombre (opcional)`,`Nom (facultatif)`,`Nome (facoltativo)`,`Name (optional)`,`姓名（选填）`],
[`Você é`,`You are`,`Eres`,`Vous êtes`,`Sei`,`Du bist`,`您的身份`],
[`Selecione`,`Select`,`Selecciona`,`Sélectionnez`,`Seleziona`,`Auswählen`,`请选择`],
[`Prefiro não informar (anônimo)`,`Prefer not to say (anonymous)`,`Prefiero no decirlo (anónimo)`,`Je préfère ne pas le dire (anonyme)`,`Preferisco non dirlo (anonimo)`,`Möchte ich nicht angeben (anonym)`,`不想透露（匿名）`],
[`Aluno(a)`,`Student`,`Estudiante`,`Élève / étudiant(e)`,`Studente`,`Schüler/in bzw. Student/in`,`学生`],
[`Professor(a)`,`Teacher`,`Profesor(a)`,`Enseignant(e)`,`Docente`,`Lehrkraft`,`教师`],
[`Servidor(a) / Técnico(a)`,`Staff / Technician`,`Funcionario(a) / Técnico(a)`,`Personnel / Technicien(ne)`,`Personale / Tecnico`,`Mitarbeitende / Techniker/in`,`工作人员 / 技术人员`],
[`Turma / Setor`,`Class / Department`,`Grupo / Sector`,`Classe / Service`,`Classe / Reparto`,`Klasse / Abteilung`,`班级 / 部门`],
[`E-mail para retorno (opcional)`,`Email for reply (optional)`,`Correo para respuesta (opcional)`,`E-mail de réponse (facultatif)`,`E-mail per la risposta (facoltativo)`,`E-Mail für Rückmeldung (optional)`,`回复邮箱（选填）`],
[`O que você quer desabafar?`,`What do you want to talk about?`,`¿De qué quieres desahogarte?`,`De quoi voulez-vous parler ?`,`Di cosa vuoi parlare?`,`Worüber möchtest du sprechen?`,`您想倾诉什么？`],
[`Enviar este desabafo por e-mail para a psicóloga do IFPR`,`Email this message to the IFPR psychologist`,`Enviar este desahogo por correo a la psicóloga del IFPR`,`Envoyer ce message par e-mail à la psychologue de l'IFPR`,`Invia questo messaggio via e-mail alla psicologa dell'IFPR`,`Diese Nachricht per E-Mail an die Psychologin des IFPR senden`,`将此内容通过邮件发送给 IFPR 心理咨询师`],
[`Atenção: a psicóloga só vai ver o que você preencher aqui. Para continuar anônimo(a), deixe nome, turma e e-mail em branco.`,`Note: the psychologist will only see what you fill in here. To stay anonymous, leave name, class and email blank.`,`Atención: la psicóloga solo verá lo que rellenes aquí. Para seguir anónimo(a), deja nombre, grupo y correo en blanco.`,`Attention : la psychologue ne verra que ce que vous remplissez ici. Pour rester anonyme, laissez nom, classe et e-mail vides.`,`Attenzione: la psicologa vedrà solo ciò che compili qui. Per restare anonimo, lascia vuoti nome, classe ed e-mail.`,`Achtung: Die Psychologin sieht nur, was du hier ausfüllst. Um anonym zu bleiben, lass Name, Klasse und E-Mail leer.`,`注意：心理咨询师只能看到您在此填写的内容。若想保持匿名，请将姓名、班级和邮箱留空。`],
[`Enviar desabafo`,`Send`,`Enviar`,`Envoyer`,`Invia`,`Senden`,`发送`],
[`Seu desabafo é salvo de forma privada e só você vê o histórico. O app de e-mail só abre se você marcar a opção acima.`,`Your message is saved privately and only you can see your history. Your email app only opens if you tick the option above.`,`Tu desahogo se guarda de forma privada y solo tú ves el historial. La app de correo solo se abre si marcas la opción de arriba.`,`Votre message est enregistré en privé et vous seul voyez l'historique. L'application e-mail ne s'ouvre que si vous cochez l'option ci-dessus.`,`Il tuo messaggio viene salvato in privato e solo tu vedi la cronologia. L'app di posta si apre solo se spunti l'opzione qui sopra.`,`Deine Nachricht wird privat gespeichert, und nur du siehst den Verlauf. Dein E-Mail-Programm öffnet sich nur, wenn du die Option oben ankreuzt.`,`您的内容会被私密保存，只有您能看到记录。只有勾选上方选项，才会打开邮件应用。`],
[`Modo anônimo: nome, turma e e-mail não são enviados nem guardados. Se marcar o envio, a psicóloga recebe só o texto.`,`Anonymous mode: name, class and email are not sent or saved. If you tick the email option, the psychologist receives only the text.`,`Modo anónimo: nombre, grupo y correo no se envían ni se guardan. Si marcas el envío, la psicóloga recibe solo el texto.`,`Mode anonyme : nom, classe et e-mail ne sont ni envoyés ni conservés. Si vous cochez l'envoi, la psychologue ne reçoit que le texte.`,`Modalità anonima: nome, classe ed e-mail non vengono inviati né salvati. Se spunti l'invio, la psicologa riceve solo il testo.`,`Anonymer Modus: Name, Klasse und E-Mail werden weder gesendet noch gespeichert. Wenn du den Versand ankreuzt, erhält die Psychologin nur den Text.`,`匿名模式：姓名、班级和邮箱不会被发送或保存。若勾选发送，心理咨询师只会收到文字内容。`],
[`Seus desabafos registrados`,`Your saved messages`,`Tus desahogos guardados`,`Vos messages enregistrés`,`I tuoi messaggi salvati`,`Deine gespeicherten Nachrichten`,`您保存的内容`],
[`Nenhum desabafo registrado ainda. Fique à vontade para escrever.`,`Nothing saved yet. Feel free to write.`,`Aún no hay nada guardado. Escribe con libertad.`,`Rien d'enregistré pour l'instant. Écrivez librement.`,`Ancora niente di salvato. Scrivi pure.`,`Noch nichts gespeichert. Schreib ruhig los.`,`还没有保存的内容，随意写吧。`],
[`Pode deixar em branco`,`You can leave this blank`,`Puedes dejarlo en blanco`,`Vous pouvez laisser vide`,`Puoi lasciarlo vuoto`,`Du kannst es leer lassen`,`可以留空`],
[`Ex: 3º ano Info, Coordenação...`,`E.g. 3rd year IT, Coordination...`,`Ej.: 3.º año Info, Coordinación...`,`Ex. : 3e année Info, Coordination...`,`Es. 3° anno Informatica, Coordinamento...`,`Z. B. 3. Jahr Informatik, Koordination...`,`例如：三年级信息技术、教务处……`],
[`Pode escrever livremente. Aqui não tem certo ou errado.`,`Write freely. There is no right or wrong here.`,`Escribe con libertad. Aquí no hay bien ni mal.`,`Écrivez librement. Il n'y a ni bon ni mauvais ici.`,`Scrivi liberamente. Qui non c'è giusto o sbagliato.`,`Schreib frei. Hier gibt es kein Richtig oder Falsch.`,`请随意书写，这里没有对错。`],
[`Como você está, de verdade?`,`How are you, really?`,`¿Cómo estás, de verdad?`,`Comment allez-vous, vraiment ?`,`Come stai, davvero?`,`Wie geht es dir wirklich?`,`您真实的感受如何？`],
[`Escolha o que mais combina com o seu momento agora.`,`Pick what best fits how you feel right now.`,`Elige lo que mejor encaja con tu momento actual.`,`Choisissez ce qui correspond le mieux à votre moment présent.`,`Scegli ciò che descrive meglio come ti senti ora.`,`Wähle, was gerade am besten zu dir passt.`,`请选择最符合您此刻状态的选项。`],
[`Ótimo`,`Great`,`Genial`,`Très bien`,`Ottimo`,`Super`,`很好`],[`Bem`,`Good`,`Bien`,`Bien`,`Bene`,`Gut`,`不错`],[`Neutro`,`Neutral`,`Neutral`,`Neutre`,`Neutro`,`Neutral`,`一般`],
[`Cansado`,`Tired`,`Cansado`,`Fatigué`,`Stanco`,`Müde`,`疲惫`],[`Ansioso`,`Anxious`,`Ansioso`,`Anxieux`,`Ansioso`,`Ängstlich`,`焦虑`],[`Triste`,`Sad`,`Triste`,`Triste`,`Triste`,`Traurig`,`难过`],
[`Intensidade desse sentimento hoje`,`Intensity of this feeling today`,`Intensidad de este sentimiento hoy`,`Intensité de ce sentiment aujourd'hui`,`Intensità di questa sensazione oggi`,`Intensität dieses Gefühls heute`,`今天这种感受的强度`],
[`Leve`,`Mild`,`Leve`,`Léger`,`Lieve`,`Leicht`,`轻微`],[`Moderado`,`Moderate`,`Moderado`,`Modéré`,`Moderata`,`Mittel`,`中等`],[`Forte`,`Strong`,`Fuerte`,`Fort`,`Forte`,`Stark`,`强烈`],
[`Registrado:`,`Saved:`,`Registrado:`,`Enregistré :`,`Registrato:`,`Gespeichert:`,`已记录：`],
[`Quer desabafar sobre isso?`,`Want to talk about it?`,`¿Quieres hablar de eso?`,`Envie d'en parler ?`,`Vuoi parlarne?`,`Möchtest du darüber sprechen?`,`想聊聊吗？`],
[`Seus check-ins registrados`,`Your saved check-ins`,`Tus chequeos guardados`,`Vos bilans enregistrés`,`I tuoi check-in salvati`,`Deine gespeicherten Checks`,`您的情绪打卡记录`],
[`Nenhum check-in registrado ainda. Escolha um humor acima!`,`No check-ins yet. Pick a mood above!`,`Aún no hay chequeos. ¡Elige un estado de ánimo arriba!`,`Aucun bilan pour l'instant. Choisissez une humeur ci-dessus !`,`Ancora nessun check-in. Scegli un umore qui sopra!`,`Noch keine Checks. Wähle oben eine Stimmung!`,`还没有打卡记录，请在上方选择心情！`],
[`Precisa de ajuda agora?`,`Need help right now?`,`¿Necesitas ayuda ahora?`,`Besoin d'aide maintenant ?`,`Hai bisogno di aiuto adesso?`,`Brauchst du jetzt Hilfe?`,`现在需要帮助吗？`],
[`Se você está em sofrimento intenso ou pensando em se machucar, não espere. Ligue agora: é gratuito e sigiloso.`,`If you are in intense distress or thinking of hurting yourself, don't wait. Call now: it is free and confidential.`,`Si sufres mucho o piensas en hacerte daño, no esperes. Llama ahora: es gratuito y confidencial.`,`Si vous souffrez intensément ou pensez à vous faire du mal, n'attendez pas. Appelez maintenant : c'est gratuit et confidentiel.`,`Se stai soffrendo molto o pensi di farti del male, non aspettare. Chiama ora: è gratuito e riservato.`,`Wenn du sehr leidest oder daran denkst, dir etwas anzutun, warte nicht. Ruf jetzt an: kostenlos und vertraulich.`,`如果您非常痛苦，或有伤害自己的想法，请不要等待。现在就拨打电话：免费且保密。`],
[`CVV · apoio emocional, 24h, gratuito`,`CVV · emotional support, 24h, free`,`CVV · apoyo emocional, 24h, gratuito`,`CVV · soutien émotionnel, 24h/24, gratuit`,`CVV · supporto emotivo, 24 ore, gratuito`,`CVV · emotionale Unterstützung, rund um die Uhr, kostenlos`,`CVV · 情绪支持，24 小时，免费`],
[`SAMU · emergência médica`,`SAMU · medical emergency`,`SAMU · emergencia médica`,`SAMU · urgence médicale`,`SAMU · emergenza medica`,`SAMU · medizinischer Notfall`,`SAMU · 医疗急救`],
[`Polícia · risco imediato`,`Police · immediate danger`,`Policía · riesgo inmediato`,`Police · danger immédiat`,`Polizia · pericolo immediato`,`Polizei · unmittelbare Gefahr`,`警察 · 紧急危险`],
[`Direitos humanos · violência contra crianças e adolescentes`,`Human rights · violence against children and teens`,`Derechos humanos · violencia contra niños y adolescentes`,`Droits humains · violence contre enfants et adolescents`,`Diritti umani · violenza contro bambini e adolescenti`,`Menschenrechte · Gewalt gegen Kinder und Jugendliche`,`人权热线 · 针对儿童和青少年的暴力`],
[`Você também pode procurar o CAPS da sua cidade ou a UBS mais próxima, e a psicóloga do IFPR no seu câmpus.`,`You can also look for the CAPS (public mental health centre) in your city, the nearest UBS (health clinic), and the IFPR psychologist on your campus.`,`También puedes buscar el CAPS (centro de salud mental) de tu ciudad, la UBS (centro de salud) más cercana y a la psicóloga del IFPR en tu campus.`,`Vous pouvez aussi chercher le CAPS (centre de santé mentale) de votre ville, l'UBS (centre de santé) la plus proche et la psychologue de l'IFPR sur votre campus.`,`Puoi anche cercare il CAPS (centro pubblico di salute mentale) della tua città, l'UBS (ambulatorio) più vicina e la psicologa dell'IFPR nel tuo campus.`,`Du kannst auch das CAPS (öffentliches Zentrum für psychische Gesundheit) deiner Stadt, die nächste UBS (Gesundheitsposten) und die Psychologin des IFPR auf deinem Campus aufsuchen.`,`您也可以联系所在城市的 CAPS（公共心理健康中心）、最近的 UBS（社区卫生站），以及您校区的 IFPR 心理咨询师。`],
[`Respire comigo por 1 minuto`,`Breathe with me for 1 minute`,`Respira conmigo 1 minuto`,`Respirez avec moi 1 minute`,`Respira con me per 1 minuto`,`Atme 1 Minute mit mir`,`和我一起呼吸 1 分钟`],
[`Toque em começar e acompanhe o ritmo.`,`Tap start and follow the rhythm.`,`Toca en empezar y sigue el ritmo.`,`Appuyez sur commencer et suivez le rythme.`,`Tocca Inizia e segui il ritmo.`,`Tippe auf Start und folge dem Rhythmus.`,`点击开始，跟着节奏呼吸。`],
[`Começar`,`Start`,`Empezar`,`Commencer`,`Inizia`,`Start`,`开始`],[`Parar`,`Stop`,`Parar`,`Arrêter`,`Ferma`,`Stopp`,`停止`],
[`Inspire pelo nariz…`,`Breathe in through your nose…`,`Inhala por la nariz…`,`Inspirez par le nez…`,`Inspira dal naso…`,`Atme durch die Nase ein…`,`用鼻子吸气……`],
[`Segure o ar…`,`Hold your breath…`,`Mantén el aire…`,`Retenez votre souffle…`,`Trattieni il respiro…`,`Halte den Atem an…`,`屏住呼吸……`],
[`Solte devagar pela boca…`,`Breathe out slowly through your mouth…`,`Exhala despacio por la boca…`,`Expirez doucement par la bouche…`,`Espira lentamente dalla bocca…`,`Atme langsam durch den Mund aus…`,`用嘴巴慢慢呼气……`],
[`Muito bem. Se quiser, repita mais uma vez.`,`Well done. Repeat once more if you like.`,`Muy bien. Si quieres, repite una vez más.`,`Très bien. Répétez une fois de plus si vous voulez.`,`Molto bene. Se vuoi, ripeti ancora una volta.`,`Sehr gut. Wenn du magst, wiederhole es noch einmal.`,`做得很好。如果愿意，可以再来一次。`],
[`Encontrou algum problema no site?`,`Found a problem with the site?`,`¿Encontraste algún problema en el sitio?`,`Un problème sur le site ?`,`Hai trovato un problema nel sito?`,`Problem mit der Website gefunden?`,`发现网站有问题吗？`],
[`Enviar mensagem`,`Send message`,`Enviar mensaje`,`Envoyer le message`,`Invia messaggio`,`Nachricht senden`,`发送留言`],
[`Nome`,`Name`,`Nombre`,`Nom`,`Nome`,`Name`,`姓名`],[`E-mail`,`Email`,`Correo`,`E-mail`,`E-mail`,`E-Mail`,`邮箱`],[`Senha`,`Password`,`Contraseña`,`Mot de passe`,`Password`,`Passwort`,`密码`],
[`Repita a senha`,`Repeat password`,`Repite la contraseña`,`Répétez le mot de passe`,`Ripeti la password`,`Passwort wiederholen`,`重复密码`],
[`Mínimo de 8 caracteres, com letras e números.`,`At least 8 characters, with letters and numbers.`,`Mínimo 8 caracteres, con letras y números.`,`Au moins 8 caractères, avec lettres et chiffres.`,`Almeno 8 caratteri, con lettere e numeri.`,`Mindestens 8 Zeichen, mit Buchstaben und Zahlen.`,`至少 8 个字符，包含字母和数字。`],
[`Ainda não tem conta?`,`No account yet?`,`¿Aún no tienes cuenta?`,`Pas encore de compte ?`,`Non hai ancora un account?`,`Noch kein Konto?`,`还没有账户？`],
[`Já tem conta?`,`Have an account?`,`¿Ya tienes cuenta?`,`Déjà un compte ?`,`Hai già un account?`,`Schon ein Konto?`,`已有账户？`],
[`Continuar anônimo(a), sem nome e sem e-mail`,`Continue anonymously, no name, no email`,`Continuar anónimo(a), sin nombre ni correo`,`Continuer anonymement, sans nom ni e-mail`,`Continua in modo anonimo, senza nome né e-mail`,`Anonym fortfahren, ohne Name und E-Mail`,`匿名继续，无需姓名和邮箱`],
[`E-mail ou senha incorretos.`,`Wrong email or password.`,`Correo o contraseña incorrectos.`,`E-mail ou mot de passe incorrect.`,`E-mail o password errate.`,`E-Mail oder Passwort falsch.`,`邮箱或密码错误。`],
[`Digite um e-mail válido.`,`Enter a valid email.`,`Escribe un correo válido.`,`Saisissez un e-mail valide.`,`Inserisci un'e-mail valida.`,`Gib eine gültige E-Mail ein.`,`请输入有效的邮箱。`],
[`Acessibilidade`,`Accessibility`,`Accesibilidad`,`Accessibilité`,`Accessibilità`,`Barrierefreiheit`,`无障碍`],
[`Tamanho do texto`,`Text size`,`Tamaño del texto`,`Taille du texte`,`Dimensione del testo`,`Textgröße`,`文字大小`],
[`Alto contraste`,`High contrast`,`Alto contraste`,`Contraste élevé`,`Contrasto elevato`,`Hoher Kontrast`,`高对比度`],
[`Reduzir animações`,`Reduce motion`,`Reducir animaciones`,`Réduire les animations`,`Riduci le animazioni`,`Animationen reduzieren`,`减少动画`],
[`Espaçamento maior entre linhas`,`Larger line spacing`,`Más espacio entre líneas`,`Interligne plus grand`,`Maggiore spaziatura tra le righe`,`Größerer Zeilenabstand`,`增大行距`],
[`Destacar links sublinhados`,`Underline links`,`Subrayar enlaces`,`Souligner les liens`,`Sottolinea i link`,`Links unterstreichen`,`链接加下划线`],
[`Fonte de leitura simplificada`,`Simplified reading font`,`Fuente de lectura simplificada`,`Police de lecture simplifiée`,`Carattere di lettura semplificato`,`Vereinfachte Lesesschrift`,`简化阅读字体`],
[`Restaurar padrão`,`Reset to default`,`Restablecer`,`Réinitialiser`,`Ripristina predefiniti`,`Zurücksetzen`,`恢复默认`],
[`Entre na sua conta para continuar.`,`Log in to continue.`,`Entra en tu cuenta para continuar.`,`Connectez-vous pour continuer.`,`Accedi per continuare.`,`Melde dich an, um fortzufahren.`,`请登录后继续。`],
[`Calma! Aguarde alguns segundos para enviar de novo.`,`Easy! Wait a few seconds before sending again.`,`¡Calma! Espera unos segundos para enviar de nuevo.`,`Doucement ! Attendez quelques secondes avant de renvoyer.`,`Con calma! Attendi qualche secondo prima di inviare di nuovo.`,`Immer mit der Ruhe! Warte ein paar Sekunden, bevor du erneut sendest.`,`请稍等几秒钟再重新发送。`],
[`Escolha uma opção em "Você é".`,`Choose an option under "You are".`,`Elige una opción en "Eres".`,`Choisissez une option dans « Vous êtes ».`,`Scegli un'opzione in "Sei".`,`Wähle eine Option bei „Du bist“.`,`请在“您的身份”中选择一项。`],
[`Escreva um pouco mais sobre o que você sente (mínimo de 10 caracteres).`,`Write a little more about how you feel (minimum 10 characters).`,`Escribe un poco más sobre lo que sientes (mínimo 10 caracteres).`,`Écrivez un peu plus sur ce que vous ressentez (10 caractères minimum).`,`Scrivi un po' di più su come ti senti (minimo 10 caratteri).`,`Schreib etwas mehr darüber, wie du dich fühlst (mindestens 10 Zeichen).`,`请多写一点您的感受（至少 10 个字符）。`],
[`Não foi possível salvar agora. Tente de novo em instantes.`,`Couldn't save right now. Please try again shortly.`,`No se pudo guardar ahora. Inténtalo de nuevo en un momento.`,`Impossible d'enregistrer pour le moment. Réessayez dans un instant.`,`Impossibile salvare ora. Riprova tra poco.`,`Speichern gerade nicht möglich. Versuche es gleich noch einmal.`,`暂时无法保存，请稍后再试。`],
[`Desabafo salvo. Obrigado por compartilhar.`,`Saved. Thank you for sharing.`,`Guardado. Gracias por compartir.`,`Enregistré. Merci d'avoir partagé.`,`Salvato. Grazie per aver condiviso.`,`Gespeichert. Danke fürs Teilen.`,`已保存，谢谢您的分享。`],
[`Desabafo enviado para a psicóloga do IFPR e salvo no seu histórico.`,`Sent to the IFPR psychologist and saved in your history.`,`Enviado a la psicóloga del IFPR y guardado en tu historial.`,`Envoyé à la psychologue de l'IFPR et enregistré dans votre historique.`,`Inviato alla psicologa dell'IFPR e salvato nella tua cronologia.`,`An die Psychologin des IFPR gesendet und in deinem Verlauf gespeichert.`,`已发送给 IFPR 心理咨询师，并保存到您的记录中。`],
[`Salvo, mas o envio por e-mail falhou. Tente de novo mais tarde.`,`Saved, but sending the email failed. Please try again later.`,`Guardado, pero falló el envío por correo. Inténtalo más tarde.`,`Enregistré, mais l'envoi par e-mail a échoué. Réessayez plus tard.`,`Salvato, ma l'invio via e-mail non è riuscito. Riprova più tardi.`,`Gespeichert, aber der E-Mail-Versand ist fehlgeschlagen. Versuche es später erneut.`,`已保存，但邮件发送失败，请稍后再试。`],
[`Não foi possível salvar este check-in agora.`,`Couldn't save this check-in right now.`,`No se pudo guardar este chequeo ahora.`,`Impossible d'enregistrer ce bilan pour le moment.`,`Impossibile salvare questo check-in ora.`,`Dieser Check konnte gerade nicht gespeichert werden.`,`暂时无法保存此次打卡。`],
[`Que bom! Aproveite esse momento e, se puder, compartilhe essa energia com alguém.`,`Great! Enjoy the moment and, if you can, share that energy with someone.`,`¡Qué bien! Disfruta este momento y, si puedes, comparte esa energía con alguien.`,`Super ! Profitez de ce moment et, si possible, partagez cette énergie.`,`Che bello! Goditi il momento e, se puoi, condividi questa energia con qualcuno.`,`Schön! Genieße den Moment und teile diese Energie, wenn du kannst, mit jemandem.`,`太好了！享受这一刻，如果可以，把这份能量分享给别人。`],
[`Legal ver você bem. Continue cuidando do que te faz bem.`,`Nice to see you doing well. Keep caring for what is good for you.`,`Qué bueno verte bien. Sigue cuidando lo que te hace bien.`,`Content de vous voir bien. Continuez à prendre soin de ce qui vous fait du bien.`,`Che bello vederti bene. Continua a prenderti cura di ciò che ti fa stare bene.`,`Schön, dass es dir gut geht. Pflege weiter, was dir guttut.`,`看到您状态不错真好，继续照顾好让您舒心的事物。`],
[`Dias neutros também fazem parte. Sem pressa para sentir nada além disso.`,`Neutral days are part of life too. No rush to feel anything else.`,`Los días neutrales también cuentan. Sin prisa por sentir otra cosa.`,`Les jours neutres font aussi partie de la vie. Pas de hâte de ressentir autre chose.`,`Anche i giorni neutri fanno parte della vita. Nessuna fretta di sentire altro.`,`Neutrale Tage gehören auch dazu. Kein Druck, etwas anderes zu fühlen.`,`平淡的日子也是生活的一部分，不必急着感受别的。`],
[`Talvez seja hora de descansar um pouco mais. Seu corpo está pedindo isso.`,`Maybe it's time to rest a bit more. Your body is asking for it.`,`Quizá sea hora de descansar más. Tu cuerpo lo está pidiendo.`,`Il est peut-être temps de vous reposer davantage. Votre corps le demande.`,`Forse è ora di riposare un po' di più. Il tuo corpo lo sta chiedendo.`,`Vielleicht ist es Zeit, mehr zu ruhen. Dein Körper verlangt danach.`,`也许该多休息一会儿了，您的身体在提醒您。`],
[`Respire fundo. Se a ansiedade estiver forte, considere desabafar ou buscar a psicóloga do IFPR.`,`Breathe deeply. If the anxiety is strong, consider talking it out or reaching the IFPR psychologist.`,`Respira hondo. Si la ansiedad es fuerte, considera desahogarte o buscar a la psicóloga del IFPR.`,`Respirez profondément. Si l'anxiété est forte, parlez-en ou contactez la psychologue de l'IFPR.`,`Respira profondamente. Se l'ansia è forte, valuta di sfogarti o di contattare la psicologa dell'IFPR.`,`Atme tief durch. Wenn die Angst stark ist, sprich darüber oder wende dich an die Psychologin des IFPR.`,`请深呼吸。如果焦虑很强烈，可以倾诉出来，或联系 IFPR 的心理咨询师。`],
[`Sentir tristeza não é fraqueza. Se quiser conversar, estamos aqui. Se estiver muito pesado, ligue 188 (CVV, 24h, gratuito).`,`Feeling sad is not weakness. If you want to talk, we are here. If it feels too heavy, call 188 (CVV, 24h, free; Portuguese only).`,`Sentir tristeza no es debilidad. Si quieres hablar, aquí estamos. Si pesa demasiado, llama al 188 (CVV, 24h, gratuito; en portugués).`,`Ressentir de la tristesse n'est pas une faiblesse. Si vous voulez parler, nous sommes là. Si c'est trop lourd, appelez le 188 (CVV, 24h/24, gratuit ; en portugais).`,`Provare tristezza non è debolezza. Se vuoi parlare, siamo qui. Se pesa troppo, chiama il 188 (CVV, 24 ore, gratuito; solo in portoghese).`,`Traurigkeit ist keine Schwäche. Wenn du reden möchtest, sind wir da. Wenn es zu schwer wird, ruf 188 an (CVV, rund um die Uhr, kostenlos; nur auf Portugiesisch).`,`难过并不是软弱。如果想聊聊，我们都在。如果太沉重，请拨打 188（CVV，24 小时，免费；仅限葡萄牙语）。`],
  ];
  const D = {};
  ROWS.forEach((r) => { D[r[0]] = r; });
  const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  const origText = new WeakMap(), origAttr = new WeakMap();
  let lang = 'pt';
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  function tr(s) {
    const row = D[norm(s)];
    const col = LANGS.indexOf(lang);
    if (!row || col < 1 || !row[col]) return s;
    return s.match(/^\s*/)[0] + row[col] + s.match(/\s*$/)[0];
  }
  function node(n) {
    if (n.nodeType === 3) {
      if (!origText.has(n)) origText.set(n, n.nodeValue);
      const v = lang === 'pt' ? origText.get(n) : tr(origText.get(n));
      if (n.nodeValue !== v) n.nodeValue = v;
    } else if (n.nodeType === 1 && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) {
      if (n.closest && n.closest('#langSelect,[vw]')) return;
      const m = origAttr.get(n) || {};
      ATTRS.forEach((a) => {
        if (!n.hasAttribute(a)) return;
        if (!(a in m)) m[a] = n.getAttribute(a);
        const v = lang === 'pt' ? m[a] : tr(m[a]);
        if (n.getAttribute(a) !== v) n.setAttribute(a, v);
      });
      origAttr.set(n, m);
      n.childNodes.forEach(node);
    }
  }
  const obs = new MutationObserver((recs) => {
    obs.disconnect();
    recs.forEach((r) => {
      if (r.type === 'characterData') { origText.set(r.target, r.target.nodeValue); node(r.target); }
      else r.addedNodes.forEach(node);
    });
    watch();
  });
  const watch = () => obs.observe(document.body, { childList: true, characterData: true, subtree: true });

  function setLang(l) {
    lang = LANGS.includes(l) ? l : 'pt';
    document.documentElement.lang = HTML_LANG[lang];
    try { localStorage.setItem('checkmente-lang', lang); } catch (e) {}
    obs.disconnect();
    node(document.body);
    document.title = lang === 'pt' ? 'CheckMente — Saúde mental IFPR' : 'CheckMente — IFPR mental health';
    watch();
    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;
  }
  const sel = document.getElementById('langSelect');
  sel.addEventListener('change', () => setLang(sel.value));
  let saved = null;
  try { saved = localStorage.getItem('checkmente-lang'); } catch (e) {}
  if (!saved) { const nav = (navigator.language || 'pt').slice(0, 2); saved = LANGS.includes(nav) ? nav : 'pt'; }
  setLang(saved);
})();

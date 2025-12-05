# Configuration EmailJS

Ce projet utilise EmailJS pour envoyer des emails de confirmation aux bénévoles qui remplissent le formulaire.

## Étapes de configuration

1. **Créer un compte EmailJS**
   - Allez sur https://www.emailjs.com/
   - Créez un compte gratuit

2. **Créer un service email**
   - Dans le tableau de bord EmailJS, allez dans "Email Services"
   - Ajoutez un service (Gmail, Outlook, etc.)
   - Suivez les instructions pour connecter votre compte email

3. **Créer un template d'email**
   - Allez dans "Email Templates"
   - Créez un nouveau template
   - Utilisez les variables suivantes dans votre template :
     - `{{to_name}}` - Nom du destinataire
     - `{{to_email}}` - Email du destinataire
     - `{{full_name}}` - Nom complet
     - `{{first_name}}` - Prénom
     - `{{date_of_birth}}` - Date de naissance
     - `{{phone}}` - Téléphone
     - `{{email}}` - Email
     - `{{location}}` - Localisation
     - `{{motivation}}` - Motivation
     - `{{availability}}` - Disponibilités
     - `{{activities}}` - Activités

4. **Récupérer vos identifiants**
   - Service ID : Trouvé dans "Email Services"
   - Template ID : Trouvé dans "Email Templates"
   - Public Key : Trouvé dans "Account" > "General"

5. **Configurer les variables d'environnement**
   - Créez un fichier `.env.local` à la racine du projet
   - Ajoutez les variables suivantes :
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=votre_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=votre_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=votre_public_key
   ```

6. **Redémarrer le serveur de développement**
   - Arrêtez le serveur (Ctrl+C)
   - Relancez avec `npm run dev`

## Exemple de template d'email

```
Bonjour {{to_name}},

Merci pour votre candidature de bénévole chez BLUE !

Nous avons bien reçu votre formulaire avec les informations suivantes :
- Nom complet : {{full_name}}
- Email : {{email}}
- Téléphone : {{phone}}
- Localisation : {{location}}

Nous examinerons votre candidature et vous contacterons bientôt.

Cordialement,
L'équipe BLUE
```

## Note importante

Les emails de confirmation ne seront envoyés que si le formulaire est correctement rempli et validé.


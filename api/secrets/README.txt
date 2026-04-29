Place your Firebase private key here:

1. Firebase console → Project settings → Service accounts → Generate new private key.
2. Save the download as: firebase-service-account.json (in this folder).
3. In apps/api/.env set: GOOGLE_APPLICATION_CREDENTIALS=./secrets/firebase-service-account.json
   (Use an absolute path on Windows if the server fails to find the file, e.g. C:/Users/You/Projects/wraplab/apps/api/secrets/firebase-service-account.json)

Do not commit firebase-service-account.json. It is listed in .gitignore.

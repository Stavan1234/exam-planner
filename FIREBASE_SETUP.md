# Firebase Environment Variables Setup

This project uses Firebase for data storage and requires environment variables to be configured.

## Required Environment Variables

All Firebase configuration values must be set as environment variables with the `NEXT_PUBLIC_` prefix:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

## How to Get Your Firebase Config Values

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (or create a new one)
3. Click the gear icon ⚙️ → **Project Settings**
4. Scroll down to **Your apps** section
5. If you don't have a web app, click **Add app** → **Web** (</> icon)
6. Copy the config values from the Firebase SDK snippet

## Local Development Setup

1. Create a `.env.local` file in the root directory
2. Add your Firebase config values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

3. Restart your development server: `npm run dev`

## Vercel Deployment Setup

**IMPORTANT:** You must add these environment variables in Vercel before deploying.

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add each variable one by one:
   - Click **Add New**
   - Enter the variable name (e.g., `NEXT_PUBLIC_FIREBASE_API_KEY`)
   - Enter the variable value
   - Select environments (Production, Preview, Development)
   - Click **Save**
4. Repeat for all 6 variables
5. **Redeploy** your application for changes to take effect

### Quick Copy-Paste for Vercel

Add these variable names in Vercel (you'll need to fill in the values):

```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
```

## Security Notes

✅ **DO:**
- Keep `.env.local` in your local machine only
- Add environment variables in Vercel dashboard
- Use different Firebase projects for development and production (optional but recommended)

❌ **DON'T:**
- Commit `.env.local` to git (already in `.gitignore`)
- Hardcode Firebase keys in source code
- Share your Firebase config publicly

## Verification

After setting up environment variables:
1. Restart your dev server
2. Check the browser console - you should NOT see Firebase configuration errors
3. The app should connect to Firebase successfully

## Troubleshooting

**Error: "Firebase configuration is incomplete"**
- Make sure all 6 environment variables are set
- Restart your development server after adding `.env.local`
- For Vercel: Make sure variables are added and you've redeployed

**Error: "Firebase request was blocked"**
- This might be an ad blocker issue
- Try disabling ad blockers for localhost/your domain
- Check Firebase console for any project restrictions


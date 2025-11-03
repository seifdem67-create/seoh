import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { storage } from "./storage";
import type { User } from "@shared/schema";

export function setupAuth() {
  const clientID = process.env.GOOGLE_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET;

  if (!clientID || !clientSecret) {
    console.log("⚠️  Google OAuth not configured. Please add GOOGLE_OAUTH_CLIENT_ID and GOOGLE_OAUTH_CLIENT_SECRET to Secrets.");
    console.log("   To set up:");
    console.log("   1. Go to https://console.cloud.google.com/apis/credentials");
    console.log("   2. Create OAuth 2.0 Client ID");
    console.log("   3. Add redirect URI: https://YOUR-REPLIT-URL/api/auth/google/callback");
    console.log("   4. Add credentials to Replit Secrets");
    return;
  }

  passport.use(
    new GoogleStrategy(
      {
        clientID,
        clientSecret,
        callbackURL: `/api/auth/google/callback`,
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value;
          if (!email) {
            return done(new Error("No email found in Google profile"));
          }

          let user = await storage.getUserByGoogleId(profile.id);
          
          if (!user) {
            user = await storage.getUserByEmail(email);
          }

          if (!user) {
            user = await storage.createUser({
              email,
              googleId: profile.id,
              name: profile.displayName,
              picture: profile.photos?.[0]?.value,
            });
          } else if (!user.googleId) {
            user = await storage.updateUser(user.id, {
              googleId: profile.id,
              name: profile.displayName,
              picture: profile.photos?.[0]?.value,
            });
          }

          return done(null, user);
        } catch (error) {
          return done(error as Error);
        }
      }
    )
  );

  passport.serializeUser((user, done) => {
    done(null, (user as User).id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });
}

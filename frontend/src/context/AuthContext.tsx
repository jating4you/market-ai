import React, { createContext, useContext, useEffect, useState } from 'react';
import Keycloak from 'keycloak-js';

interface AuthContextType {
  isInitialized: boolean;
  isAuthenticated: boolean;
  isOffline: boolean;
  username: string | null;
  fullName: string | null;
  roles: string[];
  token: string | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [keycloak, setKeycloak] = useState<Keycloak | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  
  // User Profile States
  const [username, setUsername] = useState<string | null>(null);
  const [fullName, setFullName] = useState<string | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [token, setToken] = useState<string | null>(null);

  // Virtual Mode mock auth states for when Keycloak is not running
  const [mockAuthenticated, setMockAuthenticated] = useState(() => {
    return localStorage.getItem('mvp_mock_auth') === 'true';
  });

  useEffect(() => {
    const kc = new Keycloak({
      url: 'http://localhost:8080',
      realm: 'mvp-boilerplate',
      clientId: 'mvp-frontend',
    });

    setKeycloak(kc);

    const initKeycloak = async () => {
      try {
        const authenticated = await kc.init({
          onLoad: 'check-sso',
          silentCheckSsoRedirectUri: window.location.origin + '/silent-check-sso.html',
          pkceMethod: 'S256',
          checkLoginIframe: false,
        });

        setIsAuthenticated(authenticated);
        setToken(kc.token || null);
        
        if (authenticated && kc.tokenParsed) {
          const parsed = kc.tokenParsed as any;
          setUsername(parsed.preferred_username || null);
          setFullName(
            [parsed.given_name, parsed.family_name].filter(Boolean).join(' ') || 
            parsed.name || 
            parsed.preferred_username || 
            null
          );
          
          // Extract realm roles
          const realmRoles = parsed.realm_access?.roles || [];
          setRoles(realmRoles);

          // Schedule token refresh 30 seconds before expiration
          kc.onTokenExpired = () => {
            kc.updateToken(30)
              .then((refreshed) => {
                if (refreshed) {
                  setToken(kc.token || null);
                  console.log('[Keycloak] Token refreshed successfully');
                }
              })
              .catch((err) => {
                console.error('[Keycloak] Failed to refresh token, logging out...', err);
                kc.clearToken();
                setIsAuthenticated(false);
                setToken(null);
              });
          };
        }
        
        setIsOffline(false);
      } catch (error) {
        console.warn('[Keycloak] Failed to connect to Keycloak. Operating in Offline/Virtual Mode.', error);
        setIsOffline(true);
        
        // Handle local storage session in Virtual Mode
        if (mockAuthenticated) {
          setIsAuthenticated(true);
          setUsername('guest_developer');
          setFullName('Guest Developer (Offline)');
          setRoles(['USER', 'ADMIN']);
          setToken('mock-local-developer-jwt-token');
        }
      } finally {
        setIsInitialized(true);
      }
    };

    // Small delay to ensure no React mounting race conditions
    const timer = setTimeout(() => {
      initKeycloak();
    }, 200);

    return () => clearTimeout(timer);
  }, [mockAuthenticated]);

  const login = async () => {
    if (isOffline) {
      console.log('[AuthContext] Mock logging in...');
      localStorage.setItem('mvp_mock_auth', 'true');
      setMockAuthenticated(true);
      setIsAuthenticated(true);
      setUsername('guest_developer');
      setFullName('Guest Developer (Offline)');
      setRoles(['USER', 'ADMIN']);
      setToken('mock-local-developer-jwt-token');
      return;
    }

    if (keycloak) {
      await keycloak.login({
        redirectUri: window.location.origin
      });
    }
  };

  const logout = async () => {
    if (isOffline) {
      console.log('[AuthContext] Mock logging out...');
      localStorage.removeItem('mvp_mock_auth');
      setMockAuthenticated(false);
      setIsAuthenticated(false);
      setUsername(null);
      setFullName(null);
      setRoles([]);
      setToken(null);
      return;
    }

    if (keycloak) {
      await keycloak.logout({
        redirectUri: window.location.origin
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isInitialized,
        isAuthenticated,
        isOffline,
        username,
        fullName,
        roles,
        token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

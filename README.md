# Swift Wakala — Source-aligned interactive browser preview

This is a standalone browser preview aligned to the actual Swift Wakala React Native app in [SILVERSTONE-FRONTEND](https://github.com/smart01-bot/SILVERSTONE-FRONTEND/tree/Main-Implementation).

The HTML implementation follows the app's agent workspace structure and visual system: the Swift Wakala header and wing mark, silver/AMOLED light and dark palettes, typography, four-tab glass navigation, Home banner and transfer-activity card, New Request account rows, History records, Profile settings, and supplied mobile-money network artwork. The main-agent workspace remains available in the interactive demo.

This is a **browser adaptation**, not the Expo application running in a browser. It uses fictional in-memory records and local interactions only. It does not connect to authentication, APIs, provider services or live accounts; it cannot move funds, verify identities, or submit real requests. Requests and approvals in the preview are demonstrations only.

Entry: index.html -> styles.css, mobile.css, experience.css, minimal.css, model.js, app.js.

## Portfolio presentation

When embedded with `?portfolioTour=1`, the preview opens on the agent Home screen and gently rotates only the three Home banners. It does not automatically switch pages. Visitor interaction stops the rotation and leaves navigation under manual control. Reduced-motion preferences disable the automatic rotation.

## Source of truth

- Actual app: [SILVERSTONE-FRONTEND / Main-Implementation](https://github.com/smart01-bot/SILVERSTONE-FRONTEND/tree/Main-Implementation)
- App theme: `src/components/agent/agentTheme.js` and `src/constants/theme.js`
- Shared agent chrome and navigation: `src/components/agent/AgentChrome.jsx`
- Main agent header and navigation: `src/components/agent/MainAgentUI.jsx` and `src/navigation/MainAgentNavigator.jsx`
- Agent screens: `src/screens/sub-agent/`
- Network logos: `assets/images/networks/`

The browser implementation is maintained separately so the portfolio preview never needs the live app's authentication or backend configuration.

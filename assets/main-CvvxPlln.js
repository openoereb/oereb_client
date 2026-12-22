import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,a as n,o as r,w as i}from"./blocks-C-cIUPsz.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`API Reference/Store/Main`}),`
`,c.jsx(t.h1,{id:`main-store`,children:`Main Store`}),`
`,c.jsxs(t.p,{children:[`This application uses `,c.jsx(t.a,{href:`https://react-redux.js.org/`,rel:`nofollow`,children:`React Redux`}),` to store, manipulate and share
states and data across the whole application. It provides one main store containing a bunch of
slices for different parts and components.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`const MainStore = configureStore({
  reducer: {
    config: configReducer,              // Contains the configuration, to be available application-wide
    map: mapReducer,                    // Provides the map instance and some layers
    mapQuery: mapQueryReducer,          // Controls the state and position of the map query component
    extract: extractReducer,            // Provides the extract status and data
    accordion: accordionReducer,        // Controls the visibility of the different categories and topics
    language: languageReducer,          // Controls the language settings
    availability: availabilityReducer,  // Controls the visibility of the availabiliity layer
    symbolZoom: symbolZoomReducer,      // Controls the zoom for legend symbols (enabled/disabled)
    history: historyReducer,            // Controls the extract history (5 latest real estates)
    message: messageReducer             // Controls warning and error messages
  }
});
`})})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),r()})))()}l();export{s as default};
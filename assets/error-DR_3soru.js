import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,a as n,o as r,w as i}from"./blocks-C-cIUPsz.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={code:`code`,h1:`h1`,h3:`h3`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`API Reference/Util/Error`}),`
`,c.jsx(t.h1,{id:`nodataerror`,children:`NoDataError`}),`
`,c.jsxs(t.p,{children:[`Custom error class for handling no-data exceptions on `,c.jsx(t.code,{children:`getegrid`}),` requests.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`new NoDataError(message);
`})}),`
`,c.jsx(t.h3,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsx(t.tbody,{children:c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`message`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The error message.`})]})})]}),`
`,c.jsx(t.h3,{id:`returns`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`NoDataError`}),` The error instance.`]}),`
`,c.jsx(t.h1,{id:`toomanyrequestserror`,children:`TooManyRequestsError`}),`
`,c.jsx(t.p,{children:`Custom error class for handling HTTP 429 (Too Many Requests) exceptions.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`new TooManyRequestsError(message);
`})}),`
`,c.jsx(t.h3,{id:`parameters-1`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsx(t.tbody,{children:c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`message`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The error message.`})]})})]}),`
`,c.jsx(t.h3,{id:`returns-1`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`TooManyRequestsError`}),` The error instance.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),r()})))()}l();export{s as default};
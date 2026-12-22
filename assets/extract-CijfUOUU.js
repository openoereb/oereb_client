import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,a as n,o as r,w as i}from"./blocks-C-cIUPsz.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={code:`code`,h1:`h1`,h3:`h3`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`API Reference/Request/Extract`}),`
`,c.jsx(t.h1,{id:`queryextractbyid`,children:`queryExtractById`}),`
`,c.jsx(t.p,{children:`Queries the extract for the specified E-GRID and language.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`queryExtractById(applicationUrl, egrid, identdn, number, timeout, language);
`})}),`
`,c.jsx(t.h3,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`applicationUrl`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The application URL.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`egrid`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The E-GRID to query the extract for.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`identdn`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The IDENTDN to query the extract for.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`number`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The real estate number to query the extract for.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`timeout`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`Integer`})}),c.jsx(t.td,{children:`The specified timeout in seconds.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`language`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`(OPTIONAL) The requested language.`})]})]})]}),`
`,c.jsx(t.h3,{id:`returns`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`Promise`}),` A promise receiving the extract data.`]}),`
`,c.jsx(t.h1,{id:`querystaticextractbyid`,children:`queryStaticExtractById`}),`
`,c.jsx(t.p,{children:`Queries the static extract (PDF) for the specified E-GRID and language.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`queryStaticExtractById(applicationUrl, egrid, identdn, number, language);
`})}),`
`,c.jsx(t.h3,{id:`parameters-1`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`applicationUrl`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The application URL.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`egrid`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The E-GRID to query the static extract for.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`identdn`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The IDENTDN to query the static extract for.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`number`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The real estate number to query the static extract for.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`timeout`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`Integer`})}),c.jsx(t.td,{children:`The specified timeout in seconds.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`language`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`(OPTIONAL) The requested language.`})]})]})]}),`
`,c.jsx(t.h3,{id:`returns-1`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`Promise`}),` A promise receiving the static extract document.`]}),`
`,c.jsx(t.h1,{id:`sanitizetopiccode`,children:`sanitizeTopicCode`}),`
`,c.jsx(t.p,{children:`A helper function to remove special characters from the topic code.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`sanitizeTopicCode(code);
`})}),`
`,c.jsx(t.h3,{id:`parameters-2`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsx(t.tbody,{children:c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`code`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The topic code.`})]})})]}),`
`,c.jsx(t.h3,{id:`returns-2`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`String`}),` The sanitized topic code.`]}),`
`,c.jsx(t.h1,{id:`getparenttheme`,children:`getParentTheme`}),`
`,c.jsx(t.p,{children:`A helper function to determine the parent theme for a specific subtheme
out of the list of concerned themes.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`getParentTheme(theme, concernedThemes);
`})}),`
`,c.jsx(t.h3,{id:`parameters-3`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`theme`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`Object`})}),c.jsx(t.td,{children:`The subtheme object.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`concernedThemes`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`Array`})}),c.jsx(t.td,{children:`The list of concerned themes.`})]})]})]}),`
`,c.jsx(t.h3,{id:`returns-3`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`Object`}),` The parent theme.`]}),`
`,c.jsx(t.h1,{id:`grouprestrictionsbytopic`,children:`groupRestrictionsByTopic`}),`
`,c.jsx(t.p,{children:`A helper function grouping the available restrictions by topic code for easier access.
The concerned themes are needed to find the parent theme for subthemes.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`groupRestrictionsByTopic(restrictions, concernedThemes);
`})}),`
`,c.jsx(t.h3,{id:`parameters-4`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`restrictions`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`Array`})}),c.jsx(t.td,{children:`The list of restrictions.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`concernedThemes`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`Array`})}),c.jsx(t.td,{children:`The list of concerned themes.`})]})]})]}),`
`,c.jsx(t.h3,{id:`returns-4`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`Object`}),` The grouped restrictions.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),r()})))()}l();export{s as default};
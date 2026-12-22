import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,a as n,o as r,w as i}from"./blocks-C-cIUPsz.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";function o(e){let t={code:`code`,h1:`h1`,h3:`h3`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(n,{title:`API Reference/Util/Coordinate`}),`
`,c.jsx(t.h1,{id:`parsecoordinatematch`,children:`parseCoordinateMatch`}),`
`,c.jsx(t.p,{children:`Parses the coordinate returned by a matched regular expression.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`parseCoordinateMatch(match);
`})}),`
`,c.jsx(t.h3,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsx(t.tbody,{children:c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`match`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`Array`})}),c.jsx(t.td,{children:`The matched values returned by the regular expression.`})]})})]}),`
`,c.jsx(t.h3,{id:`returns`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`Array`}),` Pair of coordinate values ([x, y]).`]}),`
`,c.jsx(t.h1,{id:`islv95`,children:`isLV95`}),`
`,c.jsx(t.p,{children:`Checks, whether the value is a LV95 coordinate or not.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`isLV95(value);
`})}),`
`,c.jsx(t.h3,{id:`parameters-1`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsx(t.tbody,{children:c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`value`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The value to be checked.`})]})})]}),`
`,c.jsx(t.h3,{id:`returns-1`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`Boolean`}),` True, if the value is a LV95 coordinate, false otherwise.`]}),`
`,c.jsx(t.h1,{id:`isgnss`,children:`isGNSS`}),`
`,c.jsx(t.p,{children:`Checks, whether the value is a GNSS coordinate or not.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`isGNSS(value);
`})}),`
`,c.jsx(t.h3,{id:`parameters-2`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsx(t.tbody,{children:c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`value`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The value to be checked.`})]})})]}),`
`,c.jsx(t.h3,{id:`returns-2`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`Boolean`}),` True, if the value is a GNSS coordinate, false otherwise.`]}),`
`,c.jsx(t.h1,{id:`getcoordinates`,children:`getCoordinates`}),`
`,c.jsx(t.p,{children:`Parses the specified value and returns an array containing the coordinate values.
If the value contains GNSS coordinates, the result will be transformed to LV95.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-js`,children:`getCoordinates(value);
`})}),`
`,c.jsx(t.h3,{id:`parameters-3`,children:`Parameters`}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:`Param`}),c.jsx(t.th,{children:`Type`}),c.jsx(t.th,{children:`Description`})]})}),c.jsx(t.tbody,{children:c.jsxs(t.tr,{children:[c.jsx(t.td,{children:`value`}),c.jsx(t.td,{children:c.jsx(`code`,{children:`String`})}),c.jsx(t.td,{children:`The value to be parsed.`})]})})]}),`
`,c.jsx(t.h3,{id:`returns-3`,children:`Returns`}),`
`,c.jsxs(t.p,{children:[c.jsx(`code`,{children:`Array|null`}),` The parsed pair of coordinate values (LV95) or null.`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?c.jsx(t,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=a(),t(),r()})))()}l();export{s as default};
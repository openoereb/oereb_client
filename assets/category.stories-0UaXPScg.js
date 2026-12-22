import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n,g as r,y as i}from"./iframe-C6eLoG1t.js";import{t as a}from"./react-D_lY8FQD.js";import{t as o}from"./jsx-runtime-tLXMZmm6.js";import{n as s,t as c}from"./extract-BVWbO4iP.js";import{n as l,t as u}from"./category-CYyUHDFT.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{a(),t(),s(),r(),l(),d=o(),f={title:`API Reference/Component/Category`,component:u,tags:[`autodocs`]},p=()=>(n()(i(c)),d.jsx(u,{title:`Concerned theme`,data:c.GetExtractByIdResponse.extract.ConcernedTheme,restriction:!0})),p.title=`Concerned theme`,m=()=>(n()(i(c)),d.jsx(u,{title:`Not concerned theme`,data:c.GetExtractByIdResponse.extract.NotConcernedTheme})),m.title=`Not concerned theme`,h=()=>(n()(i(c)),d.jsx(u,{title:`Theme without data`,data:c.GetExtractByIdResponse.extract.ThemeWithoutData})),h.title=`Theme without data`,p.__docgenInfo={description:``,methods:[],displayName:`ConcernedTheme`},m.__docgenInfo={description:``,methods:[],displayName:`NotConcernedTheme`},h.__docgenInfo={description:``,methods:[],displayName:`ThemeWithoutData`},g=[`ConcernedTheme`,`NotConcernedTheme`,`ThemeWithoutData`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const dispatch = useDispatch();
  dispatch(showExtract(data));
  return <OerebCategory title="Concerned theme" data={data["GetExtractByIdResponse"]["extract"]["ConcernedTheme"]} restriction={true} />;
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const dispatch = useDispatch();
  dispatch(showExtract(data));
  return <OerebCategory title="Not concerned theme" data={data["GetExtractByIdResponse"]["extract"]["NotConcernedTheme"]} />;
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`() => {
  const dispatch = useDispatch();
  dispatch(showExtract(data));
  return <OerebCategory title="Theme without data" data={data["GetExtractByIdResponse"]["extract"]["ThemeWithoutData"]} />;
}`,...h.parameters?.docs?.source}}}})))()}_();export{p as ConcernedTheme,m as NotConcernedTheme,h as ThemeWithoutData,g as __namedExportsOrder,f as default};
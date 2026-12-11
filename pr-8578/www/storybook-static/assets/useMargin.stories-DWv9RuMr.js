import{R as r}from"./iframe-BEGKlIO_.js";import{q as a,R as n}from"./zIndexSlice-BRs4IkVV.js";import{C as p}from"./ComposedChart-DCsjzBIJ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as g}from"./Line-joCT26ZG.js";import{X as d}from"./XAxis-CVyMCMXl.js";import{Y as h}from"./YAxis-B0DSs-ud.js";import{L as c}from"./Legend-sGWkPihJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BTGYkn_n.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BEjcD3TO.js";import"./index-DIs7JlZ2.js";import"./index-BvSpe8L0.js";import"./RechartsWrapper-DNGuAdaw.js";import"./axisSelectors-UFlVK4DI.js";import"./polarAxisSelectors-4kSV1V4i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSIGRzoE.js";import"./index-PTKrsdJs.js";import"./renderedTicksSlice-B8oYNoSc.js";import"./index-BUOJrhUK.js";import"./fillDefinitions-QaWzbXi4.js";import"./CartesianChart-zpjTkQpD.js";import"./chartDataContext-VsPL56Y4.js";import"./CategoricalChart-BjlcrSl1.js";import"./getRadiusAndStrokeWidthFromDot-DDUTU6hT.js";import"./Layer-ChirSrg-.js";import"./Curve-CmCi8Ywo.js";import"./types-BWgV5Wry.js";import"./step-Cmiw8wbz.js";import"./path-BBMZd4YL.js";import"./useAnimationId-SA_uEYq1.js";import"./dataEntryStyles-BMvQ898V.js";import"./Label-DFw6j8cP.js";import"./Text-MDDhyRnD.js";import"./ZIndexLayer-CRbkn2pL.js";import"./ActivePoints-Dh9wk6Ln.js";import"./Dot-BCZGfuJW.js";import"./activeStyles-Dn5-kupk.js";import"./Symbols-AzPmKz60.js";import"./symbol-CXx8TY5v.js";import"./ErrorBarContext-j_jS2hQr.js";import"./SetGraphicalItem-DJYrFsP4.js";import"./ActiveShapeUtils-DfJwJ4E3.js";import"./useEffectiveDataKey-B0joIjHg.js";import"./CartesianAxis-B7GHxSD3.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const hr={title:"API/hooks/useMargin",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `useMargin` hook to read chart margin in a responsive container."}}}},t={name:"useMargin",render:o=>r.createElement(n,{width:o.width,height:o.height},r.createElement(p,{data:s,margin:o.margin},r.createElement(g,{dataKey:"pv"}),r.createElement(d,{dataKey:"name"}),r.createElement(h,null),r.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},cr=["UseMargin"];var e,i,m;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  name: 'useMargin',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    }
  }
}`,...(m=(i=t.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{t as UseMargin,cr as __namedExportsOrder,hr as default};

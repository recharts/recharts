import{R as t}from"./iframe-y00kDQhc.js";import{x as a}from"./RechartsWrapper-emBI0-Ho.js";import{R as p}from"./zIndexSlice-CYA5x0sN.js";import{C as n}from"./ComposedChart-DUtywZVX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-4eIOU1do.js";import{X as l}from"./XAxis-BlBjDP4u.js";import{Y as h}from"./YAxis-Dd7PaRN1.js";import{L as c}from"./Legend-DX1-75k1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BjlQy1XI.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CEiXX9nu.js";import"./redux-toolkit.esm-7MKrN8JG.js";import"./index-CLJnXVk0.js";import"./index-44KXQ37c.js";import"./polarAxisSelectors-C0S7ag_k.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BMr-C4v6.js";import"./index-ksvaMRaO.js";import"./renderedTicksSlice-B4cWE4qW.js";import"./index-DUjLas4X.js";import"./fillDefinitions-DluJmX4f.js";import"./CartesianChart-BKY6vf8H.js";import"./chartDataContext-BpAWZtnS.js";import"./CategoricalChart-D5dWf_YO.js";import"./getRadiusAndStrokeWidthFromDot-DBXEPOlx.js";import"./Layer-KRqANZIK.js";import"./Curve-CKFn2Kn0.js";import"./types-CWvpweis.js";import"./step-CPt-HbKO.js";import"./path-BBMZd4YL.js";import"./useAnimationId-dDnujlMZ.js";import"./dataEntryStyles-BHj8Ufr4.js";import"./Label-DLYkiHrj.js";import"./Text-CU0s-e6O.js";import"./ZIndexLayer-45X_ac1L.js";import"./ActivePoints-DSdBl7v4.js";import"./Dot-MaCthq5y.js";import"./activeStyles-B2jrwwxL.js";import"./Symbols-Dh6XFvSU.js";import"./symbol-i7A_snH9.js";import"./ErrorBarContext-LmfEA4gQ.js";import"./SetGraphicalItem-BZ2_5tTY.js";import"./ActiveShapeUtils-BjV6Dc4G.js";import"./useEffectiveDataKey-CeNj2Cs_.js";import"./CartesianAxis-BfP3UKap.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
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
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};

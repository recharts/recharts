import{R as t}from"./iframe-DuznBmXJ.js";import{x as a}from"./RechartsWrapper-C3GwGo3I.js";import{R as p}from"./zIndexSlice-B-VWaANw.js";import{C as n}from"./ComposedChart-RcifMlrl.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CJuIW4mn.js";import{X as l}from"./XAxis-B4EWql2F.js";import{Y as h}from"./YAxis-CelIgwHj.js";import{L as c}from"./Legend-CmXbp7iI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-68bRFYiJ.js";import"./get-cmkoey9f.js";import"./axisSelectors-budk_OOT.js";import"./redux-toolkit.esm-DhVK2rcn.js";import"./index-DE5G51e7.js";import"./index-CFs1FYJA.js";import"./polarAxisSelectors-DsN9xP2F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bt6_Dju8.js";import"./index-4KvPY20m.js";import"./index-DCq1LPDV.js";import"./renderedTicksSlice-DjS0P7KU.js";import"./index-CAhOL3hk.js";import"./fillDefinitions-O6icsZAM.js";import"./CartesianChart-DuHmtPqk.js";import"./chartDataContext-D6VqC7vo.js";import"./CategoricalChart-DdlgMLPk.js";import"./getRadiusAndStrokeWidthFromDot-BcjN-XXZ.js";import"./Layer-CzUgFq5Z.js";import"./Curve-C6NOWXmM.js";import"./types-DFQDuy-C.js";import"./step-D_-2enQl.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Cu7w789F.js";import"./useAnimationId-BTUCrktk.js";import"./dataEntryStyles-DuJMscG2.js";import"./Label-ReAE7ceX.js";import"./Text-6KLHsc08.js";import"./ZIndexLayer-C5glvk57.js";import"./ActivePoints-BUqKyT8q.js";import"./Dot-CFW_ly3O.js";import"./activeStyles-Dn_EGORr.js";import"./Symbols-DwBLtkmY.js";import"./symbol-3pC7BsIl.js";import"./ErrorBarContext-u4EHRW61.js";import"./SetGraphicalItem-CB9WC7S7.js";import"./ActiveShapeUtils-DuHfxl2_.js";import"./useEffectiveDataKey-CRNkNcSV.js";import"./CartesianAxis-DPUPk0N8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Bd8t25fp.js";import"./uniqBy-CjNYg6hB.js";import"./iteratee-DabBRMdD.js";import"./isArguments-DjVbbG0R.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};

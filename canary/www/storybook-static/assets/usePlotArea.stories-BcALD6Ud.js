import{R as t}from"./iframe-BnJJ8Iji.js";import{x as a}from"./RechartsWrapper-BCgihKoP.js";import{R as p}from"./zIndexSlice-CENcgDr2.js";import{C as n}from"./ComposedChart-FBEFrkYZ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DgrtaWoB.js";import{X as l}from"./XAxis-BO7vRLI-.js";import{Y as h}from"./YAxis-D6zqgNs5.js";import{L as c}from"./Legend-HEdam17G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmQedjP_.js";import"./get-DkFe6FfX.js";import"./axisSelectors-TfA_qF9l.js";import"./redux-toolkit.esm--ASu6Mig.js";import"./index-0wNA3Fk1.js";import"./index-hGn6SgWX.js";import"./polarAxisSelectors-u7xaUeWH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-MDHKQOys.js";import"./index-Dyb-_-3c.js";import"./renderedTicksSlice-qft88Z-T.js";import"./index-Cvo1sQvN.js";import"./fillDefinitions-XUPI8Ap7.js";import"./CartesianChart-BwGDQ9UD.js";import"./chartDataContext--KVldys1.js";import"./CategoricalChart-BN4vmX-M.js";import"./getMaxDotSize-7Lr4qrC4.js";import"./dataEntryStyles-Cd7pkLYv.js";import"./Label-Cuj5g3A7.js";import"./Text-VUzLy_Dq.js";import"./ZIndexLayer-BInWz2hr.js";import"./Layer-DZl0RKEY.js";import"./Curve-CHeFb_z3.js";import"./types-agFF42PZ.js";import"./step-_6DELxK3.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D40lqvN6.js";import"./ActivePoints-BJgc9Ydq.js";import"./Dot-DEdjkNSV.js";import"./Symbols-CaHC4tBY.js";import"./symbol-D_7ZXiQn.js";import"./activeStyles-B7OZnsm3.js";import"./ErrorBarContext-BnOmNvFR.js";import"./SetGraphicalItem-CJMOAJph.js";import"./ActiveShapeUtils-DpDdOZzO.js";import"./useEffectiveDataKey-DwQjcZwW.js";import"./CartesianAxis-CEIF4qc5.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

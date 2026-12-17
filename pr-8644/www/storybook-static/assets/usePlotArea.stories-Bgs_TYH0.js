import{R as t}from"./iframe-DeebgLal.js";import{x as a}from"./RechartsWrapper-Zs5ASBRm.js";import{R as p}from"./zIndexSlice-COx_6zQ2.js";import{C as n}from"./ComposedChart-PPS-t17b.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C2PeRWeT.js";import{X as l}from"./XAxis-CXwC9fK5.js";import{Y as h}from"./YAxis-xEAGR5MB.js";import{L as c}from"./Legend-DVCH_awp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BF_Ik0EN.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BgHuXk5E.js";import"./redux-toolkit.esm-yVAqzkvl.js";import"./index-C-4pVl2r.js";import"./index-CMgEyQvv.js";import"./polarAxisSelectors-dSOWPi2z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BzqwJfmv.js";import"./index-CEQe_rUR.js";import"./renderedTicksSlice-BLMkyz5A.js";import"./index-BEfqcz7H.js";import"./fillDefinitions-CchhGDS9.js";import"./CartesianChart-CSp4WA40.js";import"./chartDataContext-k836aLI8.js";import"./CategoricalChart-BOYsLQ6Y.js";import"./getMaxDotSize-D4-Fmya1.js";import"./dataEntryStyles-CwnZy3uF.js";import"./Label-DP6mEX__.js";import"./Text-B5JiLPeR.js";import"./ZIndexLayer-Csp3jnXC.js";import"./Layer-C1H2TXeb.js";import"./Curve-Ce7fegGX.js";import"./types-Cw4oBOhT.js";import"./step-kQeiipgd.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ae5r3jJ8.js";import"./ActivePoints-CFlawSLv.js";import"./Dot-BYvoHKcM.js";import"./Symbols-cyDK3CYW.js";import"./symbol-CF9iXX5d.js";import"./activeStyles-CqFYDsPv.js";import"./ErrorBarContext-DMX713TJ.js";import"./SetGraphicalItem-x0m_S020.js";import"./ActiveShapeUtils-D9AoOZWQ.js";import"./useEffectiveDataKey-CtjZAtMe.js";import"./CartesianAxis-DNY8_xEI.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

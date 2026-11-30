import{R as t}from"./iframe-CRVzBHIe.js";import{z as a}from"./RechartsWrapper-dSfXBTip.js";import{R as p}from"./zIndexSlice-DYV5QE0E.js";import{C as n}from"./ComposedChart-BEYJ9xwK.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BF_q-1c9.js";import{X as l}from"./XAxis-Dqj6BWpc.js";import{Y as h}from"./YAxis-D8BAYk9w.js";import{L as c}from"./Legend-CHYpNIMm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Co53MPaT.js";import"./get-CjriyByo.js";import"./axisSelectors-CjgwW6n_.js";import"./redux-toolkit.esm-BcjMS105.js";import"./index-BlrGY79x.js";import"./index-Do4luDP2.js";import"./polarAxisSelectors-b45e8n48.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CkB1qrzk.js";import"./index-CwtZ9VWt.js";import"./index-Bdu0HKMr.js";import"./renderedTicksSlice-p328axix.js";import"./index-7KCWF8db.js";import"./fillDefinitions-BK060FQf.js";import"./CartesianChart-Ckv4jqoR.js";import"./chartDataContext-BCoYy4AC.js";import"./CategoricalChart-q8FG1kgl.js";import"./getRadiusAndStrokeWidthFromDot-BXgjnFOw.js";import"./Layer-rlRP3_wE.js";import"./Curve-DFS1Lp1r.js";import"./types-eRWEAc-i.js";import"./step-C3J_itjJ.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CzZb3Rgb.js";import"./Label-Mi0dpLkI.js";import"./Text-DE-pSbUC.js";import"./ZIndexLayer-ZKIw38Jh.js";import"./ActivePoints-BJhASpgC.js";import"./Dot-Tu9zuQuN.js";import"./activeStyles-BeiT-ThU.js";import"./useAnimationId-BHht8feP.js";import"./Symbols-HA8-aPzu.js";import"./symbol-DTg4GWSM.js";import"./ErrorBarContext-CFrU88TG.js";import"./SetGraphicalItem-2-IyUkBS.js";import"./ActiveShapeUtils-DUvmWm-n.js";import"./useEffectiveDataKey-DM4THRn0.js";import"./CartesianAxis-DYHaeUos.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-CpnlQU_a.js";import"./uniqBy-DLzmFNob.js";import"./iteratee-Bhd00t-_.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

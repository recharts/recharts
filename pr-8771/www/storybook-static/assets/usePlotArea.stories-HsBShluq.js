import{R as t}from"./iframe-Cg34QP0E.js";import{E as a}from"./RechartsWrapper-CdiiE0Qv.js";import{R as p}from"./zIndexSlice-o_ydolPm.js";import{C as n}from"./ComposedChart-BuecERhY.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CLP1zkH4.js";import{X as l}from"./XAxis-Ccgo6FIq.js";import{Y as h}from"./YAxis-ctAmHZJg.js";import{L as c}from"./Legend-CiPD11lf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bwg6XRon.js";import"./get-DkFe6FfX.js";import"./axisSelectors-iVwHn1Tt.js";import"./redux-toolkit.esm-BHbfIvP9.js";import"./index-D1mnp8TV.js";import"./index-DVnQ1xSC.js";import"./viewport-4b1-bpRd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DQSH1iDz.js";import"./index-CyhyR6Pv.js";import"./renderedTicksSlice-BCxmG1eC.js";import"./index-ZpJfzT-_.js";import"./fillDefinitions-Btl3lbHv.js";import"./CartesianChart-DGB9Bl_U.js";import"./chartDataContext-T4DOmSS7.js";import"./CategoricalChart-B9nYDAcY.js";import"./once-Cymp7K-m.js";import"./Layer-n8unDU9o.js";import"./Curve-C4xd7hAv.js";import"./types-B4d3IwpX.js";import"./step-B5gJUX_Y.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BvJnxsnD.js";import"./useAnimationId-8qle7Olb.js";import"./dataEntryStyles-CVwau0Ry.js";import"./Label-DO2iwCkN.js";import"./Text-GkNYihnA.js";import"./ZIndexLayer-E5FvF2xW.js";import"./ActivePoints-CZFHe38N.js";import"./Dot-CoSAWei7.js";import"./Symbols-qHc9WL4Z.js";import"./symbol-DnG24CMg.js";import"./activeStyles-U039olu_.js";import"./ErrorBarContext-CKO9845O.js";import"./SetGraphicalItem-Cfi-0I8Y.js";import"./useIsDotOffScreen-CSK0n7CR.js";import"./ActiveShapeUtils-CmLwPyt0.js";import"./useEffectiveDataKey-DIoVoKNQ.js";import"./CartesianAxis-TnItK9eT.js";import"./tags-1ets24TJ.js";import"./getTicks-Bb1yiLGX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};

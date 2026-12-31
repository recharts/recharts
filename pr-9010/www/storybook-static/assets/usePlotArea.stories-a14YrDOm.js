import{R as t}from"./iframe-CSijFwV3.js";import{E as a}from"./RechartsWrapper-nejAiWbv.js";import{R as p}from"./zIndexSlice-Dw-7aQJV.js";import{C as n}from"./ComposedChart-BZ0ASlf2.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DPEvrBN9.js";import{X as l}from"./XAxis-CHM91RyJ.js";import{Y as h}from"./YAxis-7JbDs8sP.js";import{L as c}from"./Legend-BSzi-GHF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-tis3psYp.js";import"./get-DkFe6FfX.js";import"./axisSelectors-3wJu5_mf.js";import"./redux-toolkit.esm-Du81hOmP.js";import"./index-BhyJh3s1.js";import"./index-Dbs69KU0.js";import"./viewport-BDfKbzUs.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-AkOdXOtE.js";import"./index-B-1k-TXL.js";import"./renderedTicksSlice-CIXDMRBi.js";import"./index-CBV8dz36.js";import"./fillDefinitions-C4k5lcg5.js";import"./CartesianChart-Cy8AIt4g.js";import"./chartDataContext-Bp2CTJcs.js";import"./CategoricalChart-nnDLH4mW.js";import"./once-Cymp7K-m.js";import"./Layer-CVCk8XjY.js";import"./Curve-DMF_6zyx.js";import"./types-RsWW5nZc.js";import"./step-DVOc2YFW.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DPNbWwa9.js";import"./useAnimationId-DpeMZ_G-.js";import"./dataEntryStyles-IuV3p9JX.js";import"./Label-JYxfgNKl.js";import"./Text-Aekqp0QS.js";import"./ZIndexLayer-BPGJn1pO.js";import"./ActivePoints-Basf0CBe.js";import"./Dot-DxWPZ0Ck.js";import"./Symbols-mNbbYfQx.js";import"./symbol-D7FSjnae.js";import"./activeStyles-DQncVUeJ.js";import"./ErrorBarContext-DTzss2qQ.js";import"./SetGraphicalItem-DzEyt2KM.js";import"./useIsDotOffScreen-DlLs3s-j.js";import"./ActiveShapeUtils-Dqvagd2a.js";import"./useEffectiveDataKey-CX-CEsuD.js";import"./CartesianAxis-Bh1sABIM.js";import"./tags-1ets24TJ.js";import"./getTicks-BD3evxjE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

import{R as t}from"./iframe-DCqZv1mD.js";import{x as a}from"./RechartsWrapper-BQNZxPYn.js";import{R as p}from"./zIndexSlice-BPWzJXJX.js";import{C as n}from"./ComposedChart-CWbEelkK.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C4prqDLR.js";import{X as l}from"./XAxis-D1dDev4d.js";import{Y as h}from"./YAxis-Dz_QcYJL.js";import{L as c}from"./Legend-DynqDC0t.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw-HJkfr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DKexpeJ7.js";import"./redux-toolkit.esm-CmZ0AFo5.js";import"./index-reVhAdyc.js";import"./index-BOGTtfKZ.js";import"./polarAxisSelectors-CpEVGqXV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6R_yrG4V.js";import"./index-zWwYEWBT.js";import"./renderedTicksSlice-BANnQDmg.js";import"./index-CtZMxFN8.js";import"./fillDefinitions-BnjcrpeN.js";import"./CartesianChart-BUH98T-d.js";import"./chartDataContext-BeR8GONO.js";import"./CategoricalChart-DWgdSHRZ.js";import"./getRadiusAndStrokeWidthFromDot-CHg4B1bG.js";import"./Layer-CV1i_0xO.js";import"./Curve-DZOStwG4.js";import"./types-Co7EsoIu.js";import"./step-DYHKVKI8.js";import"./path-BBMZd4YL.js";import"./useAnimationId-5g03nuKF.js";import"./dataEntryStyles-B28XA2Pl.js";import"./Label-CxDFKGX8.js";import"./Text-CWx3oqgm.js";import"./ZIndexLayer-Cd5_NVAu.js";import"./ActivePoints-Coymzo1Z.js";import"./Dot-CTVFj-yc.js";import"./activeStyles-C3Ys_DtN.js";import"./Symbols-qf58aiGA.js";import"./symbol-C7834vGa.js";import"./ErrorBarContext-DFd1DZv5.js";import"./SetGraphicalItem-1aEDOQvH.js";import"./ActiveShapeUtils-BUHVyGDh.js";import"./useEffectiveDataKey-Dfbbjg3P.js";import"./CartesianAxis-DARtbG8i.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

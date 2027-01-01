import{R as t}from"./iframe-CAXHLAnR.js";import{D as p}from"./RechartsWrapper-C9WTjUsq.js";import{R as a}from"./zIndexSlice-MJi458UF.js";import{C as n}from"./ComposedChart-DZ1vbe9C.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-CUhVYrXG.js";import{X as d}from"./XAxis-DzR4dUHn.js";import{Y as h}from"./YAxis-BOgN42CP.js";import{L as g}from"./Legend-WeM-jlTV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeeDkjTw.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DCSXtLVW.js";import"./redux-toolkit.esm-DhGvsB6V.js";import"./index-BavGT3tO.js";import"./index-CzklEebF.js";import"./viewport-Brz1_Wtm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DTB358v6.js";import"./index-Vwc1S0ww.js";import"./renderedTicksSlice-2x1vLsg8.js";import"./index-b9AlV5AV.js";import"./fillDefinitions-CdA5GSSD.js";import"./CartesianChart-BpPt5egd.js";import"./chartDataContext-CJQO9LKg.js";import"./CategoricalChart-CC0x8QhB.js";import"./once-Cymp7K-m.js";import"./Layer-C2pGoH1E.js";import"./Curve-B1Ncs7nQ.js";import"./types-IXvhTxbk.js";import"./step-CzS52J2q.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CeJPIjrG.js";import"./useAnimationId-CTKUVdI3.js";import"./dataEntryStyles-BFNkFS5z.js";import"./Label-OIR7H3cA.js";import"./Text-C2IaCBDk.js";import"./ZIndexLayer-DLGez4wj.js";import"./ActivePoints-CBeZPoQd.js";import"./Dot-CCO5tm9r.js";import"./Symbols-CUsC7u_O.js";import"./symbol-BbGE7LWY.js";import"./activeStyles-C_XZtyyM.js";import"./ErrorBarContext-DKoOGZ91.js";import"./SetGraphicalItem-D9UKuU_A.js";import"./useIsDotOffScreen-CcqQBvvO.js";import"./ActiveShapeUtils-BvV1ywGn.js";import"./useEffectiveDataKey-DYBicL4V.js";import"./CartesianAxis-DNQHELfX.js";import"./tags-1ets24TJ.js";import"./getTicks-Di59i6-O.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const lt={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},ut=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'useOffset',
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
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,ut as __namedExportsOrder,lt as default};

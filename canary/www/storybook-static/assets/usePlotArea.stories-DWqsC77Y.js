import{R as t}from"./iframe-B1rh26qW.js";import{z as a}from"./RechartsWrapper-C7_2bUi3.js";import{R as p}from"./zIndexSlice-mDaYgFlZ.js";import{C as n}from"./ComposedChart-DpymSh0L.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CWItODRm.js";import{X as l}from"./XAxis-DyUQVZRu.js";import{Y as h}from"./YAxis-CjnKEFA4.js";import{L as c}from"./Legend-DK4Q0Hrb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ddv0H6ka.js";import"./get-CjriyByo.js";import"./axisSelectors-DBxyQiC8.js";import"./redux-toolkit.esm-CStM7vcm.js";import"./index-BkLny695.js";import"./index-MACeGViL.js";import"./polarAxisSelectors-CNE2gBU_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ofJedHDY.js";import"./index-DlcTQlGm.js";import"./index-CwrkLW2j.js";import"./renderedTicksSlice-C5FwlGON.js";import"./index-lGbgSyl6.js";import"./fillDefinitions-CB6ODKpU.js";import"./CartesianChart-BoO7uN4R.js";import"./chartDataContext-B2Ghfr9a.js";import"./CategoricalChart-BoRiGxtj.js";import"./getRadiusAndStrokeWidthFromDot-BEdMPbom.js";import"./Layer-Cv8DtRp2.js";import"./Curve--ePLOkjK.js";import"./types-CAdpgzKq.js";import"./step-CJynUSv_.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-CWEXq3fG.js";import"./Label-fbl5B6nE.js";import"./Text-DCOL0BFE.js";import"./ZIndexLayer-BrFJwXPf.js";import"./ActivePoints-G8HUSxQX.js";import"./Dot-DoLapO-Q.js";import"./activeStyles-DKf40fOA.js";import"./useAnimationId-BR5hZ7pm.js";import"./Symbols-CJlmdDUA.js";import"./symbol-Pp9KhHFU.js";import"./ErrorBarContext-rb27wD4A.js";import"./SetGraphicalItem-DFewucHT.js";import"./ActiveShapeUtils-Cfi_X05V.js";import"./useEffectiveDataKey-CKAeLjpW.js";import"./CartesianAxis-BMOxvPm7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-CGWZxqQo.js";import"./uniqBy-B7G4NB7d.js";import"./iteratee-DNjZ1U1z.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

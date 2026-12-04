import{R as t}from"./iframe-CkghGc69.js";import{x as a}from"./RechartsWrapper-B9meaEX6.js";import{R as p}from"./zIndexSlice-CbuU-qtN.js";import{C as n}from"./ComposedChart-BpNB6-4z.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DAxTtn7B.js";import{X as l}from"./XAxis-DVA0XqZA.js";import{Y as h}from"./YAxis-BkQwoS-x.js";import{L as c}from"./Legend-ecUdu9S5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9r4YQbX.js";import"./get-cmkoey9f.js";import"./axisSelectors-DWeWAfIG.js";import"./redux-toolkit.esm-C2TX7JrN.js";import"./index-BS5Xodv3.js";import"./index-chSOPKdE.js";import"./polarAxisSelectors-HJwF7b7F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-xkk5Lrdr.js";import"./index-D4e2OEcr.js";import"./index-BrFZa8Gt.js";import"./renderedTicksSlice-BbCnJOAS.js";import"./index-C35dWWnb.js";import"./fillDefinitions-By2o57H2.js";import"./CartesianChart-D3RMcRfW.js";import"./chartDataContext-BmVWOha9.js";import"./CategoricalChart-CceF3EL8.js";import"./getRadiusAndStrokeWidthFromDot-yuAz7sfe.js";import"./Layer-DMCYltUk.js";import"./Curve-BZKHeqyZ.js";import"./types-xBZN9QZD.js";import"./step-CSly14CZ.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DhioDyT1.js";import"./dataEntryStyles-BLluqAzB.js";import"./Label-o4i-pj7T.js";import"./Text-lNoWGpxU.js";import"./ZIndexLayer-BpVl2K-N.js";import"./ActivePoints-BbNeVTrq.js";import"./Dot-CRgOP1As.js";import"./activeStyles-HdsBGSDH.js";import"./useAnimationId-Bt908mbB.js";import"./Symbols-CcQd6Cs7.js";import"./symbol-DshqbUzo.js";import"./ErrorBarContext-DIKRDG8X.js";import"./SetGraphicalItem-BJoVdSIx.js";import"./ActiveShapeUtils-DPeph3oA.js";import"./useEffectiveDataKey-D-5e-IPA.js";import"./CartesianAxis-DByG4XpA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DBbDQq5n.js";import"./uniqBy-C-7OTFZw.js";import"./iteratee-BsVDQrDs.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

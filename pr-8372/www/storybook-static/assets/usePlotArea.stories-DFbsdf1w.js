import{R as t}from"./iframe-EWH5tshr.js";import{z as a}from"./RechartsWrapper-sSwAU7VX.js";import{R as p}from"./zIndexSlice-C3ThPeXk.js";import{C as n}from"./ComposedChart-BsAvRHbh.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-B9j51-UK.js";import{X as l}from"./XAxis-BtVqpkkr.js";import{Y as h}from"./YAxis-D4yE4xYH.js";import{L as c}from"./Legend-cwy1D6DU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DmIMyfPx.js";import"./get-cmkoey9f.js";import"./axisSelectors-D1V0zpbG.js";import"./redux-toolkit.esm-BumURjDS.js";import"./index-CcQLDyIr.js";import"./index-DM2dexhH.js";import"./polarAxisSelectors-B6BZTlYm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7-XvlrJG.js";import"./index-Ce8fsTWO.js";import"./index-Ckn__etI.js";import"./renderedTicksSlice-un00eF7I.js";import"./index-BuNSL7Yk.js";import"./fillDefinitions-nGwKOL60.js";import"./CartesianChart-PqvMzzvx.js";import"./chartDataContext-DzGyUvMm.js";import"./CategoricalChart-Cq5-ArI0.js";import"./getRadiusAndStrokeWidthFromDot-_qvB4qOK.js";import"./Layer-BcvZMeG6.js";import"./Curve-CyhSgaUK.js";import"./types-LLdztN5M.js";import"./step-C0DzP1xS.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CihaVp1D.js";import"./dataEntryStyles-B5VQMlc3.js";import"./Label-WpjJqoZE.js";import"./Text-CI91-7--.js";import"./ZIndexLayer-WSJOtZ9l.js";import"./ActivePoints-BPX6hGKs.js";import"./Dot-B98Mc0N4.js";import"./activeStyles-DXqtIioo.js";import"./useAnimationId-peK3Or-f.js";import"./Symbols-Chs7ZlYW.js";import"./symbol-C_VWtPQb.js";import"./ErrorBarContext-DR6vKcIh.js";import"./SetGraphicalItem-BBVnV8SD.js";import"./ActiveShapeUtils-9tYo9Qqo.js";import"./useEffectiveDataKey-CypLMPTS.js";import"./CartesianAxis-CiHQXf6A.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-MWX6JYY5.js";import"./uniqBy-B84I1JJZ.js";import"./iteratee-CDOO3yMm.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

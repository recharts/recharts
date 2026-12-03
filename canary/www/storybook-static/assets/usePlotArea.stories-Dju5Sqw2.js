import{R as t}from"./iframe-B_NmAODX.js";import{x as a}from"./RechartsWrapper-BEpoXhiC.js";import{R as p}from"./zIndexSlice-ClRJZ3Mt.js";import{C as n}from"./ComposedChart-BXsAgxBb.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DD7O_9Bn.js";import{X as l}from"./XAxis-CcXOGxhd.js";import{Y as h}from"./YAxis-Co9zJmRx.js";import{L as c}from"./Legend--RFWkBB7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk4uZvN4.js";import"./get-cmkoey9f.js";import"./axisSelectors-SV2IKpms.js";import"./redux-toolkit.esm-BBBcIDzG.js";import"./index-B-Gs1CZ-.js";import"./index-CPJTj4mT.js";import"./polarAxisSelectors-ChBMfYOY.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-73QvUf73.js";import"./index-D-3roin6.js";import"./index-DENQp1kg.js";import"./renderedTicksSlice-DNNdiXWj.js";import"./index-yaJk9E-N.js";import"./fillDefinitions-w-Y0wSDQ.js";import"./CartesianChart-BPbP_yBa.js";import"./chartDataContext-D2D7aX4n.js";import"./CategoricalChart-BuV-yIqY.js";import"./getRadiusAndStrokeWidthFromDot-DZQ0qFJq.js";import"./Layer-BEMo-E78.js";import"./Curve-Dpa6MVyB.js";import"./types--ZMhxn0l.js";import"./step-8LPK0Qfu.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CkhF_NyA.js";import"./dataEntryStyles-CiwmXCqG.js";import"./Label-BJsND3OJ.js";import"./Text-1l6lXAfF.js";import"./ZIndexLayer-BQu19ELK.js";import"./ActivePoints-DTsJYmMu.js";import"./Dot-CUiZViY2.js";import"./activeStyles-BWi4cPw7.js";import"./useAnimationId-Dd8zO8vN.js";import"./Symbols-DlHKEV7_.js";import"./symbol-GjD_mDXz.js";import"./ErrorBarContext-BF79HnbU.js";import"./SetGraphicalItem-BIfHOcTv.js";import"./ActiveShapeUtils-B8KYFem6.js";import"./useEffectiveDataKey-CrzFZ-dC.js";import"./CartesianAxis-Bw61PZO-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DgrJzGjY.js";import"./uniqBy-B8PxYBKO.js";import"./iteratee-zyndTKxM.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

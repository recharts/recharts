import{R as t}from"./iframe-DKMGBKFl.js";import{x as a}from"./RechartsWrapper-BTrG7XLY.js";import{R as p}from"./zIndexSlice-BlsZgMjd.js";import{C as n}from"./ComposedChart-OSPEAB8l.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BMeLjNi_.js";import{X as l}from"./XAxis-CbnGG0uC.js";import{Y as h}from"./YAxis-BMnDLHpm.js";import{L as c}from"./Legend-Ipcf1Xes.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-7WGD5vlO.js";import"./get-cmkoey9f.js";import"./axisSelectors-DgrAEGTT.js";import"./redux-toolkit.esm-vVkjFjVU.js";import"./index-ClYYZqn9.js";import"./index-Bl8xjZrp.js";import"./polarAxisSelectors-CpJD2XBZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6HtGRqq.js";import"./index-DQUAPoms.js";import"./index-B9D8XdW9.js";import"./renderedTicksSlice-BQmA5qmF.js";import"./index-Cb6FffXQ.js";import"./fillDefinitions-CbZK-S98.js";import"./CartesianChart-CXzFcM0C.js";import"./chartDataContext-Bc53rWs8.js";import"./CategoricalChart-Bvwv-0Kj.js";import"./getRadiusAndStrokeWidthFromDot-1E6ty559.js";import"./Layer-D1WZwaEv.js";import"./Curve-BajXNJDX.js";import"./types-Ctzc-WQt.js";import"./step--6J_-lLj.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CuOdJ8ww.js";import"./dataEntryStyles-WNo3rvZC.js";import"./Label-DUyF6m7m.js";import"./Text-PGrFxuVK.js";import"./ZIndexLayer-Baet8OZ8.js";import"./ActivePoints-Cscslpkf.js";import"./Dot-D9OiJPXY.js";import"./activeStyles-ChlP-lQM.js";import"./useAnimationId-1o6HbQyU.js";import"./Symbols-Ds2djPhs.js";import"./symbol-CIQ-2CpU.js";import"./ErrorBarContext-DuvEDzOG.js";import"./SetGraphicalItem-D9WLFsyE.js";import"./ActiveShapeUtils-DTY9OunA.js";import"./useEffectiveDataKey-CkEaZ-Lo.js";import"./CartesianAxis-hIIWFBkG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-Dgh0DjIb.js";import"./uniqBy-D3mWUX17.js";import"./iteratee-BV3NV5cQ.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

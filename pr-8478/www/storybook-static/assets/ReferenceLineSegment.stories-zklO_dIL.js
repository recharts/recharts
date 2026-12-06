import{R as e}from"./iframe-DKMGBKFl.js";import{R as i}from"./zIndexSlice-BlsZgMjd.js";import{C as n}from"./ComposedChart-OSPEAB8l.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-uRlIBFFC.js";import{X as s}from"./XAxis-CbnGG0uC.js";import{Y as c}from"./YAxis-BMnDLHpm.js";import{L as d}from"./Line-BMeLjNi_.js";import{R as g}from"./ReferenceLine-DX43EiYQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-7WGD5vlO.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-vVkjFjVU.js";import"./index-ClYYZqn9.js";import"./index-Bl8xjZrp.js";import"./RechartsWrapper-BTrG7XLY.js";import"./axisSelectors-DgrAEGTT.js";import"./polarAxisSelectors-CpJD2XBZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6HtGRqq.js";import"./index-DQUAPoms.js";import"./index-B9D8XdW9.js";import"./renderedTicksSlice-BQmA5qmF.js";import"./index-Cb6FffXQ.js";import"./fillDefinitions-CbZK-S98.js";import"./CartesianChart-CXzFcM0C.js";import"./chartDataContext-Bc53rWs8.js";import"./CategoricalChart-Bvwv-0Kj.js";import"./CartesianAxis-hIIWFBkG.js";import"./Layer-D1WZwaEv.js";import"./Text-PGrFxuVK.js";import"./ZIndexLayer-Baet8OZ8.js";import"./Label-DUyF6m7m.js";import"./types-Ctzc-WQt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-1E6ty559.js";import"./Curve-BajXNJDX.js";import"./step--6J_-lLj.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CuOdJ8ww.js";import"./dataEntryStyles-WNo3rvZC.js";import"./ActivePoints-Cscslpkf.js";import"./Dot-D9OiJPXY.js";import"./activeStyles-ChlP-lQM.js";import"./useAnimationId-1o6HbQyU.js";import"./Symbols-Ds2djPhs.js";import"./symbol-CIQ-2CpU.js";import"./ErrorBarContext-DuvEDzOG.js";import"./SetGraphicalItem-D9WLFsyE.js";import"./ActiveShapeUtils-DTY9OunA.js";import"./useEffectiveDataKey-CkEaZ-Lo.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};

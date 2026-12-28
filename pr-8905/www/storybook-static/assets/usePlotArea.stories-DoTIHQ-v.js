import{R as t}from"./iframe-B1LV-w8m.js";import{E as a}from"./RechartsWrapper-MU3OELFR.js";import{R as p}from"./zIndexSlice-B0OGSED5.js";import{C as n}from"./ComposedChart-CwPtuBGE.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-B5Nmqrn5.js";import{X as l}from"./XAxis-CqEQQz8u.js";import{Y as h}from"./YAxis-ihEpXTQA.js";import{L as c}from"./Legend-CKam1EkQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-O1k858VD.js";import"./get-DkFe6FfX.js";import"./axisSelectors-ckwnIhlc.js";import"./redux-toolkit.esm-Dyp2h4E9.js";import"./index-B1bO65t-.js";import"./index-XJMeoYGw.js";import"./viewport-BqXyO_Og.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bj-WiXNO.js";import"./index-CSwkdj7o.js";import"./renderedTicksSlice-DAkR2L8m.js";import"./index-Dva1maGe.js";import"./fillDefinitions-CgXazH7Q.js";import"./CartesianChart-QesYBiFH.js";import"./chartDataContext-B6sCqTpq.js";import"./CategoricalChart-B8grTnwz.js";import"./once-Cymp7K-m.js";import"./Layer-B-k_7z2h.js";import"./Curve-D27YM33D.js";import"./types-DTyln5u5.js";import"./step-BltuS9Ny.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CLdVDVb2.js";import"./useAnimationId-RMq_t0rB.js";import"./dataEntryStyles-CrEFguW3.js";import"./Label-d0XuY6xD.js";import"./Text-DodJ1nAo.js";import"./ZIndexLayer-BUDMFh6x.js";import"./ActivePoints-CyrX8Dr0.js";import"./Dot-DzCAGCMC.js";import"./Symbols-B-VRZJdm.js";import"./symbol--sxFiwWu.js";import"./activeStyles-BpemluXj.js";import"./ErrorBarContext-DUnkHygN.js";import"./SetGraphicalItem-B-S5dX3Q.js";import"./useIsDotOffScreen-D8KtWm5R.js";import"./ActiveShapeUtils-DRUkJBKY.js";import"./useEffectiveDataKey-DKeyEawm.js";import"./CartesianAxis-FyLOsSu-.js";import"./tags-1ets24TJ.js";import"./getTicks-DC-myTE2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

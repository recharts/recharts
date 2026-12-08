import{R as t}from"./iframe-C6c2jB4L.js";import{x as a}from"./RechartsWrapper-Dm2VbmvO.js";import{R as p}from"./zIndexSlice-Drbx3gdw.js";import{C as n}from"./ComposedChart-B6sj2API.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Dpv2sP-6.js";import{X as l}from"./XAxis-BV5skYy-.js";import{Y as h}from"./YAxis-U_qp_yDM.js";import{L as c}from"./Legend-DuPRih2G.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCJT5tWV.js";import"./get-DleaNqK5.js";import"./axisSelectors-CLHnrIg0.js";import"./redux-toolkit.esm-B3JShQKA.js";import"./index-BuVqOJyZ.js";import"./index-BtI3Y_pd.js";import"./polarAxisSelectors-Cvkhr-wI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C5bCkZjo.js";import"./index-B_K7h5Kd.js";import"./renderedTicksSlice-CnqHBqft.js";import"./index-C_JL4zJl.js";import"./fillDefinitions-BxT4sisq.js";import"./CartesianChart-DiZB4bf9.js";import"./chartDataContext-BmiG-PGw.js";import"./CategoricalChart-ksm0bf4F.js";import"./getRadiusAndStrokeWidthFromDot-C5TaQXZi.js";import"./Layer-CvvpFbTz.js";import"./Curve-DxVaUYo0.js";import"./types-CHsuTjVX.js";import"./step-wcU5vJvd.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-QrclTCEk.js";import"./useAnimationId-De3l1H8l.js";import"./dataEntryStyles-DdYHwsXU.js";import"./Label-DOo6hl5R.js";import"./Text-BLN3vRfk.js";import"./ZIndexLayer-Bnuxg1fH.js";import"./ActivePoints-Db8dxwWk.js";import"./Dot-DWs2hkRh.js";import"./activeStyles-BaZfMbLL.js";import"./Symbols-d4YsiNiM.js";import"./symbol-BxX0emZa.js";import"./ErrorBarContext-CJvT4p0C.js";import"./SetGraphicalItem-CC1HnwJq.js";import"./ActiveShapeUtils-ZUFfzXWw.js";import"./useEffectiveDataKey-L4bOWji7.js";import"./CartesianAxis-DBHkuRjx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

import{R as t}from"./iframe-DzPZ0FfH.js";import{y as p}from"./RechartsWrapper-DISlF7Dj.js";import{R as a}from"./zIndexSlice-y71PyA93.js";import{C as n}from"./ComposedChart-CZrbxrhW.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-DugSrOsV.js";import{X as d}from"./XAxis-Fh76v5Yl.js";import{Y as h}from"./YAxis-D2fvh741.js";import{L as g}from"./Legend-BCUT16sk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CU-uB7Z5.js";import"./get-CjriyByo.js";import"./axisSelectors-D3Javp5g.js";import"./redux-toolkit.esm-CmHkCNZo.js";import"./index-Zjet9nMv.js";import"./index-ueonxx1w.js";import"./polarAxisSelectors-CAvCzVIi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-HYiZZqQK.js";import"./index-D_bIRi4V.js";import"./index-Abt5A60S.js";import"./renderedTicksSlice-BochDbwL.js";import"./index-CnYbsF_J.js";import"./fillDefinitions-Dqt-HNW0.js";import"./CartesianChart-B_Oz1HDI.js";import"./chartDataContext-29BjZ4TI.js";import"./CategoricalChart-CZrUa7hv.js";import"./getRadiusAndStrokeWidthFromDot-C55DziiQ.js";import"./Layer-nnrhAlpK.js";import"./Curve-NqaXbIgl.js";import"./types-QTRzJTNY.js";import"./step-DETyHIiQ.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-yMbU47LJ.js";import"./Label-CkxLPWar.js";import"./Text-XHQKe1An.js";import"./ZIndexLayer-ozcjTC9C.js";import"./ActivePoints-Bv_91ktJ.js";import"./Dot-Bfeh412-.js";import"./activeStyles-Bw0H7d_W.js";import"./useAnimationId-xVFql-N1.js";import"./Symbols-BOMUjTy2.js";import"./symbol-UYu1Oa96.js";import"./ErrorBarContext-y78vaZQq.js";import"./SetGraphicalItem-BikAcYk1.js";import"./ActiveShapeUtils-DNspZjle.js";import"./useEffectiveDataKey-1Zq-SoS2.js";import"./CartesianAxis-BeSbWq_G.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-OphDZX2V.js";import"./uniqBy-Cvzqoh8J.js";import"./iteratee-Da0aATax.js";import"./isArguments-yB-y1yaH.js";const ct={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},lt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,lt as __namedExportsOrder,ct as default};

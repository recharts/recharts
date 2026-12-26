import{R as t}from"./iframe-DsvcyyBw.js";import{A as p}from"./RechartsWrapper-BVN4_jmV.js";import{R as a}from"./zIndexSlice-FpOkUw68.js";import{C as n}from"./ComposedChart-DLPGHUk-.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-VxSwTIoq.js";import{X as d}from"./XAxis-D72ftAYx.js";import{Y as h}from"./YAxis-B70uaqvx.js";import{L as g}from"./Legend-UltCrHOp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BB_-JZAN.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Ce8g5UNv.js";import"./redux-toolkit.esm-DeLXUz1m.js";import"./index-Bca37Qjp.js";import"./index-BfAyiPRM.js";import"./polarAxisSelectors-Buuio_Wa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dq7xLa7x.js";import"./index-8Lg4Csmy.js";import"./renderedTicksSlice-SqFkiZZ2.js";import"./index-DiY2t7rz.js";import"./fillDefinitions-9H15nn4R.js";import"./CartesianChart-C2GOsq9K.js";import"./chartDataContext-B5DOBG47.js";import"./CategoricalChart-AgpfXADb.js";import"./once-Cymp7K-m.js";import"./Layer-1Mg9jwii.js";import"./Curve-DcmMtHPt.js";import"./types-CtVTsEBO.js";import"./step-BgXAaQbc.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Buca8aZr.js";import"./useAnimationId-OtjbZFe5.js";import"./dataEntryStyles-Mnv1HKIz.js";import"./Label-QaGkZbQG.js";import"./Text-BEiYntMs.js";import"./ZIndexLayer-vTWdvZTG.js";import"./ActivePoints-VO6FXViJ.js";import"./Dot-Ca6tpUyQ.js";import"./Symbols-rmiUvc2i.js";import"./symbol-Cvy-gBw5.js";import"./activeStyles-BLWZL_4Y.js";import"./ErrorBarContext-BzBEfJQH.js";import"./SetGraphicalItem-CoxLjr_P.js";import"./useIsDotOffScreen-Cq79YPwI.js";import"./ActiveShapeUtils-xrTydOH7.js";import"./useEffectiveDataKey-ByakoVs4.js";import"./CartesianAxis-BX30EqYD.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},lt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

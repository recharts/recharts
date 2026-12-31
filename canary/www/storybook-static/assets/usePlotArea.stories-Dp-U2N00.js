import{R as t}from"./iframe-BfRGPKLQ.js";import{E as a}from"./RechartsWrapper-BqMTOqeH.js";import{R as p}from"./zIndexSlice-Bu-NM4GC.js";import{C as n}from"./ComposedChart-RDb-Hb1F.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-PQSy_jin.js";import{X as l}from"./XAxis-TuDhkEOP.js";import{Y as h}from"./YAxis-C7vXWeFp.js";import{L as c}from"./Legend-DlgxLZmQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C_Lgy1ay.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bsx-xvtO.js";import"./redux-toolkit.esm-CEzmXQei.js";import"./index-CFllRAwO.js";import"./index-B9s4mQUi.js";import"./viewport-2fOOKqPt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DSQj_q8-.js";import"./index-DlYgn_1-.js";import"./renderedTicksSlice-CNB3-SbT.js";import"./index-CWVZVKct.js";import"./fillDefinitions-Bmb-EJ1V.js";import"./CartesianChart-CjUVrEYX.js";import"./chartDataContext-CBqoVFju.js";import"./CategoricalChart-DQONQlFO.js";import"./once-Cymp7K-m.js";import"./Layer-Bz2xmqrs.js";import"./Curve-Cn5AZNM2.js";import"./types-DyXSNauQ.js";import"./step-CNfiRDhP.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BRqCAX8H.js";import"./useAnimationId-CtIpsBFP.js";import"./dataEntryStyles-DQgJ28as.js";import"./Label-C8AXV86s.js";import"./Text-BHdSde-d.js";import"./ZIndexLayer-CRyqotxg.js";import"./ActivePoints-ETSTJXvS.js";import"./Dot-B0VqCr6n.js";import"./Symbols-7X4rGx3n.js";import"./symbol-Ryv2FHI8.js";import"./activeStyles-BihZL2yT.js";import"./ErrorBarContext-thBd6akJ.js";import"./SetGraphicalItem-kgAWV5vp.js";import"./useIsDotOffScreen-DhF9gnq8.js";import"./ActiveShapeUtils-D08k6JDk.js";import"./useEffectiveDataKey-B4YVjAgl.js";import"./CartesianAxis-AdejfTf9.js";import"./tags-1ets24TJ.js";import"./getTicks-BwWk7RBL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

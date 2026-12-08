import{R as t}from"./iframe-CN1AN5LN.js";import{x as a}from"./RechartsWrapper-caiRhx8t.js";import{R as p}from"./zIndexSlice-u05u7zAi.js";import{C as n}from"./ComposedChart-QYUkvKVr.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CzEz9jru.js";import{X as l}from"./XAxis-Dzr83kff.js";import{Y as h}from"./YAxis-vCX8Ovof.js";import{L as c}from"./Legend-D2betWSw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch6fsWyB.js";import"./get-cmkoey9f.js";import"./axisSelectors-DFZHyQN7.js";import"./redux-toolkit.esm-_krlryYS.js";import"./index-BFxi70_K.js";import"./index-ChjBmVAs.js";import"./polarAxisSelectors-COjKdOB9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bz2NuVzq.js";import"./index-Bsl33Ncu.js";import"./index-Bj72rJ_c.js";import"./renderedTicksSlice-DMvQ_UGh.js";import"./index-P2TJPk7Q.js";import"./fillDefinitions-DFshyZ7S.js";import"./CartesianChart-BObbz6e9.js";import"./chartDataContext-CpduDtRM.js";import"./CategoricalChart-DC0axVxv.js";import"./getRadiusAndStrokeWidthFromDot-BdizvSjK.js";import"./Layer-1pa3JOrD.js";import"./Curve-Bh5SvVJ_.js";import"./types-BfiIc7IO.js";import"./step-i3WELPvP.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-lyJfk_DZ.js";import"./dataEntryStyles-B8XGJmY0.js";import"./Label-CC56Cfht.js";import"./Text-Cd0WE1dY.js";import"./ZIndexLayer-XpVD8vUr.js";import"./ActivePoints-wgwxYNpa.js";import"./Dot-LQhQZO0W.js";import"./activeStyles-BEuBhzNv.js";import"./useAnimationId-DxH4j14V.js";import"./Symbols-ej7CR3Yu.js";import"./symbol-Cd5H_P5H.js";import"./ErrorBarContext-F95h76mJ.js";import"./SetGraphicalItem-DGfsJQNT.js";import"./ActiveShapeUtils-B6RjXd91.js";import"./useEffectiveDataKey-BFlRa3ST.js";import"./CartesianAxis-BQzs2wYB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-BUFiq9-u.js";import"./uniqBy-BBVJFqFT.js";import"./iteratee-Oyo2IXsm.js";import"./isArguments-CNxgmk--.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};

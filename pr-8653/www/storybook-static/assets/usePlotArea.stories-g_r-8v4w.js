import{R as t}from"./iframe-CmdtfSxF.js";import{x as a}from"./RechartsWrapper-uIybAb9_.js";import{R as p}from"./zIndexSlice-B7nHmp7F.js";import{C as n}from"./ComposedChart-CUhOkXfk.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-8fhWar3-.js";import{X as l}from"./XAxis-CrexkxJF.js";import{Y as h}from"./YAxis-CDmAXNsM.js";import{L as c}from"./Legend-DdwfPhi5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVLJ7KW.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BGnrHXj8.js";import"./redux-toolkit.esm-BMxSG3Ts.js";import"./index-BTuufi2k.js";import"./index-CjZI12ez.js";import"./polarAxisSelectors-BizYIE1U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-QAii66GR.js";import"./index-yLyu8Mwj.js";import"./renderedTicksSlice-et7gj3Ru.js";import"./index-iXW-eopO.js";import"./fillDefinitions-DLm6Myd-.js";import"./CartesianChart-BkCZBlbt.js";import"./chartDataContext-BB7Y6Hc5.js";import"./CategoricalChart-BGgzeeeF.js";import"./useIsDotOffScreen-DvenGfEQ.js";import"./dataEntryStyles-BNB4xCN7.js";import"./Label-C46cvg88.js";import"./Text-BSHjffKa.js";import"./ZIndexLayer-D3G_kSRO.js";import"./Layer-hm_j8yyZ.js";import"./Curve-I5BLWehe.js";import"./types-DcX7e7d_.js";import"./step-DRAzM98N.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BIcXngWo.js";import"./ActivePoints-CFs7WLyc.js";import"./Dot-AT3lv_mL.js";import"./Symbols-D_6myWQq.js";import"./symbol-DeNbmQ_x.js";import"./activeStyles-BBG0u_JV.js";import"./ErrorBarContext-CCR3CXjG.js";import"./SetGraphicalItem-Mvv1sWG6.js";import"./ActiveShapeUtils-BJAdjzYj.js";import"./useEffectiveDataKey-BjnRQnnF.js";import"./CartesianAxis-D1ffiz9_.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

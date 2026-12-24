import{R as t}from"./iframe-CZw24FHI.js";import{x as a}from"./RechartsWrapper-BrsU9Twb.js";import{R as p}from"./zIndexSlice-XrH-dXno.js";import{C as n}from"./ComposedChart-CH9gJTCa.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DIsVEjoP.js";import{X as l}from"./XAxis-6qoDNZOt.js";import{Y as h}from"./YAxis-Bdm2MZFd.js";import{L as c}from"./Legend-BKdy1Wwq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBaByzMn.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CvXWEn0M.js";import"./redux-toolkit.esm-BfB1iGZR.js";import"./index-Ue7oBKAk.js";import"./index-B-NX6mDl.js";import"./polarAxisSelectors-Cj_VvEw-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BmjiEoSP.js";import"./index-C7YNfX2A.js";import"./renderedTicksSlice-BH6NXx1k.js";import"./index-BsfRgsS_.js";import"./fillDefinitions-BOli4YNQ.js";import"./CartesianChart-DQdrpOiH.js";import"./chartDataContext-BntEDVTD.js";import"./CategoricalChart-r7zqt1rl.js";import"./useIsDotOffScreen-oBzG51YN.js";import"./dataEntryStyles-Cm9mnguI.js";import"./Label-DkgoR_VZ.js";import"./Text-C7yl8wxw.js";import"./ZIndexLayer-DdXFDX3M.js";import"./Layer-YJyryjEz.js";import"./Curve-CJsqYt4S.js";import"./types-QLboTdYP.js";import"./step-B11s0tAj.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dne7x5-N.js";import"./ActivePoints-D8sjUfJS.js";import"./Dot-BFcuYJTL.js";import"./Symbols-C4EGKqpQ.js";import"./symbol-kB3GLO4y.js";import"./activeStyles-VtPW1Sgf.js";import"./ErrorBarContext-CPUMO87I.js";import"./SetGraphicalItem-Ca5nEhTB.js";import"./ActiveShapeUtils-CPSFQnvL.js";import"./useEffectiveDataKey-C2bRTWZY.js";import"./CartesianAxis-itjzTfDX.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

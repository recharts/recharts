import{R as t}from"./iframe-CzmI0hLl.js";import{x as a}from"./RechartsWrapper-0n_o8D1v.js";import{R as p}from"./zIndexSlice-COq5pk6f.js";import{C as n}from"./ComposedChart-BdNbfjvQ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BsXgGufU.js";import{X as l}from"./XAxis-MSkpW47S.js";import{Y as h}from"./YAxis-D7GSPUuq.js";import{L as c}from"./Legend-CIRHe7g3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaC_RIul.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DA_aVUGn.js";import"./redux-toolkit.esm-Dnk-fqd6.js";import"./index-B-QVIPsH.js";import"./index-CV_Cz3tU.js";import"./polarAxisSelectors-BWnwIHC4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CQXSC00-.js";import"./index-DBJSZKM-.js";import"./renderedTicksSlice-CHnEVdcs.js";import"./index-Dj21xzkz.js";import"./fillDefinitions-BJxX2P5e.js";import"./CartesianChart-DHHiTk_R.js";import"./chartDataContext-BrdFErJC.js";import"./CategoricalChart-DjvtaV_d.js";import"./useIsDotOffScreen-CySylA-N.js";import"./dataEntryStyles-CvVwwJEj.js";import"./Label-B0JbmJru.js";import"./Text-BrJK9Aje.js";import"./ZIndexLayer-e8a_sAuO.js";import"./Layer-CxIEpyy9.js";import"./Curve-Ax-wbDja.js";import"./types-yhQaf32_.js";import"./step-CAXZpKKJ.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D4wn6DqC.js";import"./ActivePoints-Dn9TCc-q.js";import"./Dot-BTV5YnyI.js";import"./Symbols-B_G0pLlY.js";import"./symbol-DSfAHxrw.js";import"./activeStyles-CPMEiR1t.js";import"./ErrorBarContext-1TMR3c6G.js";import"./SetGraphicalItem-DOy-i4yY.js";import"./ActiveShapeUtils-DHd361Qc.js";import"./useEffectiveDataKey-DuAQYPTp.js";import"./CartesianAxis-Cx7BlOcp.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

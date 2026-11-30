import{R as t}from"./iframe-CyvoaI2f.js";import{z as a}from"./RechartsWrapper-Ivm-EEpG.js";import{R as p}from"./zIndexSlice-CGdKvN4K.js";import{C as n}from"./ComposedChart-Bwf12E9s.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Zkx-cl-1.js";import{X as l}from"./XAxis-O1fRNMI6.js";import{Y as h}from"./YAxis-vhqD3-qA.js";import{L as c}from"./Legend-lRO9KLaH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3P8KgWf.js";import"./get-CjriyByo.js";import"./axisSelectors-BEIGaEfo.js";import"./redux-toolkit.esm-BqO2-zUB.js";import"./index-DbPkahKc.js";import"./index-CEkrjN3B.js";import"./polarAxisSelectors-BngJLi7e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnODAJH8.js";import"./index-DkLM7zWQ.js";import"./index-CQdWwqEM.js";import"./renderedTicksSlice-DBzrDIdk.js";import"./index-BH-KSbeg.js";import"./fillDefinitions-2Zv1ZAWC.js";import"./CartesianChart-Blj9tGXq.js";import"./chartDataContext-DFHOgXkE.js";import"./CategoricalChart-C9EtXMgw.js";import"./getRadiusAndStrokeWidthFromDot-COXdcGAE.js";import"./Layer-CYobZGeM.js";import"./Curve-DMVxi_K9.js";import"./types-BBMl7UTi.js";import"./step-9SMXsRB3.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-BFDD8TpH.js";import"./Label-CkoehWAX.js";import"./Text-C43DqgnQ.js";import"./ZIndexLayer-C9S8FOQB.js";import"./ActivePoints-Bm7v5H0r.js";import"./Dot-MpT8XidL.js";import"./activeStyles-zCSCKdVv.js";import"./useAnimationId-B-7ZAcIp.js";import"./Symbols-DkFMCqQM.js";import"./symbol-DiVMVHG8.js";import"./ErrorBarContext-DbtUG1lq.js";import"./SetGraphicalItem-gL808_3Y.js";import"./ActiveShapeUtils-BJVSDH9z.js";import"./useEffectiveDataKey-RWOyBAqL.js";import"./CartesianAxis-_1UlOf_k.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-BLwZu9Pi.js";import"./uniqBy-CXaoZRw4.js";import"./iteratee-CFhSzKlO.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

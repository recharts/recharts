import{R as t}from"./iframe-CqPV2Tyq.js";import{x as a}from"./RechartsWrapper-CNyzlz3h.js";import{R as p}from"./zIndexSlice-O3QGWWMf.js";import{C as n}from"./ComposedChart-DFeg3wlT.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BbVv__wh.js";import{X as l}from"./XAxis-B9cMhATV.js";import{Y as h}from"./YAxis-DfVeoy15.js";import{L as c}from"./Legend-BbNET9bX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gjMdEily.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Jhv_XqmM.js";import"./redux-toolkit.esm-B3z6cWeT.js";import"./index-D_Q2XeCQ.js";import"./index-DE-ZQC7t.js";import"./polarAxisSelectors-DxKhyATF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XB-vK-oZ.js";import"./index-CcF9kbm7.js";import"./renderedTicksSlice-ttIgFtmj.js";import"./index-CzyPUHf3.js";import"./fillDefinitions-DFHzZppa.js";import"./CartesianChart-DatPIPDQ.js";import"./chartDataContext-B_9Ff40A.js";import"./CategoricalChart-BJU9YpiL.js";import"./getRadiusAndStrokeWidthFromDot-So0Cn4JI.js";import"./Layer-UDvDtKpB.js";import"./Curve-2UyjlI20.js";import"./types-D8BYeHTA.js";import"./step-DbeOjWgv.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C4slUqJ8.js";import"./dataEntryStyles-CoNjy46n.js";import"./Label-DKrW96wM.js";import"./Text-CCs1SfUo.js";import"./ZIndexLayer-Dmmu16FV.js";import"./ActivePoints-B9FjL39k.js";import"./Dot-DtppiAxU.js";import"./activeStyles-CbvyKV33.js";import"./Symbols-LIK1cFrB.js";import"./symbol-IKFsiG9o.js";import"./ErrorBarContext-DdwFP5Ye.js";import"./SetGraphicalItem-AEzuk5Ff.js";import"./ActiveShapeUtils-BviyHGCr.js";import"./useEffectiveDataKey-D4BpfoUQ.js";import"./CartesianAxis-BDYL--XL.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

import{R as t}from"./iframe-DKfWmdvi.js";import{x as a}from"./RechartsWrapper-oqs0oavw.js";import{R as p}from"./zIndexSlice-CUnOPIRJ.js";import{C as n}from"./ComposedChart-DUa7ZDmI.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CI4dgESP.js";import{X as l}from"./XAxis-BvkJAfc3.js";import{Y as h}from"./YAxis-CjiGBGGD.js";import{L as c}from"./Legend-BLXMrb4p.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CFn7k3XP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C4CzJMJd.js";import"./redux-toolkit.esm-C5UdRQZV.js";import"./index-ZcXpjde9.js";import"./index-I412K3th.js";import"./polarAxisSelectors-Da2PlsFL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CE7KIYsb.js";import"./index-C63ad0el.js";import"./renderedTicksSlice-mH_Zw1GV.js";import"./index-rCATuMua.js";import"./fillDefinitions-CsyY_oWS.js";import"./CartesianChart-J913Km0a.js";import"./chartDataContext-BhQBiokU.js";import"./CategoricalChart-tBHSxtRi.js";import"./getMaxDotSize-CR1lofSn.js";import"./dataEntryStyles-CR5HIZll.js";import"./Label-D1XJ3xSM.js";import"./Text-BwZhCItz.js";import"./ZIndexLayer-MTGwGPCS.js";import"./Layer-C6bs_452.js";import"./Curve-DqzSm646.js";import"./types-Cgzs9cHB.js";import"./step-CQp5LIta.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B6Q34_4G.js";import"./ActivePoints-B86yFLkm.js";import"./Dot-BS0eHM4I.js";import"./Symbols-C1S2L5Mr.js";import"./symbol-tV7NdfiL.js";import"./activeStyles-DW24g7M-.js";import"./ErrorBarContext-1Qh_3AfZ.js";import"./SetGraphicalItem-BQ-reODA.js";import"./ActiveShapeUtils-BU1RAlvM.js";import"./useEffectiveDataKey-CCQv9qAq.js";import"./CartesianAxis-DtKFrelA.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

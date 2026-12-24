import{R as t}from"./iframe-BHU9HpEU.js";import{z as a}from"./RechartsWrapper-ChnVUSjw.js";import{R as p}from"./zIndexSlice-83DMiCtJ.js";import{C as n}from"./ComposedChart-D722kByB.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CmnuSgi9.js";import{X as l}from"./XAxis-D7D4QOeK.js";import{Y as h}from"./YAxis-DAeo0rAn.js";import{L as c}from"./Legend-jZtxEhWo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqEqTYQF.js";import"./get-DkFe6FfX.js";import"./axisSelectors-UhIs8iZv.js";import"./redux-toolkit.esm-SxS6fDmV.js";import"./index-BlgD0HLw.js";import"./index-CnrO53Ku.js";import"./polarAxisSelectors-B0499V1F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8YxJ6YV1.js";import"./index-B527PBbr.js";import"./renderedTicksSlice-T8GFy8TI.js";import"./index-CFIF6jiC.js";import"./fillDefinitions-BzrR8W6V.js";import"./CartesianChart-CfFUgFxO.js";import"./chartDataContext-DeWWqLsi.js";import"./CategoricalChart-D3RZtzWg.js";import"./useIsDotOffScreen-C2dIsTJi.js";import"./dataEntryStyles-Br0l5907.js";import"./Label-DeGry-jL.js";import"./Text-c_ZzMF0e.js";import"./ZIndexLayer-CCC2MQAZ.js";import"./Layer-D6tehOYO.js";import"./Curve-BKSw7W29.js";import"./types--LXKHvQ1.js";import"./step-CY9vd3_i.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Br1JWR4Y.js";import"./ActivePoints-BGljpVqB.js";import"./Dot-CIjBc4oc.js";import"./Symbols-CZGAfAZy.js";import"./symbol-CuuFcES7.js";import"./activeStyles-LXcNGpcF.js";import"./ErrorBarContext-Ct0y-tfi.js";import"./SetGraphicalItem-DFhcugcD.js";import"./ActiveShapeUtils-CyXZvzBR.js";import"./useEffectiveDataKey-CcmjYb0s.js";import"./CartesianAxis-CDZx-FUI.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

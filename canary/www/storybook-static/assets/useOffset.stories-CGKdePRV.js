import{R as t}from"./iframe-CeBSPN2k.js";import{y as p}from"./RechartsWrapper-5HwbiqPa.js";import{R as a}from"./zIndexSlice-CNF7LnS9.js";import{C as n}from"./ComposedChart-BvDnlxZ1.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-JIDOCR9o.js";import{X as d}from"./XAxis-Ip5X4z8P.js";import{Y as h}from"./YAxis-BkpbR7ri.js";import{L as g}from"./Legend-TMHnovpo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DwKaKvMY.js";import"./get-CjriyByo.js";import"./axisSelectors-C_RL99PO.js";import"./redux-toolkit.esm-DdTJZi84.js";import"./index-Bl54J6EG.js";import"./index-De1j8qoC.js";import"./polarAxisSelectors-CFnsOqNj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BgO_6jTK.js";import"./index-hQo36zuL.js";import"./index-DFlSSHrO.js";import"./renderedTicksSlice-Cw4G7JA2.js";import"./index-DORPo9Ku.js";import"./fillDefinitions-CUF6CvXR.js";import"./CartesianChart-facdaC6T.js";import"./chartDataContext-CXqWIfVb.js";import"./CategoricalChart-CRNa2_fh.js";import"./getRadiusAndStrokeWidthFromDot-C0aatvX4.js";import"./Layer-BRPsRbiC.js";import"./Curve-DpMOikYH.js";import"./types-CGZ84FAo.js";import"./step-c-sV3qMf.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-B4ZCveqy.js";import"./Label-CjqfcY4K.js";import"./Text-CqPKqPuy.js";import"./ZIndexLayer-C_tCT1Fa.js";import"./ActivePoints-CXcOqVqZ.js";import"./Dot-6J0_Tavd.js";import"./activeStyles-BwJNqIGI.js";import"./useAnimationId-DJF3lGVU.js";import"./Symbols-BLqGiype.js";import"./symbol-CMqzKNCe.js";import"./ErrorBarContext-DSFQjAKN.js";import"./SetGraphicalItem-II_A6bNU.js";import"./ActiveShapeUtils-hVusciCH.js";import"./useEffectiveDataKey-De-0gloK.js";import"./CartesianAxis-BFsOrEW5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-4Ij2rA6_.js";import"./uniqBy-C--pq_d-.js";import"./iteratee-D66VOrow.js";import"./isArguments-yB-y1yaH.js";const ct={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},lt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

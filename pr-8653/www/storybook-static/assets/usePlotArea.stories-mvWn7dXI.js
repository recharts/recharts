import{R as t}from"./iframe-Dny54qar.js";import{x as a}from"./RechartsWrapper-C8nIHdEM.js";import{R as p}from"./zIndexSlice-CKwOp7a8.js";import{C as n}from"./ComposedChart-CgZAynu0.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BtZhpGTp.js";import{X as l}from"./XAxis-otBuYWEA.js";import{Y as h}from"./YAxis-DBbnAFfr.js";import{L as c}from"./Legend-C5-Yg7lG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CBIwPB2i.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BEjWoCu7.js";import"./redux-toolkit.esm-DYYITQ74.js";import"./index-CQeBt0Qp.js";import"./index-BeudN6lf.js";import"./polarAxisSelectors-CZgRit3B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAI5l1bp.js";import"./index-m4-HPrGi.js";import"./renderedTicksSlice-4TccMNMi.js";import"./index-B_FhtDwT.js";import"./fillDefinitions-DHVBlL3e.js";import"./CartesianChart-ByHwD3Yy.js";import"./chartDataContext-BKiowa_y.js";import"./CategoricalChart-DPejQ982.js";import"./useIsDotOffScreen-D4diwwJi.js";import"./dataEntryStyles-CuqdZv5D.js";import"./Label-BT3IJ1HC.js";import"./Text-C-prtLPF.js";import"./ZIndexLayer-DIj6FLvO.js";import"./Layer-D1PxC9tQ.js";import"./Curve-C1viyaRE.js";import"./types-DdLpoW3_.js";import"./step-D8z678gm.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Dl_ucOQh.js";import"./ActivePoints-Cbsfe29X.js";import"./Dot-BGVuJxer.js";import"./Symbols-BZBXkgce.js";import"./symbol-Bec7sHhx.js";import"./activeStyles-A5B8H3Fj.js";import"./ErrorBarContext-Dgb4jvTl.js";import"./SetGraphicalItem-Dm5ey-2x.js";import"./ActiveShapeUtils-1ceXnKHR.js";import"./useEffectiveDataKey-B9ThkuSK.js";import"./CartesianAxis-DdLfRC_i.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

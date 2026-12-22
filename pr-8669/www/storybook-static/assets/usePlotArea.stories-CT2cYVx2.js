import{R as t}from"./iframe-CK6J3DkB.js";import{x as a}from"./RechartsWrapper-8mHwza0p.js";import{R as p}from"./zIndexSlice-CDU2g-J8.js";import{C as n}from"./ComposedChart-CFkq0t6m.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BjIR0UOT.js";import{X as l}from"./XAxis-Dq_2p1Sm.js";import{Y as h}from"./YAxis-CL_ooGzj.js";import{L as c}from"./Legend-CETrytKR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvi7PCRd.js";import"./get-DkFe6FfX.js";import"./axisSelectors-NPoY8o7t.js";import"./redux-toolkit.esm-r6Bt4QIf.js";import"./index-C2Hxn2WF.js";import"./index-DFIOV45B.js";import"./polarAxisSelectors-Dyb3PDap.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D6oCB_qg.js";import"./index-Coc82TAL.js";import"./renderedTicksSlice-D34KxqIF.js";import"./index-B2e2fhts.js";import"./fillDefinitions-nOnxqWQt.js";import"./CartesianChart-xeQb9qNC.js";import"./chartDataContext-YbukMX8X.js";import"./CategoricalChart-K7Dl-cVC.js";import"./getMaxDotSize-D4L4hzEw.js";import"./dataEntryStyles-SS_MKm9G.js";import"./Label-CEQH-NTy.js";import"./Text-D9xnruMQ.js";import"./ZIndexLayer-NTSiUcO9.js";import"./Layer--cx2b8LL.js";import"./Curve-BqtPLZcQ.js";import"./types-T1FRzLLj.js";import"./step-DmmuLl7n.js";import"./path-BBMZd4YL.js";import"./useAnimationId-k-btf-5V.js";import"./ActivePoints-GYfdK5mO.js";import"./Dot-BBheJR0U.js";import"./Symbols-Edskb8L2.js";import"./symbol-DsHcTQ77.js";import"./activeStyles-D5flR2ro.js";import"./ErrorBarContext-DlLQUbhU.js";import"./SetGraphicalItem-B9_5dUVx.js";import"./ActiveShapeUtils-Dg70uLyi.js";import"./useEffectiveDataKey-B39MIBbM.js";import"./CartesianAxis--W5N3-WJ.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

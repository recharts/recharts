import{R as t}from"./iframe-DEas6fpS.js";import{x as a}from"./RechartsWrapper-JMLvsWU7.js";import{R as p}from"./zIndexSlice-MWESn9F9.js";import{C as n}from"./ComposedChart-DIa4SVq8.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BRCYlnSd.js";import{X as l}from"./XAxis-xQGCAZMi.js";import{Y as h}from"./YAxis-CpP_0VCQ.js";import{L as c}from"./Legend-Bo4-XDWR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-F8NpnDfT.js";import"./get-DkFe6FfX.js";import"./axisSelectors-NbZ0EkNE.js";import"./redux-toolkit.esm-CLvJL74a.js";import"./index-BLOJjINQ.js";import"./index-CRUbp58Y.js";import"./polarAxisSelectors-BgFespJI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6GwJ24H.js";import"./index-8YEN9l83.js";import"./renderedTicksSlice-DEEW7Ay9.js";import"./index-BcSQZI0w.js";import"./fillDefinitions-DtE_sLjz.js";import"./CartesianChart-Bj8A3B_5.js";import"./chartDataContext-DXdFnmu9.js";import"./CategoricalChart-DOA4oiwv.js";import"./getRadiusAndStrokeWidthFromDot-C6zsxAyz.js";import"./Layer-CSqO-U2P.js";import"./Curve-DDMZ7kik.js";import"./types-BYe0rVIi.js";import"./step-3CULmV0h.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BAJiujkJ.js";import"./dataEntryStyles-E0swztJE.js";import"./Label-CH3KyuvF.js";import"./Text-BeNLb5cx.js";import"./ZIndexLayer-ndpfW6su.js";import"./ActivePoints-DHif6F6Q.js";import"./Dot-0GNSiwda.js";import"./activeStyles-yW4FInR4.js";import"./Symbols-Gur_Howp.js";import"./symbol-C5vU9y1j.js";import"./ErrorBarContext-OQb7SVK3.js";import"./SetGraphicalItem-BLCQsxdG.js";import"./ActiveShapeUtils-BA4f5oTZ.js";import"./useEffectiveDataKey-9KXZzITw.js";import"./CartesianAxis-BiopOSfW.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

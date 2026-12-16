import{R as t}from"./iframe-s0_rf7DW.js";import{x as a}from"./RechartsWrapper-DO0f9c_t.js";import{R as p}from"./zIndexSlice-ClQZSm01.js";import{C as n}from"./ComposedChart-BFuKQUQi.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-aflU60U1.js";import{X as l}from"./XAxis-CQT3AvFN.js";import{Y as h}from"./YAxis-8CVfsKcU.js";import{L as c}from"./Legend-DazDDlp9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BMPAgU1Q.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BoLTL0gn.js";import"./redux-toolkit.esm-BFCeX3_I.js";import"./index-BDRz3qNv.js";import"./index-Cxc_-QFc.js";import"./polarAxisSelectors-RRafStiz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CrYwCV7U.js";import"./index-mZIS-i6P.js";import"./renderedTicksSlice-CFVNfHf6.js";import"./index-DxxcpnVi.js";import"./fillDefinitions-BMcMykjQ.js";import"./CartesianChart-ILYAqc1h.js";import"./chartDataContext-DQuRaVoy.js";import"./CategoricalChart-CFh0YvgB.js";import"./getMaxDotSize-CAjc9k3p.js";import"./dataEntryStyles-BxMnQaaZ.js";import"./Label-BeCHlpuy.js";import"./Text-C2IxLeCO.js";import"./ZIndexLayer-7z1IFK8v.js";import"./Layer-BI3ZjebK.js";import"./Curve-DRZECk9a.js";import"./types-DU8iLrzR.js";import"./step-Bgc8metr.js";import"./path-BBMZd4YL.js";import"./useAnimationId-I-VaF6qS.js";import"./ActivePoints-BIkOUXmn.js";import"./Dot-CmpL73fK.js";import"./Symbols-B7D9V_vJ.js";import"./symbol-BDIP0fYt.js";import"./activeStyles-B_hFqDL2.js";import"./ErrorBarContext-2Y3zQM6q.js";import"./SetGraphicalItem-ZGG7Le43.js";import"./ActiveShapeUtils-CY3-kOUW.js";import"./useEffectiveDataKey-DaDHvW15.js";import"./CartesianAxis-Cz9CVMKx.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

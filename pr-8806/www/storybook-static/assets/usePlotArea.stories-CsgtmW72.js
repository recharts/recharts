import{R as t}from"./iframe-B2HJRddD.js";import{E as a}from"./RechartsWrapper-CVNXst8d.js";import{R as p}from"./zIndexSlice-BaUi1N5-.js";import{C as n}from"./ComposedChart-CP7XWQ6j.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Cdd627uB.js";import{X as l}from"./XAxis-Cf11qEV7.js";import{Y as h}from"./YAxis-DoVP4P03.js";import{L as c}from"./Legend-Cqlz_rr7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BS3ZAdix.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CYfWtbxo.js";import"./redux-toolkit.esm-C7x_AV8W.js";import"./index-CseYzCRu.js";import"./index-D-m82wu1.js";import"./viewport-BR2qIgvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DFYGoxIb.js";import"./index-BVy85YJh.js";import"./renderedTicksSlice-BF-iAQRM.js";import"./index-BnPLln7N.js";import"./fillDefinitions-BObgRjHo.js";import"./CartesianChart-BsiGU-Nt.js";import"./chartDataContext-BjuNNiYj.js";import"./CategoricalChart-BG80yA2q.js";import"./once-Cymp7K-m.js";import"./Layer-CuyqkztB.js";import"./Curve-CV3cOgPE.js";import"./types-BBa64_5b.js";import"./step-DnrBZ0Gg.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-B6uDAL3A.js";import"./useAnimationId-BXhMw-h2.js";import"./dataEntryStyles-Bq4YsdUc.js";import"./Label-CWY2AxTa.js";import"./Text-C-LL-jo3.js";import"./ZIndexLayer-CS0glqdE.js";import"./ActivePoints-DZesdbuF.js";import"./Dot-BBjDSE2c.js";import"./Symbols-BQZ7jrZF.js";import"./symbol-C7q6345V.js";import"./activeStyles-CQ6_CYjI.js";import"./ErrorBarContext-Bn7QRHyp.js";import"./SetGraphicalItem-BF6VcePp.js";import"./useIsDotOffScreen-D8ZvS_Uk.js";import"./ActiveShapeUtils-CtXZC9FN.js";import"./useEffectiveDataKey-B7PWYqvQ.js";import"./CartesianAxis-BTDKKWJR.js";import"./tags-1ets24TJ.js";import"./getTicks-B3Uyjiqj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};

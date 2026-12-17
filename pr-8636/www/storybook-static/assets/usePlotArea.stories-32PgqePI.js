import{R as t}from"./iframe-DzGq_DUr.js";import{x as a}from"./RechartsWrapper-Ce8_1rUF.js";import{R as p}from"./zIndexSlice-D0SO8wn-.js";import{C as n}from"./ComposedChart-CkFsloaY.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CljESJ2L.js";import{X as l}from"./XAxis-DF8-4Vg5.js";import{Y as h}from"./YAxis-ubeD7QrW.js";import{L as c}from"./Legend-yAoCSOh4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIviZX7W.js";import"./get-DkFe6FfX.js";import"./axisSelectors-0MwBcBSj.js";import"./redux-toolkit.esm-Bck64nYe.js";import"./index-BsBYsmoT.js";import"./index-GsOOv5F7.js";import"./polarAxisSelectors-CJ2j7UUg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D3oux8su.js";import"./index-B788UiK1.js";import"./renderedTicksSlice-BN7vor1p.js";import"./index-DipBnGfM.js";import"./fillDefinitions-DjR9qchy.js";import"./CartesianChart-Y3FLkjMh.js";import"./chartDataContext-D1JH_n6K.js";import"./CategoricalChart-DAJ9dhot.js";import"./getMaxDotSize-fMLTzFJi.js";import"./dataEntryStyles-C_NhFzPC.js";import"./Label-DXeT-eqt.js";import"./Text-DjVHvhK4.js";import"./ZIndexLayer-Bl4d7DWe.js";import"./Layer-CDn-xHBY.js";import"./Curve-TDcXrb3W.js";import"./types-BJ7ltILu.js";import"./step-DvKIzDvM.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ii_Rf6Nq.js";import"./ActivePoints-DrpggTYS.js";import"./Dot-MYxiD7km.js";import"./Symbols-Bfrfaad6.js";import"./symbol-Bc-tfAm1.js";import"./activeStyles-CLOM7r5U.js";import"./ErrorBarContext-D3RDTtB0.js";import"./SetGraphicalItem-LVqpeago.js";import"./ActiveShapeUtils-BGrMazsM.js";import"./useEffectiveDataKey-DUMFOcy8.js";import"./CartesianAxis-Bq_06ov0.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

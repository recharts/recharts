import{R as t}from"./iframe-C0RgW427.js";import{z as a}from"./RechartsWrapper-_XGaZafQ.js";import{R as p}from"./zIndexSlice-CDxFT96B.js";import{C as n}from"./ComposedChart-Cd7Gy0-5.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-4UH2iqHJ.js";import{X as l}from"./XAxis-HeWl-utb.js";import{Y as h}from"./YAxis-zVZFXc0c.js";import{L as c}from"./Legend-BWvsa8X_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bm9EDPrF.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BPs_fBGM.js";import"./redux-toolkit.esm-CX7cMtzg.js";import"./index-J38JHZG4.js";import"./index-BEJrFt9k.js";import"./polarAxisSelectors-C8yAfnrv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CaHZ8VSp.js";import"./index-DtWG8i4l.js";import"./renderedTicksSlice-BP1heSxi.js";import"./index-9duckaeO.js";import"./fillDefinitions-DNI4gM3d.js";import"./CartesianChart-BSMK4rjf.js";import"./chartDataContext-GTrDyuVZ.js";import"./CategoricalChart-DRp3tvbW.js";import"./useIsDotOffScreen-DoBAHQ3_.js";import"./dataEntryStyles-DFlupJa-.js";import"./Label-q7zZakHd.js";import"./Text-B9VEHgzO.js";import"./ZIndexLayer-GycduJBq.js";import"./Layer-CMaqN6uA.js";import"./Curve-D-QKRAyl.js";import"./types-2epqA8Gf.js";import"./step-BtH6EWzr.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BXEBwY9z.js";import"./ActivePoints-DCXE1CY9.js";import"./Dot-4c3k0KJ5.js";import"./Symbols-DXIUVT2i.js";import"./symbol-CemGHbzk.js";import"./activeStyles-DtBJDYEF.js";import"./ErrorBarContext-90NCsIn-.js";import"./SetGraphicalItem-DilKp3fX.js";import"./ActiveShapeUtils-CB2Yi_0P.js";import"./useEffectiveDataKey-6UU6eLtC.js";import"./CartesianAxis-DODlcWXy.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

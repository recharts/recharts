import{R as t}from"./iframe-BWevS_TS.js";import{x as a}from"./RechartsWrapper-D1ytBsdG.js";import{R as p}from"./zIndexSlice-DG8K53HJ.js";import{C as n}from"./ComposedChart-Bc1aOZtZ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Ctgg01pm.js";import{X as l}from"./XAxis-Cdt1K1s0.js";import{Y as h}from"./YAxis-CECXExmK.js";import{L as c}from"./Legend-Cdezb4-_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPdx5XS0.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D8B5ult-.js";import"./redux-toolkit.esm-pXEDhFJ4.js";import"./index-Crgmincx.js";import"./index-BmkroOeY.js";import"./polarAxisSelectors-B8CbKkkI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-mFe1MuNo.js";import"./index-CIzUMCg5.js";import"./renderedTicksSlice-OiutOfMP.js";import"./index-C7741B9s.js";import"./fillDefinitions-DNSYyZx_.js";import"./CartesianChart-C3Ixkxoa.js";import"./chartDataContext-BgMqUNJw.js";import"./CategoricalChart-CXfN0p8Q.js";import"./getRadiusAndStrokeWidthFromDot-B5koWCJZ.js";import"./Layer-1eodbSP9.js";import"./Curve-02k30vdm.js";import"./types-B6ki1BYM.js";import"./step-BtHg_Zm_.js";import"./path-BBMZd4YL.js";import"./useAnimationId-kJe4Q-Qc.js";import"./dataEntryStyles-Da-oL8hN.js";import"./Label-vyM9HoKP.js";import"./Text-bBLBVtCi.js";import"./ZIndexLayer-DuGq1c5M.js";import"./ActivePoints-BbX7xMR9.js";import"./Dot-2S3QW1nT.js";import"./activeStyles-BG5QYXNK.js";import"./Symbols-Bf8aFiWX.js";import"./symbol-Cb1CAbb7.js";import"./ErrorBarContext-CnDhT8Gs.js";import"./SetGraphicalItem-z1Bsj6eT.js";import"./ActiveShapeUtils-DnUjUbfs.js";import"./useEffectiveDataKey-Bh6VsBT0.js";import"./CartesianAxis-85TXM9Ef.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

import{R as t}from"./iframe-DviogMKB.js";import{B as a}from"./RechartsWrapper-CZC8uJbT.js";import{R as p}from"./zIndexSlice-CIQJZycG.js";import{C as n}from"./ComposedChart-CWJLix_O.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-jI9xfCM3.js";import{X as l}from"./XAxis-CyqMskJ2.js";import{Y as h}from"./YAxis-tD2IcDN6.js";import{L as c}from"./Legend-DDQcXrK5.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRcSfUcr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DUPglXWe.js";import"./redux-toolkit.esm-IfQmV3ys.js";import"./index-B7dkNW4a.js";import"./index-Cng6wJLI.js";import"./polarAxisSelectors-Crytrz71.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DUNSEfKz.js";import"./index-Du-miC6E.js";import"./renderedTicksSlice-CppX5BDg.js";import"./index-B3AWg-XH.js";import"./fillDefinitions-CviWQqjX.js";import"./CartesianChart-B0OOKbgd.js";import"./chartDataContext-LrpNzvr0.js";import"./CategoricalChart-CIZZj6vw.js";import"./once-Cymp7K-m.js";import"./Layer-Uwi-NTLv.js";import"./Curve-DOZg8ibW.js";import"./types-s-_U5DNB.js";import"./step-IrKvWmt1.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BcCJqMm-.js";import"./useAnimationId-ZCVQOrEA.js";import"./dataEntryStyles-Dt_oDx4q.js";import"./Label-FBpnB7C9.js";import"./Text-BEYxoemc.js";import"./ZIndexLayer-DlYBvHZG.js";import"./ActivePoints-BPRR9hb0.js";import"./Dot-BjdQ2oVt.js";import"./Symbols-DNO41DWz.js";import"./symbol-q5dOZH7Y.js";import"./activeStyles-C1Vtsj1f.js";import"./ErrorBarContext-CUXSQ41n.js";import"./SetGraphicalItem-D-xcRoO3.js";import"./useIsDotOffScreen-I3sCURGg.js";import"./ActiveShapeUtils-B4ns1LoB.js";import"./useEffectiveDataKey-cBmIT6dV.js";import"./CartesianAxis-BYIFZmGs.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};

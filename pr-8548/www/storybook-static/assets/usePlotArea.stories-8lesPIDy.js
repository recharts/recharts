import{R as t}from"./iframe-CUqUbypN.js";import{x as a}from"./RechartsWrapper-DbmU80Rr.js";import{R as p}from"./zIndexSlice-lC-_4PIL.js";import{C as n}from"./ComposedChart-BnnKnLw6.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-B96wIR0c.js";import{X as l}from"./XAxis-Bw2ULL2n.js";import{Y as h}from"./YAxis-BeusLg1P.js";import{L as c}from"./Legend-BrkczxEf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CuxzPoai.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C1s2Rc9T.js";import"./redux-toolkit.esm-CF3XCepy.js";import"./index-Be0ChJgE.js";import"./index-CakDLVN9.js";import"./polarAxisSelectors-B640eVEr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C1dbBySf.js";import"./index-BIIjk4Mw.js";import"./renderedTicksSlice-C_aymDY6.js";import"./index-E4o02hlo.js";import"./fillDefinitions-Je4cSJw2.js";import"./CartesianChart-Dxg8urf9.js";import"./chartDataContext-lgh5OIAI.js";import"./CategoricalChart-BWOx6MaM.js";import"./getRadiusAndStrokeWidthFromDot-KaApuN9v.js";import"./Layer-8rtJ-vac.js";import"./Curve-Bf6uiowJ.js";import"./types-DJz07Q7u.js";import"./step-Dn_kUMju.js";import"./path-BBMZd4YL.js";import"./useAnimationId-OKdHl6Hy.js";import"./dataEntryStyles-EPaO6kc6.js";import"./Label-B1xfWxoz.js";import"./Text-cDvGv4tx.js";import"./ZIndexLayer-cTNMPcUz.js";import"./ActivePoints-tR5m9wfN.js";import"./Dot-DExCjN5E.js";import"./activeStyles-d8E7sJJH.js";import"./Symbols-B0jEdaU4.js";import"./symbol-CAG0Lum6.js";import"./ErrorBarContext-OyZA6WIG.js";import"./SetGraphicalItem-DXjXqKG7.js";import"./ActiveShapeUtils-DVsqctSl.js";import"./useEffectiveDataKey-DN_0lQoy.js";import"./CartesianAxis-LEAmvGk9.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

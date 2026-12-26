import{R as t}from"./iframe-DmYo39JO.js";import{B as a}from"./RechartsWrapper-D8yWmEQv.js";import{R as p}from"./zIndexSlice-D7syRru4.js";import{C as n}from"./ComposedChart-Cc-6wrVX.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-X097E5Rv.js";import{X as l}from"./XAxis-QDIpI0jo.js";import{Y as h}from"./YAxis-CNmV5H4J.js";import{L as c}from"./Legend-tVEocEMo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsypGlEG.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Dr4PZyqv.js";import"./redux-toolkit.esm-0ecgrPar.js";import"./index-B0RsrL33.js";import"./index-CmK3nMU-.js";import"./polarAxisSelectors-CcZoeIfU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Cst1av9r.js";import"./index-be1_5ROi.js";import"./renderedTicksSlice-BvlTPc7F.js";import"./index--nTNRQhH.js";import"./fillDefinitions-CR7kGSJ3.js";import"./CartesianChart-DN-ZmFVq.js";import"./chartDataContext-Xe4uQK0T.js";import"./CategoricalChart-Cje0VtHW.js";import"./once-Cymp7K-m.js";import"./Layer-BmaQEn9w.js";import"./Curve-4iUrLiEH.js";import"./types-C9e7SkeD.js";import"./step-C_Ro7-cy.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Cy6zrXMx.js";import"./useAnimationId-BrM7ORE5.js";import"./dataEntryStyles-UuwguCF1.js";import"./Label-WjQJDw3l.js";import"./Text-2aEYWJLL.js";import"./ZIndexLayer-C0LXS0id.js";import"./ActivePoints-BSJqqF9-.js";import"./Dot-CNwF7Jma.js";import"./Symbols-CH6q0IRX.js";import"./symbol-cyTzpLhE.js";import"./activeStyles-_BUiwJNo.js";import"./ErrorBarContext-CqbqEdXK.js";import"./SetGraphicalItem-B7r4SWHu.js";import"./useIsDotOffScreen-BkbTCJ8f.js";import"./ActiveShapeUtils-BK1XwUN8.js";import"./useEffectiveDataKey-CGpmi_-N.js";import"./CartesianAxis-BGMfsM3f.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

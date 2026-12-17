import{R as t}from"./iframe-DkI7AxNy.js";import{x as a}from"./RechartsWrapper-D9QFgefz.js";import{R as p}from"./zIndexSlice-DUtlLSVy.js";import{C as n}from"./ComposedChart-BqgqvRh2.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Do-5_uSA.js";import{X as l}from"./XAxis-BlTj3qSe.js";import{Y as h}from"./YAxis-BXXKGDnw.js";import{L as c}from"./Legend-CQ0PoJsp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BX2N-6Zm.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D6-pPTzY.js";import"./redux-toolkit.esm-DBkhur-z.js";import"./index-UfLQ117P.js";import"./index-DrjVzL2x.js";import"./polarAxisSelectors-CxLr9SDH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8NhOQnT4.js";import"./index-D9UxV_BF.js";import"./renderedTicksSlice-BdDC14xT.js";import"./index-BseWBipC.js";import"./fillDefinitions-C9pU1Ni0.js";import"./CartesianChart-UEMa6PK6.js";import"./chartDataContext-DzlxxKTE.js";import"./CategoricalChart-CK2lmkR9.js";import"./getMaxDotSize-BxN60S30.js";import"./dataEntryStyles-CIsaa1Ed.js";import"./Label-B_0P_Bzf.js";import"./Text-CVlsF6Eh.js";import"./ZIndexLayer-Bq3ZtFY7.js";import"./Layer-BRuLR50D.js";import"./Curve-BM9wnBbj.js";import"./types-B2gkiDU1.js";import"./step-p4_Ei4XC.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BezCjxqk.js";import"./ActivePoints-2kUBsfpU.js";import"./Dot-DKWELDXI.js";import"./Symbols-DMFoDkW7.js";import"./symbol-4w79xjWe.js";import"./activeStyles-DxQuOQvy.js";import"./ErrorBarContext-D7YkL8in.js";import"./SetGraphicalItem-Cko4JjLQ.js";import"./ActiveShapeUtils-DzmPcg37.js";import"./useEffectiveDataKey-BMnCc46X.js";import"./CartesianAxis-CHB0FcVj.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

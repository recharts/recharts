import{R as t}from"./iframe-B6H3bphw.js";import{x as a}from"./RechartsWrapper-DpkwEj6E.js";import{R as p}from"./zIndexSlice-J6Ddc4B9.js";import{C as n}from"./ComposedChart-ZQueJczr.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BjUBgBRj.js";import{X as l}from"./XAxis-DHpxDDqE.js";import{Y as h}from"./YAxis-CZ4qZtH5.js";import{L as c}from"./Legend-B_fnlP14.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D3W1MoZg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-mOZs4BA2.js";import"./redux-toolkit.esm-CrNW_Pka.js";import"./index-7ythTWwE.js";import"./index-CKQTIciX.js";import"./polarAxisSelectors-C3tSrBxi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CwD4oQL-.js";import"./index-Dt7RZCgn.js";import"./renderedTicksSlice-DvqmGiCd.js";import"./index-BUKCsSym.js";import"./fillDefinitions-BQVlUd8F.js";import"./CartesianChart-ovhYKs8Y.js";import"./chartDataContext-Dq_yJGbk.js";import"./CategoricalChart-BmXx5Csf.js";import"./getRadiusAndStrokeWidthFromDot-BeOMHC_j.js";import"./Layer-BiZ52Bcs.js";import"./Curve-PbBjn3nF.js";import"./types-Cm_FJQL_.js";import"./step-POVQIkmF.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BqCcgd1u.js";import"./dataEntryStyles-DefNvLNy.js";import"./Label-Dq7RYP-P.js";import"./Text-avaXX_eO.js";import"./ZIndexLayer-DkCKluOn.js";import"./ActivePoints-B_iBUcLG.js";import"./Dot-B4CN4eaU.js";import"./activeStyles-D7MF3caF.js";import"./Symbols-DbJt5h_4.js";import"./symbol-DDbwp39S.js";import"./ErrorBarContext-BJndqQb5.js";import"./SetGraphicalItem-CroY5ty6.js";import"./ActiveShapeUtils-wgwY1PVx.js";import"./useEffectiveDataKey-Bwe9h3Y1.js";import"./CartesianAxis-Bl-VEB1k.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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

import{R as t}from"./iframe-Bsiqf5L9.js";import{x as a}from"./RechartsWrapper-VTogq3Nj.js";import{R as p}from"./zIndexSlice-BtFxdVVn.js";import{C as n}from"./ComposedChart-CJhLyP6r.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-FoJmleSJ.js";import{X as l}from"./XAxis-BcndHFGD.js";import{Y as h}from"./YAxis-CDBDFCVT.js";import{L as c}from"./Legend-CYzLs6Jx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-RiLnAocm.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CHOwGOcT.js";import"./redux-toolkit.esm-Dw1QhBQ3.js";import"./index-Q9jHvu5G.js";import"./index-tuKCILw5.js";import"./polarAxisSelectors-mpL_KbA3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CzZoZ92C.js";import"./index-x54Nc6U7.js";import"./renderedTicksSlice-N2rXVHvr.js";import"./index-BEz1md2d.js";import"./fillDefinitions-CkkvUX9g.js";import"./CartesianChart-CbgVOqbr.js";import"./chartDataContext-0BvD4f3N.js";import"./CategoricalChart-DdHs2k1L.js";import"./getRadiusAndStrokeWidthFromDot-C6E7KdT4.js";import"./Layer-Dqt3Z0R9.js";import"./Curve-CIh_YzAe.js";import"./types-DGxwMWLN.js";import"./step-BjEBKYKl.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CauM5rrq.js";import"./dataEntryStyles-BCzacjsc.js";import"./Label-B0UTO_3e.js";import"./Text-jggmhcwn.js";import"./ZIndexLayer-DyICkgf2.js";import"./ActivePoints-CMhoDKzc.js";import"./Dot-CKNUsqIP.js";import"./activeStyles-Bmyi1TBi.js";import"./Symbols-CKsZkyti.js";import"./symbol-DAiPaYKw.js";import"./ErrorBarContext-DWG1ku8A.js";import"./SetGraphicalItem-B2OES0_V.js";import"./ActiveShapeUtils-CkphYTFA.js";import"./useEffectiveDataKey-CkhX-iCr.js";import"./CartesianAxis-DzyMJD6Y.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
